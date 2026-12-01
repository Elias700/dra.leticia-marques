/**
 * Gera as imagens otimizadas do site a partir de public/originals/ (fora do bundle).
 * Uso: npm run images
 *
 * Saídas:
 *  - public/img/<nome>-<largura>.webp  (consumidas pelo loader do NgOptimizedImage)
 *  - public/og-image.jpg (1200×630)
 *  - favicons + site.webmanifest em public/
 *
 * A logo NÃO é redesenhada: o favicon usa um recorte do símbolo (L + perfil) do PNG original.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'public/originals');
const OUT_IMG = path.join(ROOT, 'public/img');
const PUBLIC = path.join(ROOT, 'public');

const BRAND_BG = { r: 0xf2, g: 0xe6, b: 0xd8, alpha: 1 }; // --color-bg
const OLIVE = '#494831';
const WIDTHS = [480, 768, 1080, 1440];

/** Recortes (em px do original). */
const SOURCES = {
  borgonha: path.join(SRC, 'dra-retrato-borgonha.png'), // 1184×1328, recorte transparente
  peeling: path.join(SRC, 'dra-peeling-clinica.png'), // 1142×1378 — só o topo (rosto) pode ser usado
  logo: path.join(SRC, 'logo-dra-leticia-marques.png'), // 1774×887
};

const JOBS = [
  // Hero / Sobre: retrato da Drª. (meio corpo).
  { name: 'dra-retrato', src: SOURCES.borgonha },
  // Close do rosto para o CTA final (enquadramento diferente do hero).
  { name: 'dra-rosto', src: SOURCES.borgonha, extract: { left: 170, top: 40, width: 860, height: 900 } },
  // Topo da foto de clínica: apenas rosto + gola do jaleco (sem pincel, luvas ou paciente).
  { name: 'dra-consulta', src: SOURCES.peeling, extract: { left: 0, top: 0, width: 1142, height: 760 } },
  // Sobre: foto de clínica inteira (aprovada pelo usuário em 2026-12-01).
  { name: 'dra-peeling', src: SOURCES.peeling },
  // Logo completa e símbolo.
  { name: 'logo', src: SOURCES.logo, widths: [240, 480, 960], trim: true },
  { name: 'logo-simbolo', src: SOURCES.logo, widths: [240, 480], extract: { left: 430, top: 0, width: 840, height: 580 }, trim: true },
];

async function buildResponsive(job) {
  const widths = job.widths ?? WIDTHS;
  for (const width of widths) {
    let img = sharp(job.src);
    if (job.extract) img = img.extract(job.extract);
    if (job.trim) img = sharp(await img.png().toBuffer()).trim({ threshold: 1 });
    const buf = await img
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 90, effort: 5, smartSubsample: true })
      .toBuffer();
    await writeFile(path.join(OUT_IMG, `${job.name}-${width}.webp`), buf);
  }
  console.log(`✓ ${job.name}`);
}

async function symbolSquare(size, { bg, padding }) {
  const symbol = await sharp(SOURCES.logo)
    .extract({ left: 430, top: 0, width: 840, height: 580 })
    .png()
    .toBuffer();
  const trimmed = await sharp(symbol).trim({ threshold: 1 }).png().toBuffer();
  const inner = Math.round(size * (1 - padding * 2));
  const resized = await sharp(trimmed)
    .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg ?? { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: resized, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function buildFavicons() {
  const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
  const icoPngs = await Promise.all([16, 32, 48].map((s) => symbolSquare(s, { bg: transparent, padding: 0.02 })));
  await writeFile(path.join(PUBLIC, 'favicon.ico'), await pngToIco(icoPngs));
  await writeFile(path.join(PUBLIC, 'favicon-32.png'), icoPngs[1]);
  await writeFile(path.join(PUBLIC, 'apple-touch-icon.png'), await symbolSquare(180, { bg: BRAND_BG, padding: 0.12 }));
  await writeFile(path.join(PUBLIC, 'icon-192.png'), await symbolSquare(192, { bg: BRAND_BG, padding: 0.1 }));
  await writeFile(path.join(PUBLIC, 'icon-512.png'), await symbolSquare(512, { bg: BRAND_BG, padding: 0.1 }));
  // Maskable: símbolo dentro da safe zone (círculo de 80%).
  await writeFile(path.join(PUBLIC, 'icon-maskable-512.png'), await symbolSquare(512, { bg: BRAND_BG, padding: 0.22 }));

  const manifest = {
    name: 'Drª. Letícia Marques — Saúde da Pele e Estética Médica',
    short_name: 'Drª. Letícia',
    lang: 'pt-BR',
    start_url: '/',
    display: 'standalone',
    theme_color: OLIVE,
    background_color: '#F2E6D8',
    icons: [
      { src: '/icon-192.png?v=1', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png?v=1', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png?v=1', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  await writeFile(path.join(PUBLIC, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
  console.log('✓ favicons + manifest');
}

async function buildOgImage() {
  const W = 1200;
  const H = 630;
  const glow = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs>
        <radialGradient id="g" cx="78%" cy="45%" r="55%">
          <stop offset="0" stop-color="#B49A61" stop-opacity=".38"/>
          <stop offset="1" stop-color="#F2E6D8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#F2E6D8"/>
      <rect width="100%" height="100%" fill="url(#g)"/>
    </svg>`,
  );
  const portrait = await sharp(SOURCES.borgonha).resize({ height: 600 }).png().toBuffer();
  const logo = await sharp(SOURCES.logo).trim({ threshold: 1 }).resize({ width: 560 }).png().toBuffer();
  const buf = await sharp(glow)
    .composite([
      { input: logo, left: 40, top: 185 },
      { input: portrait, left: W - 560, top: H - 600 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  await writeFile(path.join(PUBLIC, 'og-image.jpg'), buf);
  console.log('✓ og-image.jpg');
}

await mkdir(OUT_IMG, { recursive: true });
for (const job of JOBS) await buildResponsive(job);
await buildFavicons();
await buildOgImage();
