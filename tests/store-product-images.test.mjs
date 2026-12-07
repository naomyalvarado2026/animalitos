import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import ts from 'typescript';
import { productGalleryImages } from '../src/lib/storeGallery.ts';

const projectRoot = process.cwd();
const source = readFileSync(resolve(projectRoot, 'src/lib/storeProductImages.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { getStoreProductGallery } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

const curatedGalleries = {
  'camiseta-adoptame': [
    '/brand/merch/generadas-2026-12-06/camiseta-doblada.jpg',
    '/brand/merch/generadas-2026-12-06/camiseta-mockup.jpg',
  ],
  'termo-huellas': [
    '/brand/merch/generadas-2026-12-06/tomatodo-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/tomatodo-ambiente.jpg',
  ],
  'tote-bag-adoptame': [
    '/brand/merch/generadas-2026-12-06/bolso-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/bolso-ambiente.jpg',
  ],
  'manta-abrazos': [
    '/brand/merch/generadas-2026-12-06/toalla-doblada.jpg',
    '/brand/merch/generadas-2026-12-06/toalla-en-uso.jpg',
  ],
  'panuelo-me-eligieron': [
    '/brand/merch/generadas-2026-12-06/panuelo-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/panuelo-en-perro.jpg',
  ],
  'buzo-manada': ['/brand/merch/buzo-render-960.webp'],
  'gorra-adoptame': ['/brand/merch/gorra-render-960.webp', '/brand/merch/gorra-coral-render-960.webp'],
};

test('cada artículo conserva exactamente su galería aprobada y todos los archivos existen', () => {
  for (const [slug, expected] of Object.entries(curatedGalleries)) {
    const actual = getStoreProductGallery(slug);
    assert.deepEqual(actual, expected, `${slug} debe usar solo sus imágenes aprobadas`);
    for (const imagePath of expected) {
      assert.ok(existsSync(resolve(projectRoot, 'public', imagePath.slice(1))), `${imagePath} debe existir`);
    }
  }
});

test('las variantes activas nunca agregan fotos fuera de las galerías aprobadas', () => {
  for (const [slug, approvedImages] of Object.entries(curatedGalleries)) {
    const actual = productGalleryImages(approvedImages, '/brand/merch/foto-retirada.jpg', '/brand/merch/fallback.jpg', true);
    assert.deepEqual(actual, approvedImages, `${slug} debe conservar solo sus fotos aprobadas incluso con variantes activas`);
  }
});

test('cada camiseta de perrito conserva sus dos diseños asociados', () => {
  for (const slug of ['blanquita', 'brandon', 'cheesy', 'lobo', 'manchas', 'max', 'minnie', 'moana', 'noah', 'scooby', 'tigresa', 'yeri']) {
    const gallery = getStoreProductGallery(`camiseta-${slug}`);
    assert.deepEqual(gallery, [
      `/brand/merch/dogs-2026-12-06/${slug}-doblada.jpg`,
      `/brand/merch/dogs-2026-12-06/${slug}-mockup.jpg`,
    ]);
    for (const imagePath of gallery) {
      assert.ok(existsSync(resolve(projectRoot, 'public', imagePath.slice(1))), `${imagePath} debe existir`);
    }
  }
});

test('los productos sin curaduría conservan el fallback del catálogo', () => {
  assert.equal(getStoreProductGallery('producto-sin-curaduria'), null);
});
