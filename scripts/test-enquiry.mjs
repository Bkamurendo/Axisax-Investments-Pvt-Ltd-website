// Tests for the enquiry handler (server/enquiry.mjs) with Resend mocked out.
// Run: npm test    (set PREVIEW_DIR=some/folder to also save the rendered emails)

import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { handleEnquiry } from '../server/enquiry.mjs';
import netlifyHandler from '../netlify/functions/enquiry.mjs';

const settings = {};

const sent = [];
globalThis.fetch = async (url, opts) => {
  assert.equal(url, 'https://api.resend.com/emails');
  sent.push(JSON.parse(opts.body));
  return new Response(JSON.stringify({ id: 'test' }), { status: 200 });
};

const ORIGIN = 'https://www.axisaxinvestments.co.zw';

function quoteForm(overrides = {}) {
  const fd = new FormData();
  const v = {
    _form: 'Request a Quote',
    _honey: '',
    _reply_name: 'Bright Kamurendo',
    _reply_email: 'buyer@example.com',
    _consent: 'yes',
    _payload: JSON.stringify([
      ['Customer type', 'Business / company'],
      ['Organisation name', 'Binga District Hospital'],
      ['Contact person', 'Bright Kamurendo'],
      ['Email', 'buyer@example.com'],
      ['Phone / WhatsApp', '0785 170 918'],
      ['What would you like to do?', 'Order products'],
      ['Product category or service', 'Medical & Healthcare Supplies'],
      ['Item 1: Item or service needed', 'Suture materials'],
      ['Item 1: Brand, size, specification, standard or model', 'Absorbable, 2-0, 75 cm'],
      ['Item 1: Quantity', '5'],
      ['Item 1: Unit of measure', 'Box'],
      ['Item 2: Item or service needed', 'Examination gloves'],
      ['Item 2: Quantity', '10'],
      ['Item 2: Unit of measure', 'Carton'],
      ['Delivery town or city', 'Binga'],
      ['Required-by date', '2026-12-15'],
      ['Delivery address', 'Binga District Hospital\nMain stores'],
      ['Delivery, collection or installation', 'Delivery'],
      ['Include company documents', 'Yes'],
      ['Agreed to Privacy Notice', 'Yes'],
    ]),
    ...overrides,
  };
  for (const [k, val] of Object.entries(v)) if (val !== undefined) fd.append(k, val);
  return fd;
}

const post = (fd, origin = ORIGIN) =>
  handleEnquiry(new Request('https://www.axisaxinvestments.co.zw/api/enquiry', { method: 'POST', body: fd, headers: origin ? { origin } : {} }), settings);

let passed = 0;
async function test(name, fn) {
  sent.length = 0;
  await fn();
  passed++;
  console.log('✓', name);
}

await test('reports not_configured (503) without an API key', async () => {
  const res = await post(quoteForm());
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'not_configured');
  assert.equal(sent.length, 0);
});

settings.RESEND_API_KEY = 're_test';

await test('the Netlify function reads its settings from the environment', async () => {
  delete process.env.RESEND_API_KEY;
  const req = () => new Request('https://www.axisaxinvestments.co.zw/api/enquiry', { method: 'POST', body: quoteForm(), headers: { origin: ORIGIN } });
  assert.equal((await netlifyHandler(req())).status, 503);
  process.env.RESEND_API_KEY = 're_test';
  assert.equal((await netlifyHandler(req())).status, 200);
  delete process.env.RESEND_API_KEY;
});

await test('sends notification (with attachment) and confirmation', async () => {
  const fd = quoteForm();
  fd.append('attachments', new File(['%PDF-1.4 test'], 'BOQ.pdf', { type: 'application/pdf' }));
  const res = await post(fd);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.match(body.reference, /^AXS-\d{6}-[A-Z0-9]{4}$/);
  assert.equal(sent.length, 2);
  const [note, conf] = sent;
  assert.deepEqual(note.to, ['bkamurendo.work1@gmail.com']);
  assert.equal(note.reply_to, 'buyer@example.com');
  assert.match(note.subject, /^Quote request – Medical & Healthcare Supplies – Bright Kamurendo \[AXS-/);
  assert.equal(note.attachments.length, 1);
  assert.equal(note.attachments[0].filename, 'BOQ.pdf');
  assert.match(note.html, /Suture materials/);
  assert.match(note.html, /Examination gloves/);
  assert.match(note.html, /wa\.me\/263785170918/);
  assert.deepEqual(conf.to, ['buyer@example.com']);
  assert.match(conf.subject, /We've received your quotation request/);
  assert.doesNotMatch(conf.html, /Suture/); // confirmation never echoes enquiry content
  if (process.env.PREVIEW_DIR) {
    await mkdir(process.env.PREVIEW_DIR, { recursive: true });
    await writeFile(join(process.env.PREVIEW_DIR, 'notification.html'), note.html);
    await writeFile(join(process.env.PREVIEW_DIR, 'confirmation.html'), conf.html);
    await writeFile(join(process.env.PREVIEW_DIR, 'notification.txt'), note.subject + '\n\n' + note.text);
  }
});

await test('escapes HTML in submitted values', async () => {
  const res = await post(quoteForm({ _reply_name: '<b>Eve</b>', _payload: JSON.stringify([['Notes', '<script>alert(1)</script>']]) }));
  assert.equal(res.status, 200);
  assert.doesNotMatch(sent[0].html, /<script>|<b>Eve/);
  assert.doesNotMatch(sent[1].html, /<b>Eve/);
});

await test('silently accepts honeypot submissions without sending', async () => {
  const res = await post(quoteForm({ _honey: 'spam' }));
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

await test('rejects an invalid email address', async () => {
  const res = await post(quoteForm({ _reply_email: 'not-an-email' }));
  assert.equal(res.status, 400);
  assert.equal(sent.length, 0);
});

await test('rejects missing consent', async () => {
  const res = await post(quoteForm({ _consent: '' }));
  assert.equal(res.status, 400);
});

await test('rejects disallowed file types and oversize attachments', async () => {
  const fd = quoteForm();
  fd.append('attachments', new File(['MZ'], 'virus.exe'));
  assert.equal((await post(fd)).status, 400);
  const big = quoteForm();
  big.append('attachments', new File([new Uint8Array(4 * 1024 * 1024 + 1)], 'big.pdf'));
  assert.equal((await post(big)).status, 400);
  assert.equal(sent.length, 0);
});

await test('honours MAIL_TO and SEND_CONFIRMATION settings', async () => {
  settings.MAIL_TO = 'sales@example.com';
  settings.SEND_CONFIRMATION = 'false';
  assert.equal((await post(quoteForm())).status, 200);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].to, ['sales@example.com']);
  delete settings.MAIL_TO;
  delete settings.SEND_CONFIRMATION;
});

await test('encodes larger attachments correctly', async () => {
  const bytes = new Uint8Array(200 * 1024).map((_, i) => (i * 31) % 256);
  const fd = quoteForm();
  fd.append('attachments', new File([bytes], 'scan.png'));
  assert.equal((await post(fd)).status, 200);
  assert.equal(sent[0].attachments[0].content, Buffer.from(bytes).toString('base64'));
});

await test('rejects submissions from other websites or with no origin', async () => {
  assert.equal((await post(quoteForm(), 'https://evil.example')).status, 403);
  assert.equal((await post(quoteForm(), null)).status, 403);
  assert.equal(sent.length, 0);
});

await test('strips line breaks from names used in subjects', async () => {
  const res = await post(quoteForm({ _reply_name: 'Eve\r\nBcc: x@example.com' }));
  assert.equal(res.status, 200);
  assert.doesNotMatch(sent[0].subject, /[\r\n]/);
});

await test('reports a delivery failure when Resend rejects the email', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async () => new Response('{"message":"domain not verified"}', { status: 403 });
  const res = await post(quoteForm());
  globalThis.fetch = real;
  assert.equal(res.status, 502);
  assert.equal((await res.json()).code, 'send_failed');
});

await test('supplier and contact forms get their own subjects', async () => {
  await post(quoteForm({ _form: 'Supplier enquiry', _payload: JSON.stringify([['Company name', 'ACME Wholesale'], ['Your status', 'Wholesaler']]) }));
  assert.match(sent[0].subject, /^Supplier enquiry – ACME Wholesale \[AXS-/);
  sent.length = 0;
  await post(quoteForm({ _form: 'Contact', _payload: JSON.stringify([['Topic', 'General question'], ['Message', 'Hello']]) }));
  assert.match(sent[0].subject, /^Contact message – General question – Bright Kamurendo \[AXS-/);
});

await test('VAPT scoping requests get their own subject and a safety note', async () => {
  const res = await post(quoteForm({ _form: 'VAPT scoping request', _payload: JSON.stringify([['Organisation name', 'Example Bank'], ['Type of assessment', 'Penetration test (includes vulnerability assessment)'], ['Areas in scope', 'APIs | Internal network'], ['NDA requested', 'Yes']]) }));
  assert.equal(res.status, 200);
  assert.match(sent[0].subject, /^VAPT scoping request – Example Bank – Bright Kamurendo \[AXS-/);
  assert.match(sent[0].html, /APIs \| Internal network/);
  assert.match(sent[1].subject, /We've received your VAPT scoping request/);
  assert.match(sent[1].text, /do not email passwords/);
  assert.doesNotMatch(sent[1].html, /Example Bank/);
});

await test('tender and Foods forms get their own subjects', async () => {
  await post(quoteForm({ _form: 'Tender or RFQ', _payload: JSON.stringify([['Organisation name', 'Binga RDC'], ['Tender or RFQ reference', 'BRDC/01/2026'], ['Closing date', '2026-12-15']]) }));
  assert.match(sent[0].subject, /^Tender \/ RFQ – BRDC\/01\/2026 – Binga RDC – closes 15 Dec 2026 \[AXS-/);
  assert.match(sent[1].subject, /We've received your tender or RFQ/);
  sent.length = 0;
  await post(quoteForm({ _form: 'Foods interest', _payload: JSON.stringify([['Type of buyer', 'Hotel or lodge'], ['Products', 'Smoked fish | Kapenta / matemba']]) }));
  assert.match(sent[0].subject, /^Axisax Foods interest – Hotel or lodge – Bright Kamurendo \[AXS-/);
  assert.match(sent[1].subject, /We've received your registration of interest/);
});

console.log(`\n${passed} tests passed.`);
