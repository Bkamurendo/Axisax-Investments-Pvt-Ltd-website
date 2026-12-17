// Branded HTML + plain-text emails for website enquiries.
// Email clients need table layouts and inline styles, so this file is
// deliberately old-fashioned HTML.

const NAVY = '#1F2A44';
const GOLD = '#C9A227';
const GREEN = '#07864B';
const INK = '#17212F';
const MUTED = '#5B6677';
const LINE = '#E3E8EF';
const TINT = '#F4F6FA';
const FONT = "font-family:Arial,'Helvetica Neue',Helvetica,sans-serif;";

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nl2br = (s) => esc(s).replace(/\r?\n/g, '<br>');
// Show ISO dates from date inputs as e.g. "15 Dec 2026".
const prettyDate = (v) =>
  /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(v + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : v;

const CONTACT_KEYS = /^(Contact person|Your name|Email|Phone \/ WhatsApp|Phone|Organisation name|Organisation|Company name|Agreed to Privacy Notice)$/;

function pick(fields, re) {
  const f = fields.find(([k]) => re.test(k));
  return f ? f[1] : '';
}

function whatsappNumber(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('263')) return d;
  if (d.startsWith('0')) return '263' + d.slice(1);
  return d.length >= 9 ? d : '';
}

function splitItems(fields) {
  const items = new Map();
  const rest = [];
  for (const [k, v] of fields) {
    const m = k.match(/^Item (\d+): (.+)$/);
    if (!m) {
      rest.push([k, v]);
      continue;
    }
    const row = items.get(m[1]) || {};
    const label = m[2];
    if (/needed|description/i.test(label)) row.item = v;
    else if (/specification|brand/i.test(label)) row.spec = v;
    else if (/quantity/i.test(label)) row.qty = v;
    else if (/unit/i.test(label)) row.unit = v;
    items.set(m[1], row);
  }
  return { items: [...items.values()].filter((r) => r.item || r.qty), rest };
}

const flat = (s) => String(s || '').replace(/[\r\n]+/g, ' ').trim();

function subjectFor({ kind, name, fields, ref }) {
  name = flat(name);
  if (kind === 'quote') {
    const cat = flat(pick(fields, /^Product category or service$/));
    return `Quote request – ${cat ? cat + ' – ' : ''}${name} [${ref}]`;
  }
  if (kind === 'tender') {
    const tref = flat(pick(fields, /^Tender or RFQ reference$/));
    const org = flat(pick(fields, /^Organisation name$/));
    const closes = flat(prettyDate(pick(fields, /^Closing date$/)));
    return `Tender / RFQ – ${tref ? tref + ' – ' : ''}${org || name}${closes ? ' – closes ' + closes : ''} [${ref}]`;
  }
  if (kind === 'foods') {
    const buyer = flat(pick(fields, /^Type of buyer$/));
    return `Axisax Foods interest – ${buyer ? buyer + ' – ' : ''}${name} [${ref}]`;
  }
  if (kind === 'vapt') {
    const org = flat(pick(fields, /^Organisation name$/));
    return `VAPT scoping request – ${org ? org + ' – ' : ''}${name} [${ref}]`;
  }
  if (kind === 'supplier') return `Supplier enquiry – ${flat(pick(fields, /^Company name$/)) || name} [${ref}]`;
  const topic = flat(pick(fields, /^Topic$/));
  return `Contact message – ${topic ? topic + ' – ' : ''}${name} [${ref}]`;
}

function shell({ preheader, body, site }) {
  const logo = new URL('assets/img/logo-white.png', site.url).href;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(site.company.legalName)}</title></head>
<body style="margin:0;padding:0;background:${TINT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${TINT};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${LINE};">
<tr><td style="background:${NAVY};padding:22px 28px;border-bottom:4px solid ${GOLD};">
<img src="${logo}" width="208" height="48" alt="AXISAX INVESTMENTS (PRIVATE) LIMITED" style="display:block;border:0;height:48px;width:auto;color:#ffffff;${FONT}font-size:20px;font-weight:bold;">
</td></tr>
${body}
<tr><td style="background:${TINT};padding:18px 28px;border-top:1px solid ${LINE};${FONT}font-size:12px;line-height:18px;color:${MUTED};">
<strong style="color:${NAVY};">${esc(site.company.legalName)}</strong><br>
${site.company.address.map(esc).join(', ')}<br>
${esc(site.contact.phoneDisplay)} · <a href="mailto:${esc(site.contact.email)}" style="color:${MUTED};">${esc(site.contact.email)}</a> · <a href="${esc(site.url)}" style="color:${MUTED};">${esc(new URL(site.url).host)}</a>
</td></tr>
</table>
</td></tr>
</table>
</body></html>`;
}

const h = (text) => `<p style="margin:26px 0 10px;${FONT}font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${GOLD};">${esc(text)}</p>`;

function button(href, label, bg, color) {
  return `<td style="padding:0 8px 8px 0;"><a href="${esc(href)}" style="display:inline-block;background:${bg};color:${color};${FONT}font-size:15px;font-weight:bold;text-decoration:none;padding:12px 20px;border-radius:8px;">${esc(label)}</a></td>`;
}

export function notificationEmail(ctx) {
  const { title, ref, name, email, fields, attachmentNames, site } = ctx;
  const phone = pick(fields, /^Phone/);
  const org = pick(fields, /^(Organisation name|Organisation|Company name)$/);
  const { items, rest } = splitItems(fields);
  const details = rest.filter(([k]) => !CONTACT_KEYS.test(k)).map(([k, v]) => [k, prettyDate(v)]);
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Africa/Harare', dateStyle: 'medium', timeStyle: 'short' });
  const wa = whatsappNumber(phone);
  const subject = subjectFor(ctx);

  const contactRows = [
    ['Name', esc(name)],
    org ? ['Organisation', esc(org)] : null,
    ['Email', `<a href="mailto:${esc(email)}" style="color:${GREEN};">${esc(email)}</a>`],
    phone ? ['Phone', `<a href="tel:${esc(phone.replace(/\s/g, ''))}" style="color:${GREEN};">${esc(phone)}</a>`] : null,
  ].filter(Boolean);

  const rowHtml = (k, v) => `<tr>
<td valign="top" style="padding:10px 12px;border-bottom:1px solid ${LINE};${FONT}font-size:13px;color:${MUTED};width:38%;">${esc(k)}</td>
<td valign="top" style="padding:10px 12px;border-bottom:1px solid ${LINE};${FONT}font-size:14px;color:${INK};font-weight:bold;">${v}</td></tr>`;

  const itemsHtml = items.length
    ? `${h('Items requested')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-radius:8px;border-collapse:separate;">
<tr style="background:${TINT};">
<td style="padding:9px 12px;${FONT}font-size:12px;color:${MUTED};font-weight:bold;">#</td>
<td style="padding:9px 12px;${FONT}font-size:12px;color:${MUTED};font-weight:bold;">Item</td>
<td align="right" style="padding:9px 12px;${FONT}font-size:12px;color:${MUTED};font-weight:bold;">Qty</td></tr>
${items
  .map(
    (r, i) => `<tr>
<td valign="top" style="padding:10px 12px;border-top:1px solid ${LINE};${FONT}font-size:14px;color:${MUTED};">${i + 1}</td>
<td valign="top" style="padding:10px 12px;border-top:1px solid ${LINE};${FONT}font-size:14px;color:${INK};"><strong>${esc(r.item || '')}</strong>${r.spec ? `<br><span style="color:${MUTED};font-size:13px;">${nl2br(r.spec)}</span>` : ''}</td>
<td valign="top" align="right" style="padding:10px 12px;border-top:1px solid ${LINE};${FONT}font-size:14px;color:${INK};white-space:nowrap;"><strong>${esc(r.qty || '–')}</strong>${r.unit ? ` ${esc(r.unit)}` : ''}</td></tr>`,
  )
  .join('')}
</table>`
    : '';

  const detailsHtml = details.length
    ? `${h('Details')}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details.map(([k, v]) => rowHtml(k, nl2br(v))).join('')}</table>`
    : '';

  const filesHtml = attachmentNames.length
    ? `${h('Attachments')}<p style="margin:0;${FONT}font-size:14px;color:${INK};">${attachmentNames.map((n) => `📎 ${esc(n)}`).join('<br>')}</p>`
    : '';

  const body = `<tr><td style="padding:28px 28px 8px;">
<p style="margin:0 0 6px;${FONT}font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${GOLD};">Website enquiry · ${esc(ref)}</p>
<h1 style="margin:0 0 6px;${FONT}font-size:24px;line-height:30px;color:${NAVY};">${esc(title)}</h1>
<p style="margin:0 0 18px;${FONT}font-size:14px;color:${MUTED};">Received ${esc(when)} (Harare time)</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${TINT};border-radius:8px;">
<tr><td style="padding:14px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${contactRows.map(([k, v]) => `<tr><td style="padding:4px 0;${FONT}font-size:13px;color:${MUTED};width:30%;">${k}</td><td style="padding:4px 0;${FONT}font-size:15px;color:${INK};font-weight:bold;">${v}</td></tr>`).join('')}</table>
</td></tr></table>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px;"><tr>
${button(`mailto:${email}?subject=${encodeURIComponent('Re: ' + subject)}`, `Reply to ${name.split(' ')[0]}`, GREEN, '#ffffff')}
${wa ? button(`https://wa.me/${wa}`, 'WhatsApp', '#ffffff', NAVY).replace('text-decoration:none;', `text-decoration:none;border:2px solid ${NAVY};`) : ''}
</tr></table>
${itemsHtml}
${detailsHtml}
${filesHtml}
<p style="margin:26px 0 20px;${FONT}font-size:12px;color:${MUTED};">Replying to this email goes directly to the customer. Sent from the enquiry form on ${esc(new URL(site.url).host)}.</p>
</td></tr>`;

  const text = [
    `${title} (${ref})`,
    `Received ${when} (Harare time)`,
    '',
    `Name: ${name}`,
    org ? `Organisation: ${org}` : '',
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : '',
    '',
    items.length ? 'ITEMS' : '',
    ...items.map((r, i) => `${i + 1}. ${r.item || ''} – ${r.qty || '–'} ${r.unit || ''}${r.spec ? ` (${r.spec})` : ''}`),
    items.length ? '' : '',
    details.length ? 'DETAILS' : '',
    ...details.map(([k, v]) => `${k}: ${v}`),
    attachmentNames.length ? `\nAttachments: ${attachmentNames.join(', ')}` : '',
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n');

  return { subject, html: shell({ preheader: `${name}${org ? ', ' + org : ''} · ${ref}`, body, site }), text };
}

const KIND_WORDS = { quote: 'quotation request', vapt: 'VAPT scoping request', tender: 'tender or RFQ', foods: 'registration of interest', supplier: 'supplier details', contact: 'message' };

export function confirmationEmail(ctx) {
  const { kind, ref, name, site } = ctx;
  // Only a cleaned first name is echoed back, so the form cannot be used to
  // send arbitrary text to third parties.
  const first = (name.split(/\s+/)[0] || '').replace(/[^\p{L}'-]/gu, '').slice(0, 30) || 'there';
  const what = KIND_WORDS[kind] || 'enquiry';
  const subject = `We've received your ${what} – Axisax [${ref}]`;
  const vaptNote = kind === 'vapt' ? 'Please do not email passwords, credentials, IP addresses or vulnerability details. We will arrange a secure exchange once the engagement is agreed.' : '';
  const body = `<tr><td style="padding:30px 28px 24px;">
<p style="margin:0 0 6px;${FONT}font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${GOLD};">Reference ${esc(ref)}</p>
<h1 style="margin:0 0 16px;${FONT}font-size:24px;line-height:30px;color:${NAVY};">Thank you, ${esc(first)}</h1>
<p style="margin:0 0 14px;${FONT}font-size:15px;line-height:24px;color:${INK};">We've received your ${esc(what)} and will respond using the contact details you provided.</p>
<p style="margin:0 0 14px;${FONT}font-size:15px;line-height:24px;color:${INK};">Need to add something, such as a specification or a document? Just reply to this email and quote your reference <strong>${esc(ref)}</strong>.</p>${vaptNote ? `
<p style="margin:0 0 14px;${FONT}font-size:15px;line-height:24px;color:${INK};"><strong>${esc(vaptNote)}</strong></p>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${TINT};border-radius:8px;margin:18px 0 8px;">
<tr><td style="padding:14px 16px;${FONT}font-size:14px;line-height:22px;color:${INK};">
<strong style="color:${NAVY};">Contact us</strong><br>
Phone / WhatsApp: ${esc(site.contact.phoneDisplay)}<br>
Email: <a href="mailto:${esc(site.contact.email)}" style="color:${GREEN};">${esc(site.contact.email)}</a>
</td></tr></table>
<p style="margin:18px 0 0;${FONT}font-size:12px;line-height:18px;color:${MUTED};">You are receiving this because this email address was entered on the ${esc(new URL(site.url).host)} enquiry form. If that wasn't you, you can ignore this email.</p>
</td></tr>`;
  const text = `Thank you, ${first}

We've received your ${what} (reference ${ref}) and will respond using the contact details you provided.

Need to add something? Reply to this email and quote ${ref}.
${vaptNote ? '\n' + vaptNote + '\n' : ''}
${site.company.legalName}
${site.contact.phoneDisplay} · ${site.contact.email}
${site.url}`;
  return { subject, html: shell({ preheader: `Reference ${ref}`, body, site }), text };
}
