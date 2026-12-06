import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productGalleryImages, usesReferencePhotos } from '../src/lib/storeGallery.ts';

test('las fotos reales no incorporan imágenes de variantes de otro producto', () => {
  assert.deepEqual(productGalleryImages(['real.jpg', 'detalle.jpg'], 'coral.jpg', 'real.jpg', true), ['real.jpg', 'detalle.jpg']);
});
test('galería normal conserva imagen de variante sin duplicados', () => {
  assert.deepEqual(productGalleryImages(['base.jpg', 'detalle.jpg'], 'azul.jpg', 'base.jpg', false), ['azul.jpg', 'base.jpg', 'detalle.jpg']);
});
test('una propuesta con galería real se identifica como referencia', () => {
  assert.equal(usesReferencePhotos(true, false), true);
  assert.equal(usesReferencePhotos(true, true), false);
});

test('una variante disponible abre su foto antes que la galería general', () => {
  assert.equal(productGalleryImages(['real.jpg'], 'azul.jpg', 'real.jpg', false)[0], 'azul.jpg');
});
