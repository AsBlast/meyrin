/** Serveur statique de prévisualisation : slash final, 404 réel, compression, en-têtes. */
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { createBrotliCompress } from 'node:zlib';

const ROOT = resolve('build/client');
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};
const headers = JSON.parse(readFileSync('vercel.json', 'utf8')).headers[0].headers;

createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  let file = join(ROOT, normalize(pathname));
  let status = 200;
  if (!file.startsWith(ROOT + sep) && file !== ROOT) file = join(ROOT, '404.html');
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) return res.writeHead(308, { Location: `${pathname}/` }).end();
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) {
    file = join(ROOT, '404.html');
    status = 404;
  }
  for (const { key, value } of headers) {
    if (!['Strict-Transport-Security', 'Content-Security-Policy'].includes(key))
      res.setHeader(key, value);
  }
  res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
  res.setHeader(
    'Cache-Control',
    pathname.startsWith('/assets/')
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
  );
  const compress =
    /\.(html|js|css|xml|txt|json)$/.test(file) && req.headers['accept-encoding']?.includes('br');
  if (compress) res.setHeader('Content-Encoding', 'br');
  res.writeHead(status);
  const stream = createReadStream(file);
  (compress ? stream.pipe(createBrotliCompress()) : stream).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
