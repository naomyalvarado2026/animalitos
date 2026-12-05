import test from 'node:test';
import assert from 'node:assert/strict';
import { ANDROID_APK_FILENAME, parseGithubApkRelease } from '../src/lib/androidApp.ts';

const official = {
  tag_name: 'android-v1.2.0',
  html_url: 'https://github.com/naomyalvarado2026/animalitos/releases/tag/android-v1.2.0',
  published_at: '2026-12-05T01:00:00Z',
  body: 'Menú mejorado.\nActualizaciones de Android.',
  draft: false,
  prerelease: false,
  assets: [{
    name: ANDROID_APK_FILENAME,
    size: 26_160_687,
    browser_download_url: 'https://github.com/naomyalvarado2026/animalitos/releases/download/android-v1.2.0/AdoptaME-android.apk',
  }],
};

test('la ficha muestra notas, fecha, versión y tamaño de un APK oficial estable', () => {
  const release = parseGithubApkRelease(official);
  assert.equal(release.isLiveRelease, true);
  assert.equal(release.version, '1.2.0');
  assert.equal(release.notes, official.body);
  assert.equal(release.publishedAt, official.published_at);
  assert.equal(release.sizeLabel, '24.9 MB');
});

test('no promociona borradores, previews, etiquetas ajenas ni APK de otro lanzamiento', () => {
  for (const changed of [
    { draft: true },
    { prerelease: true },
    { tag_name: 'web-v2.0.0' },
    { assets: [{ ...official.assets[0], name: 'another.apk' }] },
    { assets: [{ ...official.assets[0], browser_download_url: 'https://github.com/naomyalvarado2026/animalitos/releases/download/android-v1.1.0/AdoptaME-android.apk' }] },
  ]) {
    assert.equal(parseGithubApkRelease({ ...official, ...changed }).isLiveRelease, false);
  }
});

test('las notas se tratan como texto y no se inventan cuando faltan', () => {
  assert.equal(parseGithubApkRelease({ ...official, body: null }).notes, null);
  assert.equal(parseGithubApkRelease({ ...official, body: '<script>alert(1)</script>' }).notes, '<script>alert(1)</script>');
});
