import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productGalleryImages, usesReferencePhotos } from '../src/lib/storeGallery.ts';

test('una galería curada de producto activo no reincorpora fotos retiradas por sus variantes', () => {
  assert.deepEqual(productGalleryImages(['real.jpg', 'detalle.jpg'], 'foto-retirada.jpg', 'fallback.jpg', true), ['real.jpg', 'detalle.jpg']);
});

test('una variante activa puede destacarse si ya pertenece a la galería aprobada', () => {
  assert.deepEqual(productGalleryImages(['real.jpg', 'detalle.jpg'], 'detalle.jpg', 'fallback.jpg', true), ['detalle.jpg', 'real.jpg']);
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
