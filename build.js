// Static site build: renders every page in src/pages to dist/, copies assets
// and writes sitemap.xml and robots.txt. No dependencies; run `npm run build`.

import { mkdir, rm, writeFile, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/data/site.js';
import { renderPage } from './src/lib/layout.js';
import home from './src/pages/home.js';
import about from './src/pages/about.js';
import services from './src/pages/services.js';
import categories from './src/pages/categories.js';
import forms from './src/pages/forms.js';
import legal from './src/pages/legal.js';
import divisions from './src/pages/divisions.js';
import guides from './src/pages/guides.js';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

const pages = [home, about, ...services, ...categories, ...divisions, ...guides, ...forms, ...legal].filter((p) => !p.enabled || p.enabled());

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const page of pages) {
  const file = page.path.endsWith('.html') ? page.path : join(page.path, 'index.html');
  const dest = join(out, file);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, renderPage(page));
}

await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
// Files that must sit at the site root unchanged, e.g. search-engine verification files.
await cp(join(root, 'src/root'), out, { recursive: true });

// No <lastmod>: every page would get the build date, which search engines
// learn to ignore. They re-crawl on their own schedule instead.
const urls = pages
  .filter((p) => !p.is404 && !p.noindex)
  .map((p) => `  <url><loc>${new URL(p.path, site.url).href}</loc></url>`)
  .join('\n');
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', site.url).href}\n`);
// Tell GitHub Pages to serve files as-is.
await writeFile(join(out, '.nojekyll'), '');
const base = new URL(site.url).pathname;
// Send the Netlify address to the real domain so search engines index only
// one copy. Branch and deploy previews use other addresses and are unaffected.
const NETLIFY_HOST = 'axisaxinvestments.netlify.app';
const hostRedirect = new URL(site.url).host === NETLIFY_HOST ? '' : `https://${NETLIFY_HOST}/* ${new URL(site.url).origin}${base}:splat 301!\n`;
// Netlify: send old page addresses (renamed in the revised blueprint) to their replacements.
// Redirects, read by both Netlify and Cloudflare. Rules for the Netlify
// address and query strings are Netlify-only syntax, so they are written
// only on Netlify (which sets NETLIFY=true); elsewhere, assets/js/forms.js
// redirects the old ?category= links in the browser.
const netlifyOnly = process.env.NETLIFY === 'true'
  ? `${hostRedirect}${base}request-a-quote/ category=cybersecurity-vapt ${base}request-a-vapt-quote/ 301!\n${base}request-a-quote/ category=foods ${base}foods/register-interest/ 301!\n`
  : '';
await writeFile(
  join(out, '_redirects'),
  `${netlifyOnly}${base}general-supplies-procurement/* ${base}products-supply/ 301\n${base}institutional-project-procurement/* ${base}institutional-contract-supply/ 301\n`,
);
// Apache/cPanel hosting: serve the custom 404 page and force HTTPS.
await writeFile(
  join(out, '.htaccess'),
  `ErrorDocument 404 ${base}404.html\n\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteCond %{HTTPS} !=on\nRewriteCond %{HTTP:X-Forwarded-Proto} !https\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n</IfModule>\n`,
);

console.log(`Built ${pages.length} pages into dist/ for ${site.url}`);
