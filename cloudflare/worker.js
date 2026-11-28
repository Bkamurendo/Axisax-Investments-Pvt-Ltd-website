// Cloudflare: the site is static and served from dist/ as assets. This small
// script only runs for the paths listed in run_worker_first (wrangler.jsonc);
// everything else goes straight to the static files.
//
// - /api/*: the branded-email enquiry handler only exists on Netlify
//   (netlify/functions/enquiry.mjs). Answering 404 here tells the forms to
//   send through FormSubmit instead (see assets/js/forms.js).
// - /google…html: Cloudflare redirects "page.html" to "page", but search-engine
//   verification files must be served at their exact address, unredirected.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      return Response.json(
        { ok: false, code: 'not_available', message: 'Online sending is handled by the fallback service on this host.' },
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
