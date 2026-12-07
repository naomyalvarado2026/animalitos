import { mkdir, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const finals = path.join(root, 'finales');
const edge = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const C = {
  ink: '#17022b',
  violet: '#3c096c',
  coral: '#ff8069',
  lavender: '#e0beff',
  pale: '#f1e2ff',
  white: '#ffffff',
};

const defs = `
<defs>
  <style>
    @font-face { font-family: Poppins; src: url('../fuentes/poppins/Poppins-400.woff2') format('woff2'); font-weight: 400; }
    @font-face { font-family: Poppins; src: url('../fuentes/poppins/Poppins-700.woff2') format('woff2'); font-weight: 700; }
    @font-face { font-family: Poppins; src: url('../fuentes/poppins/Poppins-800.woff2') format('woff2'); font-weight: 800; }
    text { font-family: Poppins, 'Segoe UI', sans-serif; text-rendering: geometricPrecision; }
  </style>
  <linearGradient id="photoFade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#17022b" stop-opacity=".16" />
    <stop offset="1" stop-color="#17022b" stop-opacity="0" />
  </linearGradient>
</defs>`;

const t = (x, y, size, text, fill = C.white, weight = 400, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${text}</text>`;

const logo = (x, y, width) =>
  `<image href="../marca/adoptame-logo-negative.webp" x="${x}" y="${y}" width="${width}" height="${width / 3.22}" preserveAspectRatio="xMinYMid meet" />`;

const photo = (file, x, y, width, height) =>
  `<image href="../fotos/${file}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />`;

const qr = (x, y, cardSize, labelY, labelSize = 20) => {
  const quiet = 40;
  const qrSize = cardSize - quiet * 2;
  const cx = x + quiet;
  const cy = y + quiet;
  const ccx = x + cardSize / 2;
  return `
    <rect x="${x}" y="${y}" width="${cardSize}" height="${cardSize}" rx="24" fill="${C.white}" stroke="${C.pale}" stroke-width="3" />
    <image href="../qr/adoptame-original.svg" x="${cx}" y="${cy}" width="${qrSize}" height="${qrSize}" preserveAspectRatio="xMidYMid meet" />
    <circle cx="${ccx}" cy="${labelY - 30}" r="5" fill="${C.coral}" />
    ${t(ccx, labelY, labelSize, 'ESCANEA PARA VISITAR LA WEB', C.pale, 700, 'text-anchor="middle" letter-spacing="1.1"')}
  `;
};

const frame = (width, height, body) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${defs}${body}</svg>`;

const pieces = [
  {
    name: 'adoptame-visita-web-1080x1920', width: 1080, height: 1920,
    body: `
      <rect width="1080" height="1920" fill="${C.ink}" />
      ${photo('adoptame-grupo-jardin-master.png', 0, 0, 1080, 608)}
      <rect x="0" y="608" width="1080" height="1312" fill="${C.ink}" />
      <rect x="70" y="742" width="74" height="7" rx="4" fill="${C.coral}" />
      ${logo(70, 646, 214)}
      ${t(70, 795, 22, 'EL PRIMER PASO ES CONOCERLOS', C.coral, 700, 'letter-spacing="2.7"')}
      ${t(70, 884, 66, 'Conócelos', C.white, 800)}
      ${t(70, 958, 66, 'en nuestra web.', C.coral, 800)}
      ${t(70, 1045, 27, 'Descubre a los perros del refugio y el proceso de adopción,', C.pale, 400)}
      ${t(70, 1087, 27, 'con información clara para dar el siguiente paso.', C.pale, 400)}
      ${qr(370, 1170, 340, 1565, 20)}
      ${t(540, 1635, 21, 'ADOPTAME · VISITA LA WEB', C.lavender, 700, 'text-anchor="middle" letter-spacing="2"')}
      <circle cx="540" cy="1730" r="4" fill="${C.coral}" />
      ${t(540, 1810, 24, 'AdoptaME', C.white, 700, 'text-anchor="middle"')}
    `,
  },
  {
    name: 'adoptame-visita-web-1080x1080', width: 1080, height: 1080,
    body: `
      <rect width="1080" height="1080" fill="${C.ink}" />
      ${photo('adoptame-grupo-porche-master.png', 0, 0, 1080, 608)}
      <rect x="0" y="608" width="1080" height="472" fill="${C.ink}" />
      ${logo(58, 638, 200)}
      ${t(58, 746, 18, 'ADOPTAME · ANIMALITOS DEL REFUGIO', C.coral, 700, 'letter-spacing="1.8"')}
      ${t(58, 812, 48, 'Conoce sus historias.', C.white, 800)}
      ${t(58, 858, 22, 'Perros del refugio y proceso de adopción,', C.pale, 400)}
      ${t(58, 892, 22, 'en un mismo lugar.', C.pale, 400)}
      ${qr(720, 642, 290, 982, 17)}
    `,
  },
  {
    name: 'adoptame-visita-web-1920x1080', width: 1920, height: 1080,
    body: `
      <rect width="1920" height="1080" fill="${C.ink}" />
      ${photo('adoptame-grupo-patio-master.png', 0, 0, 1920, 1080)}
      <rect x="0" y="718" width="1920" height="362" fill="${C.ink}" fill-opacity=".96" />
      ${logo(88, 754, 205)}
      ${t(88, 858, 20, 'SUS HISTORIAS EMPIEZAN POR CONOCERLOS', C.coral, 700, 'letter-spacing="2.4"')}
      ${t(88, 927, 54, 'Conoce a los perros de AdoptaME.', C.white, 800)}
      ${t(88, 981, 25, 'Perfiles y proceso de adopción disponibles en nuestra web.', C.pale, 400)}
      ${qr(1530, 727, 300, 1060, 17)}
    `,
  },
  {
    name: 'adoptame-visita-web-1440x1080', width: 1440, height: 1080,
    body: `
      <rect width="1440" height="1080" fill="${C.ink}" />
      ${photo('adoptame-grupo-jardin-master.png', 0, 0, 920, 518)}
      <rect x="0" y="518" width="920" height="562" fill="${C.ink}" />
      <rect x="920" y="0" width="520" height="1080" fill="${C.violet}" />
      ${t(66, 676, 20, 'UNA HISTORIA EMPIEZA AQUÍ', C.coral, 700, 'letter-spacing="2.2"')}
      ${t(66, 752, 54, 'Conócelos.', C.white, 800)}
      ${t(66, 811, 54, 'Conoce el proceso.', C.white, 800)}
      ${t(66, 884, 25, 'Los perros del refugio y la guía de adopción', C.pale, 400)}
      ${t(66, 924, 25, 'están disponibles en la web de AdoptaME.', C.pale, 400)}
      ${logo(977, 58, 236)}
      ${t(978, 205, 18, 'VISITA LA WEB', C.coral, 700, 'letter-spacing="2.5"')}
      ${t(978, 278, 43, 'AdoptaME', C.white, 800)}
      ${t(978, 329, 43, 'te espera online.', C.white, 800)}
      ${t(978, 394, 22, 'Conoce a los perros del refugio,', C.pale, 400)}
      ${t(978, 430, 22, 'sus historias y el proceso', C.pale, 400)}
      ${t(978, 466, 22, 'de adopción.', C.pale, 400)}
      ${qr(1002, 595, 340, 1000, 18)}
    `,
  },
  {
    name: 'adoptame-visita-web-1080x1440', width: 1080, height: 1440,
    body: `
      <rect width="1080" height="1440" fill="${C.ink}" />
      ${photo('adoptame-grupo-patio-master.png', 0, 0, 1080, 608)}
      <rect x="0" y="608" width="1080" height="832" fill="${C.ink}" />
      ${logo(64, 638, 196)}
      ${t(64, 757, 18, 'ADOPTAME · ANIMALITOS DEL REFUGIO', C.coral, 700, 'letter-spacing="1.8"')}
      ${t(64, 825, 52, 'El primer paso', C.white, 800)}
      ${t(64, 885, 52, 'es conocerlos.', C.coral, 800)}
      ${t(64, 952, 23, 'Descubre a los perros del refugio y el proceso', C.pale, 400)}
      ${t(64, 989, 23, 'de adopción en la web de AdoptaME.', C.pale, 400)}
      ${qr(370, 1030, 340, 1420, 18)}
    `,
  },
  {
    name: 'adoptame-visita-web-1944x1080', width: 1944, height: 1080,
    body: `
      <rect width="1944" height="1080" fill="${C.ink}" />
      ${photo('adoptame-grupo-porche-master.png', 0, 0, 1290, 726)}
      <rect x="0" y="726" width="1290" height="354" fill="${C.ink}" />
      <rect x="1290" y="0" width="654" height="1080" fill="${C.violet}" />
      ${t(78, 822, 20, 'CONOCE A LOS PERROS DEL REFUGIO', C.coral, 700, 'letter-spacing="2.4"')}
      ${t(78, 894, 55, 'Conoce sus historias.', C.white, 800)}
      ${t(78, 952, 25, 'El proceso de adopción también está en la web de AdoptaME.', C.pale, 400)}
      ${logo(1362, 58, 250)}
      ${t(1362, 206, 18, 'UN PRIMER PASO', C.coral, 700, 'letter-spacing="2.4"')}
      ${t(1362, 270, 45, 'Conócelos', C.white, 800)}
      ${t(1362, 324, 45, 'en nuestra web.', C.white, 800)}
      ${t(1362, 394, 22, 'Perfiles e información', C.pale, 400)}
      ${t(1362, 430, 22, 'sobre la adopción', C.pale, 400)}
      ${t(1362, 466, 22, 'en un solo lugar.', C.pale, 400)}
      ${qr(1448, 540, 350, 943, 17)}
    `,
  },
];

await mkdir(finals, { recursive: true });
for (const piece of pieces) {
  const svgPath = path.join(here, `${piece.name}.svg`);
  await writeFile(svgPath, frame(piece.width, piece.height, piece.body), 'utf8');
  const pngPath = path.join(finals, `${piece.name}.png`);
  const profile = path.resolve(process.cwd(), '.temp', 'edge-profiles', piece.name);
  const args = [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    `--user-data-dir=${profile}`, `--window-size=${piece.width},${piece.height}`, '--force-device-scale-factor=1',
    `--screenshot=${pngPath}`, pathToFileURL(svgPath).href,
  ];
  const rendered = spawnSync(edge, args, { stdio: 'inherit', windowsHide: true });
  if (rendered.error || rendered.status !== 0) {
    throw rendered.error || new Error(`Edge terminó con estado ${rendered.status} al renderizar ${piece.name}`);
  }
  console.log(`${piece.name}: ${piece.width}x${piece.height}`);
}
