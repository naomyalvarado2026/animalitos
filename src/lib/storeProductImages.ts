const dogShirtSlugs = [
  'blanquita',
  'brandon',
  'cheesy',
  'lobo',
  'manchas',
  'max',
  'minnie',
  'moana',
  'noah',
  'scooby',
  'tigresa',
  'yeri',
] as const;

const realProductGalleries: Readonly<Record<string, readonly string[]>> = {
  'camiseta-adoptame': [
    '/brand/merch/reales-2026-12-06/camiseta-modelo.jpg',
    '/brand/merch/generadas-2026-12-06/camiseta-doblada.jpg',
    '/brand/merch/generadas-2026-12-06/camiseta-mockup.jpg',
  ],
  'termo-huellas': [
    '/brand/merch/reales-2026-12-06/tomatodo-frente.jpg',
    '/brand/merch/reales-2026-12-06/tomatodo-angulo.jpg',
    '/brand/merch/reales-2026-12-06/tomatodo-detalle.jpg',
    '/brand/merch/generadas-2026-12-06/tomatodo-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/tomatodo-ambiente.jpg',
  ],
  'tote-bag-adoptame': [
    '/brand/merch/reales-2026-12-06/bolso-frente.jpg',
    '/brand/merch/reales-2026-12-06/bolso-paseo.jpg',
    '/brand/merch/generadas-2026-12-06/bolso-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/bolso-ambiente.jpg',
  ],
  'manta-abrazos': [
    '/brand/merch/reales-2026-12-06/toalla-frente.jpg',
    '/brand/merch/reales-2026-12-06/toalla-detalle.jpg',
    '/brand/merch/generadas-2026-12-06/toalla-doblada.jpg',
    '/brand/merch/generadas-2026-12-06/toalla-en-uso.jpg',
  ],
  'panuelo-me-eligieron': [
    '/brand/merch/reales-2026-12-06/panuelo-frente.jpg',
    '/brand/merch/reales-2026-12-06/panuelo-detalle.jpg',
    '/brand/merch/generadas-2026-12-06/panuelo-estudio.jpg',
    '/brand/merch/generadas-2026-12-06/panuelo-en-perro.jpg',
  ],
};

/** Local image paths for the refreshed shop galleries, or null for other products. */
export function getStoreProductGallery(slug: string): string[] | null {
  const dogSlug = slug.startsWith('camiseta-') ? slug.slice('camiseta-'.length) : '';
  if (dogShirtSlugs.includes(dogSlug as (typeof dogShirtSlugs)[number])) {
    return [
      `/brand/merch/dogs-2026-12-06/${dogSlug}-doblada.jpg`,
      `/brand/merch/dogs-2026-12-06/${dogSlug}-mockup.jpg`,
    ];
  }

  const gallery = realProductGalleries[slug];
  return gallery ? [...gallery] : null;
}
