/**
 * Copia as fontes (licença SIL OFL, pacotes @fontsource-variable) para public/fonts com nomes fixos,
 * só o subconjunto latino (cobre o português). Nomes fixos permitem <link rel="preload"> no index.html,
 * para as fontes chegarem antes do primeiro layout (evita re-layouts caros na troca de fonte).
 */
import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public/fonts');
const FILES = [
  ['@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2', 'cormorant-garamond-latin-normal.woff2'],
  ['@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2', 'cormorant-garamond-latin-italic.woff2'],
  ['@fontsource-variable/jost/files/jost-latin-wght-normal.woff2', 'jost-latin-normal.woff2'],
];

await mkdir(OUT, { recursive: true });
for (const [from, to] of FILES) await copyFile(path.join(ROOT, 'node_modules', from), path.join(OUT, to));
console.log(`✓ ${FILES.length} fontes em public/fonts`);
