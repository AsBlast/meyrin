/** Après le build : 404.html, sitemap.xml, robots.txt, CSP par page et contrôle des budgets. */
import { createHash } from 'node:crypto';
import { copyFile, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { loadEnv } from 'vite';

const OUT = 'build/client';
const env = { ...loadEnv('production', process.cwd(), 'VITE_'), ...process.env };
const site = (env.VITE_SITE_URL || 'https://www.exemple.ch').replace(/\/$/, '');
if (site.includes('exemple.ch')) console.warn('⚠ VITE_SITE_URL non défini : URL fictive utilisée.');
const origin = (url) => (url && /^https?:/.test(url) ? new URL(url).origin : '');
const connect = ["'self'", origin(env.VITE_API_URL), origin(env.VITE_MONITORING_URL)]
  .filter(Boolean)
  .join(' ');

await rm(join(OUT, '__spa-fallback.html'), { force: true });
const files = await readdir(OUT, { recursive: true });
const pages = files.filter((f) => f.endsWith('.html'));

// Garde-fou SEO : chaque page doit être réellement pré-rendue.
for (const file of pages) {
  if (!(await readFile(join(OUT, file), 'utf8')).includes('<h1')) {
    throw new Error(`Pré-rendu vide (aucun H1) : ${file}`);
  }
}

for (const file of pages) {
  const path = join(OUT, file);
  const html = await readFile(path, 'utf8');
  const hashes = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .filter(([, attrs = '']) => !/\ssrc=|ld\+json/.test(attrs))
    .map(([, , code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(hashes)].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    `connect-src ${connect}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
  await writeFile(
    path,
    html.replace(
      /<meta charSet="utf-8"\/>/i,
      (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${csp}"/>`,
    ),
  );
}

await copyFile(join(OUT, '404/index.html'), join(OUT, '404.html'));

const routes = pages
  .filter((f) => f.endsWith('index.html'))
  .map((f) => `/${f.slice(0, -'index.html'.length)}`)
  .filter((r) => !['/404/', '/espace-membres/'].includes(r))
  .sort();
await writeFile(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${site}${r}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);

// Budgets : JS chargé à l'ouverture de l'accueil, CSS total.
const home = await readFile(join(OUT, 'index.html'), 'utf8');
const size = async (list) => {
  let total = 0;
  for (const f of list) total += gzipSync(await readFile(join(OUT, f))).length;
  return total / 1024;
};
const js = await size(new Set(home.match(/assets\/[^"' ]+\.js/g)));
const css = await size(files.filter((f) => f.endsWith('.css')));
console.log(
  `Sitemap : ${routes.length} URL · JS initial ${js.toFixed(1)} Ko gzip · CSS ${css.toFixed(1)} Ko gzip`,
);
if (js >= 180 || css >= 40) {
  console.error('Budget de performance dépassé.');
  process.exit(1);
}
