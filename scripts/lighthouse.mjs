/** Lighthouse mobile (réseau/CPU simulés) sur la build servie localement. */
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const paths = ['/', '/galerie/', '/adhesion/', '/hommages/', '/concours/'];
mkdirSync('reports', { recursive: true });
const server = spawn('node', ['scripts/serve.mjs'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1000));
const rows = [];
try {
  for (const path of paths) {
    const name = path.replaceAll('/', '') || 'accueil';
    execFileSync(
      'npx',
      [
        '-y',
        'lighthouse@12',
        `http://localhost:4173${path}`,
        '--quiet',
        '--output=json',
        '--output=html',
        `--output-path=reports/${name}`,
        '--chrome-flags=--headless=new --no-sandbox',
      ],
      { stdio: 'inherit' },
    );
    const r = JSON.parse(readFileSync(`reports/${name}.report.json`, 'utf8'));
    const score = (k) => Math.round(r.categories[k].score * 100);
    const metric = (k) => r.audits[k].displayValue;
    rows.push(
      `| ${path} | ${score('performance')} | ${score('accessibility')} | ${score('best-practices')} | ${score('seo')} | ${metric('largest-contentful-paint')} | ${metric('cumulative-layout-shift')} | ${metric('total-blocking-time')} |`,
    );
  }
} finally {
  server.kill();
}
const table = `| Page | Perf. | Access. | Bonnes prat. | SEO | LCP | CLS | TBT |\n|---|---|---|---|---|---|---|---|\n${rows.join('\n')}\n`;
writeFileSync('reports/lighthouse.md', table);
console.log(table);
