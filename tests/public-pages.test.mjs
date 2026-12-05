import test from 'node:test';
import assert from 'node:assert/strict';
import { PUBLIC_PAGES, getPublicPage } from '../src/lib/publicPages.ts';

test('los títulos solicitados son consistentes en navegación directa', () => {
  assert.equal(getPublicPage('/').title, 'Inicio | AdoptaME');
  assert.equal(getPublicPage('/adopta/').title, 'Galería - Fichas | AdoptaME');
  assert.equal(getPublicPage('/voluntariado').title, 'Voluntariado | AdoptaME');
  assert.equal(new Set(PUBLIC_PAGES.map(p => p.path)).size, PUBLIC_PAGES.length);
});

test('las fichas, solicitudes y subpáginas conservan un contexto específico', () => {
  assert.equal(getPublicPage('/adopta/blanquita').label, 'Ficha de adopción');
  assert.equal(getPublicPage('/comunidad/luna/solicitud').label, 'Solicitud de adopción');
  assert.equal(getPublicPage('/transparencia/ingresos/donaciones/').label, 'Donaciones recibidas');
  assert.equal(getPublicPage('/no-existe').label, 'Página no encontrada');
});
