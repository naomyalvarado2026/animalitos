# Actualizaciones de APK de AdoptaME

Fecha de implementación: 4 de diciembre de 2026. Canal: distribución directa mediante GitHub Releases, Android 7.0 o posterior.

## Comportamiento

La versión 1.2.0 (versionCode 1002000) comprueba la release estable oficial al abrir, reanudar y recuperar la conexión, con un intervalo mínimo de cinco minutos. Descarga automáticamente el APK más reciente y muestra «Instalar actualización» cuando termina la verificación. Android conserva el control sobre el permiso de instalar desde esta fuente y sobre la confirmación de instalación. No hay instalación silenciosa ni comprobaciones con la aplicación cerrada.

La descarga completa persiste en la caché privada y se puede recuperar después de cerrar el proceso. Una descarga interrumpida se descarta y vuelve a intentarse. Sin internet, con límites de GitHub o con archivos no válidos se mantiene la navegación disponible. No se descargan previews, borradores ni APK de otros repositorios.

Antes de ofrecer la instalación se comprueban SHA-256, tamaño máximo de 100 MiB, identificador de paquete, versión declarada, versionCode superior y certificado firmante idéntico al instalado. Se vuelven a comprobar antes de abrir el instalador. Los redirects solo pueden usar HTTPS y los hosts oficiales de GitHub/CDN admitidos en `ApkUpdater.kt`.

## Contrato de publicación

Publicar una release estable `android-vX.Y.Z` en `naomyalvarado2026/animalitos` con estos tres assets:

- `AdoptaME-android.apk`: APK firmado con la clave original.
- `AdoptaME-android.apk.sha256`: checksum descargable.
- `AdoptaME-android.json`: manifiesto usado por el actualizador.

Ejemplo de manifiesto (el hash debe calcularse sobre el APK final):

```json
{
  "schemaVersion": 1,
  "packageId": "org.adoptame.animalitos",
  "versionName": "1.2.0",
  "versionCode": 1002000,
  "apkFilename": "AdoptaME-android.apk",
  "sha256": "<SHA-256 hexadecimal de 64 caracteres>"
}
```

El workflow `.github/workflows/android-apk.yml` sincroniza el bundle web, compila, verifica la firma y genera los tres assets. Usa Node 24 y JDK 21. Para ejecución manual de esta compilación: `release_tag=android-v1.2.1`, `version_name=1.2.1`. Todos los disparadores calculan el mismo versionCode: `major*1000000 + minor*1000 + patch` (1.2.0 = 1002000; 1.2.1 = 1002001). Los componentes minor y patch deben estar entre 0 y 999. No reutilizar una versión publicada para entregar otro binario.

La versión 1.1.0 ya tenía un actualizador que ofrece descargar una versión semántica superior. Por ello puede ofrecer instalar 1.2.0; la descarga automática con estas verificaciones se aplica desde 1.2.0 en adelante. No se puede cambiar el comportamiento nativo de un APK que ya está instalado mediante una modificación de la web.

## Verificación realizada

`assembleRelease` y su lint vital finalizaron correctamente con el JDK local 21 y la configuración de firma existente. `apksigner verify --print-certs` confirmó que el APK generado y el APK anterior local tienen el mismo certificado SHA-256: `fe3aa7d41f2f20ad39477799dbb21915bd901034bffaede512202d933b8badfb`. No se cambiaron credenciales ni la clave de firma. La release pública consultada antes de publicar cambios era `android-v1.1.0`, publicada el 24 de noviembre de 2026 a las 04:57:34 UTC.

La compilación final debe ejecutarse después de sincronizar todos los cambios web:

```powershell
npm run android:sync-bundle
$env:JAVA_HOME = 'C:\Users\Nicola\AppData\Local\Programs\Adoptium\jdk-21'
Push-Location android
.\gradlew.bat assembleRelease --no-daemon
Pop-Location
```

No se ha comprobado una instalación real en dispositivo ni una actualización completa contra una release futura. Antes de distribuir ampliamente, verificar en Android 7 y Android 8+: actualización con misma firma, permiso inicialmente denegado, volver desde ajustes, cancelar instalador, reinicio del proceso con descarga lista, pérdida de red, APK/hash/firma incorrectos y versión ya instalada. Comprobar también que los datos y sesión se conservan.

Build final local: `android/release-out/AdoptaME-android.apk`. Su tamaño y checksum vigentes se consultan en `AdoptaME-android.json` y `AdoptaME-android.apk.sha256` junto al APK; se regeneran al recompilar. `aapt dump badging` confirmó versión 1.2.0 / 1002000, minSdk 24 y targetSdk 35. La firma v2/v3 pasó `apksigner verify`; el certificado es el mismo del APK 1.1.0 cuyo hash coincide con el checksum publicado. Se inspeccionó el ZIP del APK final: su bundle web contiene el título «Galería - Fichas». Este resultado local no acredita publicación de una release remota.

## Fuentes oficiales

- [Android: firma de aplicaciones y continuidad de actualizaciones](https://developer.android.com/studio/publish/app-signing).
- [PackageManager: canRequestPackageInstalls y certificados](https://developer.android.com/reference/android/content/pm/PackageManager).
- [Release oficial](https://github.com/naomyalvarado2026/animalitos/releases).

## Estado de publicación verificado — 4 diciembre 2026

Web publicada con navegación nueva: commit `44f4ad38a0030bf4f7ad99a0831580f9c4296489`, GitHub Pages run `47474429551` exitoso; Galería - Fichas y menú móvil comprobados en producción. La release Android 1.2.0 todavía NO está publicada: run `47474431140` falló en Validate release signing secrets por configuración ausente de firma. La última release pública sigue siendo 1.1.0.

Para completar el canal: configurar en el repositorio GitHub los secretos ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS y ANDROID_KEY_PASSWORD usando la clave original local; no poner sus valores en el chat, código ni documentos. Configuración: https://github.com/naomyalvarado2026/animalitos/settings/secrets/actions . Después reintentar el workflow fallido. El conector de esta sesión no expone gestión de secretos o subida de assets release; la conexión browser de Chrome devolvió Browser attachment requires a network policy y no pudo utilizarse. La sesión CLI activa no corresponde al propietario Naomy, por lo que no se usó para escribir.

El APK local se recompiló incorporando Transparencia como sección principal independiente y acceso directo móvil, manteniendo versión 1.2.0 porque aún no se ha publicado. El bloqueo de firma CI descrito anteriormente sigue pendiente.

## Integración del catálogo y compilación local — 5 diciembre 2026

La siguiente compilación local se prepara como versión **1.2.1** (`versionCode` **1002001**) para que pueda actualizar instalaciones de la versión 1.2.0. Incluye el bundle web sincronizado, avisos de licencias y las mejoras de navegación, adopción, donaciones y administración. Los archivos locales son `android/release-out/AdoptaME-android.apk`, `AdoptaME-android.apk.sha256` y `AdoptaME-android.json`; sus checksums y datos se regeneran tras compilar.

La publicación pública consultada el 5 de diciembre de 2026 sigue siendo `android-v1.1.0`. Esa release tiene APK y checksum, pero no el manifiesto JSON que `ApkUpdater.kt` exige para descargar y validar una actualización. La publicación 1.2.1 no se realizó desde esta sesión; para que el actualizador la distribuya automáticamente, la release estable debe incluir APK firmado con la clave original, checksum y JSON, bajo el tag `android-v1.2.1`. Android seguirá mostrando su confirmación de instalación y el permiso de origen cuando corresponda.

La compilación local 1.2.1 terminó correctamente el 5 de diciembre de 2026: `versionCode` 1002001, `minSdk` 24, `targetSdk` 35 y tamaño de 26,857,144 bytes. `apksigner verify` confirmó el mismo certificado SHA-256 que el APK anterior: `fe3aa7d41f2f20ad39477799dbb21915bd901034bffaede512202d933b8badfb`. El SHA-256 del APK es `4e9d913a00b43c14774806716e7f83945c2675b442eaa6f5e80c0f99c1866111`; el manifiesto JSON y el archivo `.sha256` locales coinciden, y el APK contiene el bundle web y `THIRD-PARTY-NOTICES.md`. Se conservó una copia local de los artefactos anteriores de 1.2.0. Esta validación local no equivale a publicar la release ni a probar la instalación en un dispositivo.
