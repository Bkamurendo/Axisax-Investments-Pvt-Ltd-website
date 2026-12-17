// Enquiry handler: receives website form submissions (with attachments) and
// sends branded emails through Resend (https://resend.com):
//   1. a notification to Axisax with the full enquiry and any attachments;
//   2. a short confirmation to the customer with a reference number.
//
// Shared by both hosts, served at /api/enquiry:
//   Netlify:    netlify/functions/enquiry.mjs
//   Cloudflare: cloudflare/worker.js
//
// Settings (Netlify: Environment variables; Cloudflare: Variables and Secrets):
//   RESEND_API_KEY  (required)  API key from Resend.
//   MAIL_TO         (optional)  Where enquiries go. Default: the site contact email.
//   MAIL_FROM       (optional)  Sender. Default: Axisax Website <enquiries@axisaxinvestments.co.zw>.
//                               The domain must be verified in Resend.
//   SEND_CONFIRMATION (optional) Set to "false" to stop customer confirmation emails.
//
// Until RESEND_API_KEY is set, this returns 503 "not_configured" and the
// website falls back to FormSubmit, so the forms keep working.

import { site } from '../src/data/site.js';
import { notificationEmail, confirmationEmail } from './email-templates.mjs';

// Netlify caps function requests at about 6 MB, so keep a safe margin.
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 10;
const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'jpg', 'jpeg', 'png'];
const FORM_TYPES = {
  'Request a Quote': { kind: 'quote', title: 'New quotation request' },
  'VAPT scoping request': { kind: 'vapt', title: 'New VAPT scoping request' },
  'Tender or RFQ': { kind: 'tender', title: 'New tender or RFQ' },
  'Foods interest': { kind: 'foods', title: 'New Axisax Foods registration of interest' },
  'Supplier enquiry': { kind: 'supplier', title: 'New supplier enquiry' },
  Contact: { kind: 'contact', title: 'New contact message' },
};
const ALLOWED_ORIGINS = [
  'https://www.axisaxinvestments.co.zw',
  'https://axisaxinvestments.co.zw',
  'https://axisaxinvestments.netlify.app',
  'https://axisax-investments-pvt-ltd-website.bkamurendo-work1.workers.dev',
];

// Base64 that runs on both Netlify (Node) and Cloudflare Workers.
function toBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function originAllowed(req) {
  // Browsers always send Origin on fetch POSTs, so a missing one means a script.
  const origin = req.headers.get('origin');
  if (!origin) return false;
  return ALLOWED_ORIGINS.includes(origin) || /^https:\/\/[a-z0-9-]+--axisaxinvestments\.netlify\.app$/.test(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin);
}

function reference() {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AXS-${ymd}-${rand}`;
}

const validEmail = (e) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.length <= 200;
const oneLine = (s, max) => clean(s, max).replace(/[\r\n]+/g, ' ');
const clean = (s, max = 2000) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);

async function sendEmail(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Resend ${res.status}: ${text.slice(0, 300)}`);
  }
  return res.json().catch(() => ({}));
}

// settings: { RESEND_API_KEY, MAIL_TO, MAIL_FROM, SEND_CONFIRMATION }.
export async function handleEnquiry(req, settings = {}) {
  if (req.method !== 'POST') return reply(405, { ok: false, code: 'method_not_allowed', message: 'Use POST.' });

  const apiKey = settings.RESEND_API_KEY;
  if (!apiKey) return reply(503, { ok: false, code: 'not_configured', message: 'Email sending is not configured yet.' });
  if (!originAllowed(req)) return reply(403, { ok: false, code: 'forbidden', message: 'This form can only be sent from the Axisax website.' });

  let data;
  try {
    data = await req.formData();
  } catch {
    return reply(400, { ok: false, code: 'bad_request', message: 'The form data could not be read.' });
  }

  // Honeypot: bots fill the hidden field. Pretend success so they move on.
  if (clean(data.get('_honey'))) return reply(200, { ok: true });

  const formType = FORM_TYPES[clean(data.get('_form'), 50)];
  if (!formType) return reply(400, { ok: false, code: 'bad_request', message: 'Unknown form.' });

  let fields;
  try {
    fields = JSON.parse(String(data.get('_payload') || '[]'));
  } catch {
    return reply(400, { ok: false, code: 'bad_request', message: 'The form data could not be read.' });
  }
  if (!Array.isArray(fields) || fields.length > 200) return reply(400, { ok: false, code: 'bad_request', message: 'The form data could not be read.' });
  fields = fields
    .filter((f) => Array.isArray(f) && f.length === 2)
    .map(([k, v]) => [oneLine(k, 120), clean(v)])
    .filter(([k, v]) => k && v);

  const name = oneLine(data.get('_reply_name'), 120);
  const email = oneLine(data.get('_reply_email'), 200);
  if (!name || !validEmail(email)) return reply(400, { ok: false, code: 'invalid', message: 'Please provide your name and a valid email address.' });
  if (clean(data.get('_consent')) !== 'yes') return reply(400, { ok: false, code: 'invalid', message: 'Please confirm you agree to the Privacy Notice.' });

  // Attachments
  const files = data.getAll('attachments').filter((f) => f && typeof f === 'object' && f.size > 0);
  if (files.length > MAX_FILES) return reply(400, { ok: false, code: 'invalid', message: `Please attach no more than ${MAX_FILES} files.` });
  let total = 0;
  const attachments = [];
  for (const f of files) {
    const ext = String(f.name || '').split('.').pop().toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) return reply(400, { ok: false, code: 'invalid', message: `${f.name} is not an accepted file type.` });
    total += f.size;
    if (total > MAX_TOTAL_BYTES) return reply(400, { ok: false, code: 'invalid', message: 'Attachments must be 4 MB or less in total.' });
    attachments.push({ filename: clean(f.name, 150), content: toBase64(new Uint8Array(await f.arrayBuffer())) });
  }

  const ref = reference();
  const mailTo = settings.MAIL_TO || site.contact.email;
  const mailFrom = settings.MAIL_FROM || 'Axisax Website <enquiries@axisaxinvestments.co.zw>';
  const ctx = { kind: formType.kind, title: formType.title, ref, name, email, fields, attachmentNames: attachments.map((a) => a.filename), site };

  const note = notificationEmail(ctx);
  try {
    await sendEmail(apiKey, {
      from: mailFrom,
      to: [mailTo],
      reply_to: email,
      subject: note.subject,
      html: note.html,
      text: note.text,
      attachments: attachments.length ? attachments : undefined,
    });
  } catch (err) {
    console.error('Notification email failed', err);
    return reply(502, { ok: false, code: 'send_failed', message: 'The enquiry could not be delivered. Please try again or contact us directly.' });
  }

  // The enquiry is delivered; a failed confirmation must not turn this into an error.
  if (settings.SEND_CONFIRMATION !== 'false') {
    const conf = confirmationEmail(ctx);
    try {
      await sendEmail(apiKey, { from: mailFrom, to: [email], reply_to: mailTo, subject: conf.subject, html: conf.html, text: conf.text });
    } catch (err) {
      console.error('Confirmation email failed', err);
    }
  }

  return reply(200, { ok: true, reference: ref });
}
