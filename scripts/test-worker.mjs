// Tests for cloudflare/worker.js with Cloudflare's asset store mocked.
// Run: npm test
import assert from 'node:assert/strict';
import worker from '../cloudflare/worker.js';

// Mimics Cloudflare assets: "x.html" redirects to "x"; "x" serves the file.
const files = { '/google6fc083dcbe7ce6f5': 'google-site-verification: google6fc083dcbe7ce6f5.html', '/about/': '<h1>About</h1>' };
const env = {
  ASSETS: {
    fetch: async (req) => {
      const p = new URL(req.url).pathname;
      if (p.endsWith('.html')) return new Response(null, { status: 307, headers: { Location: p.slice(0, -5) } });
      if (req.method === 'POST') return new Response(null, { status: 405 });
      return p in files ? new Response(files[p]) : new Response('404', { status: 404 });
    },
  },
};
const call = (path, method = 'GET') => worker.fetch(new Request('https://example.workers.dev' + path, { method }), env);

let r = await call('/google6fc083dcbe7ce6f5.html');
assert.equal(r.status, 200);
assert.equal(await r.text(), 'google-site-verification: google6fc083dcbe7ce6f5.html');
assert.match(r.headers.get('content-type'), /text\/html/);

// Enquiries reach the handler; without RESEND_API_KEY it answers 503 so the
// forms fall back to FormSubmit.
r = await call('/api/enquiry', 'POST');
assert.equal(r.status, 503);
assert.equal((await r.json()).code, 'not_configured');

r = await call('/api/other', 'POST');
assert.equal(r.status, 404);
assert.equal((await r.json()).ok, false);

r = await call('/about/');
assert.equal(r.status, 200);

r = await call('/google0000.html'); // unknown verification file falls through
assert.equal(r.status, 307);
console.log('worker logic: all assertions passed');
