package org.adoptame.animalitos

import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.SystemClock
import android.provider.Settings
import android.util.Log
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import androidx.lifecycle.Lifecycle
import org.json.JSONObject
import java.io.File
import java.io.FilterInputStream
import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

/** Direct APK distribution only. Android always owns installation consent. */
internal class ApkUpdater(
  private val activity: AppCompatActivity,
  private val requestInstallPermission: (Intent) -> Unit
) {
  private val executor = Executors.newSingleThreadExecutor()
  private val busy = AtomicBoolean(false)
  private var lastCheck = -CHECK_INTERVAL_MS
  private var lastPrompt = -CHECK_INTERVAL_MS
  private var dialog: AlertDialog? = null
  private var readyFile: File? = null
  private var readyMetadata: JSONObject? = null
  private val updatesDir get() = File(activity.cacheDir, "updates").apply { mkdirs() }

  fun checkForUpdate() {
    val cachedFile = readyFile
    val cachedMetadata = readyMetadata
    if (cachedFile != null && cachedMetadata != null) showReady(cachedFile, cachedMetadata)
    if (SystemClock.elapsedRealtime() - lastCheck < CHECK_INTERVAL_MS || !busy.compareAndSet(false, true)) return
    lastCheck = SystemClock.elapsedRealtime()
    executor.execute {
      try {
        // A verified download survives process death and can be installed offline.
        val cachedMetadata = File(updatesDir, METADATA_FILENAME)
        val cachedApk = File(updatesDir, APK_FILENAME)
        if (cachedMetadata.exists() && cachedApk.exists()) {
          val metadata = runCatching { JSONObject(cachedMetadata.readText()) }.getOrNull()
          if (metadata != null && runCatching { validateApk(cachedApk, metadata) }.isSuccess) {
            showReady(cachedApk, metadata)
          } else {
            cachedMetadata.delete()
            cachedApk.delete()
          }
        }

        val release = readJson(LATEST_RELEASE_URL)
        if (release.optBoolean("draft") || release.optBoolean("prerelease")) return@execute
        val assets = release.optJSONArray("assets") ?: return@execute
        val releaseTag = release.optString("tag_name")
        if (!releaseTag.matches(Regex("android-v[0-9]+\\.[0-9]+\\.[0-9]+"))) return@execute
        val prefix = "$RELEASE_PREFIX/download/$releaseTag/"
        val byName = (0 until assets.length()).mapNotNull { assets.optJSONObject(it) }
          .associateBy { it.optString("name") }
        val metadataUrl = byName[METADATA_FILENAME]?.optString("browser_download_url") ?: return@execute
        val apkAsset = byName[APK_FILENAME] ?: return@execute
        val apkUrl = apkAsset.optString("browser_download_url")
        require(metadataUrl == prefix + METADATA_FILENAME && apkUrl == prefix + APK_FILENAME)
        val metadata = readJson(metadataUrl)
        validateMetadata(metadata)
        if (metadata.getLong("versionCode") <= BuildConfig.VERSION_CODE) return@execute
        if ((readyMetadata?.optLong("versionCode", 0) ?: 0) >= metadata.getLong("versionCode")) return@execute
        require(releaseTag == "android-v${metadata.getString("versionName")}")
        val expectedSize = apkAsset.getLong("size")
        require(expectedSize in 1..MAX_APK_BYTES)
        activity.runOnUiThread {
          if (active()) Toast.makeText(activity, R.string.apk_downloading, Toast.LENGTH_SHORT).show()
        }
        val partial = File(updatesDir, "$APK_FILENAME.part")
        try {
          openHttps(apkUrl).use { input ->
            partial.outputStream().use { output ->
              val buffer = ByteArray(32 * 1024)
              var count = 0L
              while (true) {
                if (Thread.currentThread().isInterrupted) throw InterruptedException()
                val read = input.read(buffer)
                if (read < 0) break
                count += read
                require(count <= expectedSize)
                output.write(buffer, 0, read)
              }
              require(count == expectedSize)
            }
          }
          validateApk(partial, metadata)
          require(partial.renameTo(cachedApk))
          cachedMetadata.writeText(metadata.toString())
          showReady(cachedApk, metadata)
        } finally {
          partial.delete()
        }
      } catch (error: Exception) {
        // Offline/rate-limited checks do not interrupt browsing; retry on the next resume.
        Log.w("AdoptaMEUpdater", "Update unavailable: ${error.javaClass.simpleName}")
      } finally {
        busy.set(false)
      }
    }
  }

  private fun validateMetadata(metadata: JSONObject) {
    require(metadata.getInt("schemaVersion") == 1)
    require(metadata.getString("packageId") == BuildConfig.APPLICATION_ID)
    require(metadata.getString("apkFilename") == APK_FILENAME)
    require(metadata.getLong("versionCode") > 0)
    require(metadata.getString("versionName").matches(Regex("[0-9]+\\.[0-9]+\\.[0-9]+")))
    require(metadata.getString("sha256").matches(Regex("[a-fA-F0-9]{64}")))
  }

  @Suppress("DEPRECATION")
  private fun validateApk(file: File, metadata: JSONObject) {
    validateMetadata(metadata)
    require(file.length() in 1..MAX_APK_BYTES)
    val digest = MessageDigest.getInstance("SHA-256")
    file.inputStream().use { input ->
      val buffer = ByteArray(32 * 1024)
      while (true) {
        val read = input.read(buffer)
        if (read < 0) break
        digest.update(buffer, 0, read)
      }
    }
    val hash = digest.digest().joinToString("") { "%02x".format(it) }
    require(hash.equals(metadata.getString("sha256"), ignoreCase = true))
    val flags = if (Build.VERSION.SDK_INT >= 28) PackageManager.GET_SIGNING_CERTIFICATES else PackageManager.GET_SIGNATURES
    val archive = activity.packageManager.getPackageArchiveInfo(file.path, flags) ?: error("Invalid APK")
    val installed = activity.packageManager.getPackageInfo(BuildConfig.APPLICATION_ID, flags)
    val code = if (Build.VERSION.SDK_INT >= 28) archive.longVersionCode else archive.versionCode.toLong()
    require(archive.packageName == BuildConfig.APPLICATION_ID)
    require(code == metadata.getLong("versionCode") && code > BuildConfig.VERSION_CODE)
    require(archive.versionName == metadata.getString("versionName"))
    require(signatures(archive).isNotEmpty() && signatures(archive) == signatures(installed))
  }

  @Suppress("DEPRECATION")
  private fun signatures(info: PackageInfo): Set<String> {
    val signatures = if (Build.VERSION.SDK_INT >= 28) info.signingInfo?.apkContentsSigners else info.signatures
    return signatures?.map { it.toCharsString() }?.toSet().orEmpty()
  }

  private fun showReady(file: File, metadata: JSONObject) {
    readyFile = file
    readyMetadata = metadata
    activity.runOnUiThread {
      if (!active() || !activity.lifecycle.currentState.isAtLeast(Lifecycle.State.STARTED) ||
        dialog?.isShowing == true || SystemClock.elapsedRealtime() - lastPrompt < CHECK_INTERVAL_MS) return@runOnUiThread
      lastPrompt = SystemClock.elapsedRealtime()
      dialog = AlertDialog.Builder(activity)
        .setTitle(activity.getString(R.string.apk_update_title, metadata.getString("versionName")))
        .setMessage(R.string.apk_update_message)
        .setPositiveButton(R.string.apk_update_now) { _, _ -> installReady() }
        .setNegativeButton(R.string.apk_update_later, null)
        .show()
    }
  }

  fun onInstallPermissionResult() {
    if (canInstall()) installReady()
  }

  private fun canInstall() = Build.VERSION.SDK_INT < 26 || activity.packageManager.canRequestPackageInstalls()

  private fun installReady() {
    if (!active()) return
    if (!canInstall()) {
      Toast.makeText(activity, R.string.apk_install_permission_hint, Toast.LENGTH_LONG).show()
      runCatching {
        requestInstallPermission(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:${activity.packageName}")))
      }.onFailure { showInstallError() }
      return
    }
    val file = readyFile ?: return
    val metadata = readyMetadata ?: return
    executor.execute {
      val valid = runCatching { validateApk(file, metadata) }.isSuccess
      activity.runOnUiThread {
        if (!active()) return@runOnUiThread
        if (!valid) { showInstallError(); return@runOnUiThread }
        runCatching {
          val uri = FileProvider.getUriForFile(activity, "${BuildConfig.APPLICATION_ID}.fileprovider", file)
          activity.startActivity(Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(uri, "application/vnd.android.package-archive")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
          })
        }.onFailure { showInstallError() }
      }
    }
  }

  private fun showInstallError() = Toast.makeText(activity, R.string.apk_download_error, Toast.LENGTH_LONG).show()
  private fun active() = !activity.isFinishing && !activity.isDestroyed

  private fun readJson(url: String): JSONObject = openHttps(url).bufferedReader().use {
    val text = it.readTextBounded(1024 * 1024)
    JSONObject(text)
  }

  private fun java.io.Reader.readTextBounded(limit: Int): String {
    val result = StringBuilder()
    val buffer = CharArray(4096)
    while (true) {
      val read = read(buffer)
      if (read < 0) return result.toString()
      require(result.length + read <= limit)
      result.append(buffer, 0, read)
    }
  }

  private fun openHttps(initialUrl: String): InputStream {
    var url = URL(initialUrl)
    repeat(6) {
      require(url.protocol == "https" && url.userInfo == null && (url.port == -1 || url.port == 443))
      require(url.host in setOf("api.github.com", "github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com"))
      val connection = (url.openConnection() as HttpURLConnection).apply {
        instanceFollowRedirects = false
        connectTimeout = 10000
        readTimeout = 30000
        setRequestProperty("User-Agent", "AdoptaMEAndroid/${BuildConfig.VERSION_NAME}")
        setRequestProperty("Accept", if (url.host == "api.github.com") "application/vnd.github+json" else "application/octet-stream")
      }
      val status = connection.responseCode
      if (status in setOf(301, 302, 303, 307, 308)) {
        val location = connection.getHeaderField("Location")
        connection.disconnect()
        require(!location.isNullOrBlank())
        url = URL(url, location)
      } else {
        if (status !in 200..299) { connection.disconnect(); error("HTTP $status") }
        return object : FilterInputStream(connection.inputStream) {
          override fun close() { try { super.close() } finally { connection.disconnect() } }
        }
      }
    }
    error("Too many redirects")
  }

  fun close() { dialog?.dismiss(); executor.shutdownNow() }

  companion object {
    private const val APK_FILENAME = "AdoptaME-android.apk"
    private const val METADATA_FILENAME = "AdoptaME-android.json"
    private const val RELEASE_PREFIX = "https://github.com/naomyalvarado2026/animalitos/releases"
    private const val LATEST_RELEASE_URL = "https://api.github.com/repos/naomyalvarado2026/animalitos/releases/latest"
    private const val CHECK_INTERVAL_MS = 5 * 60 * 1000L
    private const val MAX_APK_BYTES = 100 * 1024 * 1024L
  }
}
