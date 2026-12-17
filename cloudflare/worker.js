// Cloudflare: the site is static and served from dist/ as assets. This small
// script runs first for the paths in run_worker_first (wrangler.jsonc: every
// page, but not /assets/*); anything it doesn't handle goes to the static files.
//
// - The address without "www" redirects to the www address (one canonical
//   site for visitors and search engines).
// - /api/enquiry: the branded-email enquiry handler (server/enquiry.mjs).
//   Until RESEND_API_KEY is set under Settings → Variables and Secrets, it
//   answers "not configured" and the forms send through FormSubmit instead.
// - /google…html: Cloudflare redirects "page.html" to "page", but search-engine
//   verification files must be served at their exact address, unredirected.

import { site } from '../src/data/site.js';
import { handleEnquiry } from '../server/enquiry.mjs';

const canonical = new URL(site.url);
// "axisaxinvestments.co.zw" when the site lives at "www.axisaxinvestments.co.zw".
const bareHost = canonical.hostname.startsWith('www.') ? canonical.hostname.slice(4) : null;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (bareHost && url.hostname === bareHost) {
      url.protocol = canonical.protocol;
      url.hostname = canonical.hostname;
      url.port = '';
      // 308 keeps the method and body for anything other than a page visit.
      const status = request.method === 'GET' || request.method === 'HEAD' ? 301 : 308;
      return new Response(null, { status, headers: { Location: url.href } });
    }

    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env);

    if (url.pathname.startsWith('/api/')) {
      return Response.json({ ok: false, code: 'not_found', message: 'Not found.' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    }

    if (/^\/google[0-9a-f]+\.html$/.test(url.pathname)) {
      // Ask the assets for the canonical (extension-less) address, then serve
      // the file at the exact address that was requested.
      const asset = await env.ASSETS.fetch(new Request(new URL(url.pathname.replace(/\.html$/, ''), url.origin)));
      if (asset.ok) return new Response(asset.body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }

    return env.ASSETS.fetch(request);
  },
};
