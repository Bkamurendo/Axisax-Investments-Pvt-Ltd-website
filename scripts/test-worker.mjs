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
const call = (path, method = 'GET', host = 'example.workers.dev', init = {}) => worker.fetch(new Request(`https://${host}${path}`, { method, ...init }), env);

// The address without www redirects to the www address, keeping path and query.
let r0 = await call('/about/?x=1', 'GET', 'axisaxinvestments.co.zw');
assert.equal(r0.status, 301);
assert.equal(r0.headers.get('location'), 'https://www.axisaxinvestments.co.zw/about/?x=1');
r0 = await call('/api/enquiry', 'POST', 'axisaxinvestments.co.zw', { body: 'x' });
assert.equal(r0.status, 308);
r0 = await call('/about/', 'GET', 'www.axisaxinvestments.co.zw');
assert.equal(r0.status, 200);

let r = await call('/google6fc083dcbe7ce6f5.html');
assert.equal(r.status, 200);
assert.equal(await r.text(), 'google-site-verification: google6fc083dcbe7ce6f5.html');
assert.match(r.headers.get('content-type'), /text\/html/);

// Enquiry handler: without RESEND_API_KEY it reports not_configured (503), so
// the forms fall back to FormSubmit.
r = await call('/api/enquiry', 'POST', 'www.axisaxinvestments.co.zw', { body: new FormData(), headers: { origin: 'https://www.axisaxinvestments.co.zw' } });
assert.equal(r.status, 503);
assert.equal((await r.json()).code, 'not_configured');

r = await call('/api/other', 'POST');
assert.equal(r.status, 404);

r = await call('/about/');
assert.equal(r.status, 200);

r = await call('/google0000.html'); // unknown verification file falls through
assert.equal(r.status, 307);
console.log('worker logic: all assertions passed');
