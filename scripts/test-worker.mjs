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
// Usage events: valid ones are logged (action, page, form, country only).
const logged = [];
const realLog = console.log;
console.log = (x) => logged.push(x);
const ev = (body) => call('/api/event', 'POST', 'www.axisaxinvestments.co.zw', { body: typeof body === 'string' ? body : JSON.stringify(body) });
r = await ev({ a: 'whatsapp', p: '/product-categories/cleaning-hygiene/', name: 'Eve', email: 'x@example.com' });
assert.equal(r.status, 204);
r = await ev({ a: 'form_sent', p: '/request-a-quote/', f: 'Request a Quote' });
r = await ev({ a: 'hack', p: '/' });               // unknown action: ignored
r = await ev({ a: 'call', p: 'https://evil.example/' }); // not a site path: ignored
r = await ev('not json');
assert.equal(r.status, 204);
r = await call('/api/event', 'GET', 'www.axisaxinvestments.co.zw');
assert.equal(r.status, 405);
console.log = realLog;
assert.equal(logged.length, 2);
assert.deepEqual(logged[0], { event: 'axisax_click', action: 'whatsapp', page: '/product-categories/cleaning-hygiene/', country: '' });
assert.deepEqual(logged[1], { event: 'axisax_click', action: 'form_sent', page: '/request-a-quote/', country: '', form: 'Request a Quote' });

console.log('worker logic: all assertions passed');
