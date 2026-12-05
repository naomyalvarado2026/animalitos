import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const dist = path.join(root, 'dist');
const viteConfig = await readFile(path.join(root, 'vite.config.ts'), 'utf8');
const basePath = viteConfig.match(/base:\s*['"]([^'"]+)['"]/)?.[1] ?? '/';
const basePrefix = basePath === '/' ? '' : basePath.replace(/\/$/, '');
const siteOrigin = (process.env.VITE_SITE_ORIGIN ?? 'https://naomyalvarado2026.github.io').replace(/\/$/, '');

const vite = await createServer({ configFile: path.join(root, 'vite.config.ts'), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { PUBLIC_PAGES: staticRoutes } = await vite.ssrLoadModule('/src/lib/publicPages.ts');
const publicRoutePaths = staticRoutes.map(({ path: routePath }) => routePath);

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function upsertMeta(html, attribute, key, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function upsertCanonical(html, href) {
  const pattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i;
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function pageUrl(routePath) {
  const clean = routePath === '/' ? '' : `${routePath.replace(/^\//, '').replace(/\/$/, '')}/`;
  return new URL(`${basePrefix}/${clean}`, `${siteOrigin}/`).toString();
}

function imageUrl(imagePath) {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return new URL(`${basePrefix}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`, `${siteOrigin}/`).toString();
}

async function writeRoute(template, route, structuredData) {
  const canonical = pageUrl(route.path);
  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = upsertMeta(html, 'name', 'description', route.description);
  html = upsertMeta(html, 'property', 'og:title', route.title);
  html = upsertMeta(html, 'property', 'og:description', route.description);
  html = upsertMeta(html, 'property', 'og:image', route.image ?? imageUrl('/images/dog_max.jpg'));
  html = upsertMeta(html, 'property', 'og:url', canonical);
  html = upsertCanonical(html, canonical);
  if (route.ogType === 'article') html = upsertMeta(html, 'property', 'og:type', 'article');
  if (structuredData) {
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    html = html.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`);
  }

  const relativePath = route.path === '/' ? '' : route.path.replace(/^\//, '');
  const outputDir = path.join(dist, relativePath);
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'index.html'), html, 'utf8');
  return canonical;
}

let routesForSitemap = [];
try {
  const { REFUGE_DOG_PROFILES } = await vite.ssrLoadModule('/src/data/refugeDogProfiles.ts');
  const { getDefaultDogEditorial } = await vite.ssrLoadModule('/src/data/dogEditorialProfiles.ts');
  const template = await readFile(path.join(dist, 'index.html'), 'utf8');
  for (const route of staticRoutes) routesForSitemap.push(await writeRoute(template, route));
  for (const dog of REFUGE_DOG_PROFILES.filter((profile) => profile.is_published)) {
    const editorial = getDefaultDogEditorial(dog.adoption_slug);
    const title = `${dog.name} busca familia | AdoptaME`;
    const description = dog.description;
    const canonical = await writeRoute(template, {
      path: `/adopta/${dog.adoption_slug}`,
      title,
      description,
      image: imageUrl(editorial?.cover_image_url ?? dog.main_image_url),
      ogType: 'article',
    }, {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      image: imageUrl(editorial?.cover_image_url ?? dog.main_image_url),
      mainEntityOfPage: `${siteOrigin}${basePrefix}/adopta/${dog.adoption_slug}`,
      about: { '@type': 'Thing', name: 'Adopción responsable de perros' },
    });
    routesForSitemap.push(canonical);
    publicRoutePaths.push(`/adopta/${dog.adoption_slug}`);
  }

  await writeFile(path.join(dist, 'public-routes.json'), `${JSON.stringify(publicRoutePaths.sort(), null, 2)}\n`, 'utf8');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routesForSitemap.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${siteOrigin}${basePath}sitemap.xml\n`, 'utf8');
} finally {
  await vite.close();
}

console.log(`Generated ${routesForSitemap.length} public SEO routes and sitemap entries.`);
