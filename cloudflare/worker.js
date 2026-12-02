// Cloudflare: the site is static and served from dist/ as assets. This small
// script only runs for the paths listed in run_worker_first (wrangler.jsonc);
// everything else goes straight to the static files.
//
// - /api/enquiry: the branded-email enquiry handler (cloudflare/enquiry.js).
//   Until RESEND_API_KEY is set it answers 503, and the forms send through
//   FormSubmit instead (see assets/js/forms.js). Other /api/* addresses: 404.
// - /google…html: Cloudflare redirects "page.html" to "page", but search-engine
//   verification files must be served at their exact address, unredirected.

import handleEnquiry from './enquiry.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env);

    if (url.pathname.startsWith('/api/')) {
      return Response.json(
        { ok: false, code: 'not_available', message: 'Not found.' },
        { status: 404, headers: { 'Cache-Control': 'no-store' } },
      );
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
