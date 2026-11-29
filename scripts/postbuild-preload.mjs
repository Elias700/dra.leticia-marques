/**
 * O Angular emite no máximo 10 <link rel="modulepreload">. Com hidratação incremental surgem mais
 * chunks iniciais, e o maior (framework + GSAP) acabava descoberto tarde, atrasando a hidratação e o LCP.
 * Este script percorre os imports estáticos a partir do main-*.js e adiciona os preloads que faltam
 * no HTML pré-renderizado. Roda automaticamente depois do build (npm run build → postbuild).
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(import.meta.dirname, '../dist/dra.leticia-marques/browser');
const files = await readdir(DIST);
const main = files.find((f) => /^main-.*\.js$/.test(f));
if (!main) throw new Error('main-*.js não encontrado em ' + DIST);

// Grafo de imports estáticos (import ... from "./chunk-X.js" / import "./chunk-X.js").
const seen = new Map(); // arquivo -> tamanho
async function walk(file) {
  if (seen.has(file)) return;
  const src = await readFile(path.join(DIST, file), 'utf8');
  seen.set(file, src.length);
  const re = /(?:import|export)\s*(?:[^'"]*?from\s*)?["']\.\/(chunk-[A-Z0-9]+\.js)["']/g;
  for (const m of src.matchAll(re)) await walk(m[1]);
}
await walk(main);
seen.delete(main);

for (const html of ['index.html', 'index.csr.html']) {
  const file = path.join(DIST, html);
  let doc;
  try {
    doc = await readFile(file, 'utf8');
  } catch {
    continue;
  }
  const missing = [...seen.entries()]
    .filter(([f]) => !doc.includes(`href="${f}"`))
    .sort((a, b) => b[1] - a[1]) // maiores primeiro
    .map(([f]) => f);
  if (!missing.length) continue;
  const links = missing.map((f) => `<link rel="modulepreload" href="${f}">`).join('');
  doc = doc.replace(/(<link rel="modulepreload")/, `${links}$1`);
  await writeFile(file, doc);
  console.log(`✓ ${html}: +${missing.length} modulepreload (${missing.join(', ')})`);
}
