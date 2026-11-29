/**
 * Gera public/robots.txt e public/sitemap.xml a partir de SITE (core/data/site-content.ts).
 * - Sem domínio (SITE.url vazio): robots sem linha de Sitemap e nenhum sitemap.xml (sem domínio de exemplo).
 * - Com domínio: sitemap com a URL final.
 * O noindex pré-lançamento é feito pela meta robots (SITE.launched = false).
 * Roda automaticamente antes do build (npm run build → prebuild).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const src = await readFile(path.join(ROOT, 'src/app/core/data/site-content.ts'), 'utf8');
const url = (src.match(/url:\s*'([^']*)'/)?.[1] ?? '').replace(/\/$/, '');
const launched = /launched:\s*true/.test(src);

const robots = ['User-agent: *', 'Allow: /'];
if (url && launched) robots.push('', `Sitemap: ${url}/sitemap.xml`);
await writeFile(path.join(ROOT, 'public/robots.txt'), robots.join('\n') + '\n');

const sitemapPath = path.join(ROOT, 'public/sitemap.xml');
if (url) {
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(
    sitemapPath,
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
  );
} else {
  await rm(sitemapPath, { force: true });
}
console.log(`✓ robots.txt${url ? ' + sitemap.xml' : ''} (launched=${launched}, url=${url || '—'})`);
