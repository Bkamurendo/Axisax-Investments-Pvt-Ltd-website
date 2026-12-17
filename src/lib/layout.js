import { site } from '../data/site.js';
import { photos, photo } from '../data/photos.js';
import { publishedCategories, featuredCategories } from '../data/categories.js';
import { icon } from './icons.js';
import { publishedGuides } from '../pages/guides.js';

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const basePath = new URL(site.url).pathname;

// Builds a link helper for a page at `pagePath` (e.g. 'about/').
// Links are relative so the site works on any host or sub-path. The 404 page
// is served from arbitrary URLs, so it uses root-absolute links instead.
export function linker(pagePath, absolute = false) {
  const depth = pagePath.split('/').filter(Boolean).length;
  const prefix = absolute ? basePath : depth ? '../'.repeat(depth) : './';
  return (target = '') => prefix + target;
}

export function whatsappLink(text = '') {
  if (!site.contact.whatsapp) return '';
  return `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

function serviceLinks() {
  const links = [
    ['products-supply/', 'Product Supply'],
    ['business-consultancy/', 'Business Consultancy'],
    ['connectivity-ict/', 'Connectivity & ICT'],
    ['institutional-contract-supply/', 'Institutional & Contract Supply'],
    ['special-projects/', 'Special Projects'],
  ];
  if (site.features.constructionProperty) links.push(['construction-property-services/', 'Construction & Property Services']);
  return links;
}

function divisionLinks() {
  return [
    ['technologies/', 'Axisax Technologies'],
    ['technologies/cybersecurity-vapt/', 'Cybersecurity & VAPT'],
    ['foods/', 'Axisax Foods'],
    ['business-consultancy/', 'Axisax Consultancy'],
  ];
}

function nav(L, current) {
  const isCurrent = (p) => (current === p ? ' aria-current="page"' : '');
  const inSection = (prefixes) => prefixes.some((p) => current.startsWith(p));
  const sub = (id, label, active, items, footer = '') => `
      <li class="nav-item has-sub">
        <button class="nav-link sub-toggle${active ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="${id}">
          ${label}<span class="chev" aria-hidden="true"></span>
        </button>
        <div class="subnav" id="${id}">
          <ul>${items.map(([href, text]) => `<li><a href="${L(href)}"${isCurrent(href)}>${esc(text)}</a></li>`).join('')}</ul>
          ${footer}
        </div>
      </li>`;
  return `
  <nav class="main-nav" id="main-nav" aria-label="Main">
    <ul class="nav-list">
      <li class="nav-item"><a class="nav-link" href="${L('about/')}"${isCurrent('about/')}>About</a></li>
      ${sub(
        'sub-products',
        'Products',
        inSection(['product-categories', 'products-supply']),
        [['products-supply/', 'Product Supply overview'], ...featuredCategories().map((c) => [`product-categories/${c.slug}/`, c.name]), ['product-categories/', 'All product categories →']],
      )}
      ${sub('sub-services', 'Services', inSection(['connectivity', 'institutional', 'special-projects', 'construction']), serviceLinks().filter(([h]) => !['products-supply/', 'business-consultancy/'].includes(h)))}
      ${sub('sub-divisions', 'Divisions', inSection(['technologies', 'foods', 'business-consultancy']), divisionLinks())}
      <li class="nav-item"><a class="nav-link" href="${L('suppliers-partnerships/')}"${isCurrent('suppliers-partnerships/')}>Suppliers</a></li>
      <li class="nav-item"><a class="nav-link" href="${L('contact/')}"${isCurrent('contact/')}>Contact</a></li>
      <li class="nav-item nav-cta"><a class="btn btn-primary" href="${L('request-a-quote/')}">Request a Quote</a></li>
    </ul>
  </nav>`;
}

function header(L, current) {
  return `
<a class="skip-link" href="#main">Skip to main content</a>
<div class="topbar" role="region" aria-label="Contact details">
  <div class="container topbar-inner">
    <span class="topbar-tag">${esc(site.company.supportingLine)}</span>
    <span class="topbar-contact">
      <a href="tel:${site.contact.phoneIntl}">${icon('phone')}<span>${esc(site.contact.phoneDisplay)}</span></a>
      <a href="mailto:${site.contact.email}">${icon('mail')}<span>${esc(site.contact.email)}</span></a>
    </span>
  </div>
</div>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${L()}" aria-label="${esc(site.company.legalName)} – home">
      <img class="brand-logo" src="${L('assets/img/logo.png')}" width="242" height="56" alt="${esc(site.company.legalName)}">
    </a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">
      <span class="when-closed">${icon('menu')}</span><span class="when-open">${icon('close')}</span><span class="menu-label">Menu</span>
    </button>
    ${nav(L, current)}
  </div>
</header>`;
}

function footer(L) {
  const c = site.company;
  const k = site.contact;
  const wa = whatsappLink();
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-about">
      <img class="footer-logo" src="${L('assets/img/logo-white.png')}" width="208" height="48" alt="${esc(c.legalName)}" loading="lazy">
      <p class="muted-light">A Zimbabwean supplier and service provider.</p>
      <p class="muted-light">Company number: ${esc(c.number)}</p>
      <ul class="footer-links footer-company">
        <li><a href="${L('about/')}">About Axisax</a></li>
        <li><a href="${L('suppliers-partnerships/')}">Suppliers &amp; Partnerships</a></li>
        ${publishedGuides().length ? `<li><a href="${L('guides/')}">Guides</a></li>` : ''}
      </ul>
    </div>
    <div>
      <h2 class="footer-heading">Products</h2>
      <ul class="footer-links">
        <li><a href="${L('products-supply/')}">Product Supply</a></li>
        <li><a href="${L('product-categories/')}">All Product Categories</a></li>
        ${featuredCategories().map((c) => `<li><a href="${L(`product-categories/${c.slug}/`)}">${esc(c.name)}</a></li>`).join('')}
      </ul>
    </div>
    <div>
      <h2 class="footer-heading">Services</h2>
      <ul class="footer-links">${serviceLinks()
        .filter(([h]) => !['products-supply/', 'business-consultancy/'].includes(h))
        .map(([h, t]) => `<li><a href="${L(h)}">${esc(t)}</a></li>`)
        .join('')}
      </ul>
    </div>
    <div>
      <h2 class="footer-heading">Divisions</h2>
      <ul class="footer-links">${divisionLinks().map(([h, t]) => `<li><a href="${L(h)}">${esc(t)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="footer-heading">Contact</h2>
      <ul class="footer-contact">
        <li>${icon('phone')}<a href="tel:${k.phoneIntl}">${esc(k.phoneDisplay)}</a></li>
        ${wa ? `<li>${icon('chat')}<a href="${wa}" rel="noopener">WhatsApp</a></li>` : ''}
        <li>${icon('mail')}<a href="mailto:${k.email}">${esc(k.email)}</a></li>
        <li>${icon('pin')}${site.seo.googleProfileUrl ? `<a href="${esc(site.seo.googleProfileUrl)}" rel="noopener">${c.address.map(esc).join(', ')}</a>` : `<span>${c.address.map(esc).join(', ')}</span>`}</li>
        ${k.hours ? `<li>${icon('clock')}<span>${esc(k.hours)}</span></li>` : ''}
        ${site.seo.googleReviewUrl ? `<li>${icon('checkCircle')}<a href="${esc(site.seo.googleReviewUrl)}" rel="noopener">Review us on Google</a></li>` : ''}
      </ul>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>&copy; <span data-year>${new Date().getFullYear()}</span> ${esc(c.legalName)}. All rights reserved.</p>
    <ul class="footer-legal">
      <li><a href="${L('privacy-notice/')}">Privacy Notice</a></li>
      <li><a href="${L('terms-and-conditions/')}">Terms &amp; Conditions</a></li>
      <li><a href="${L('contact/')}">Contact Axisax</a></li>
    </ul>
  </div>
</footer>`;
}

// Phones only: a fixed bar with the three things mobile visitors want most.
function quickBar(L, path) {
  const wa = whatsappLink('Hello Axisax, I would like to enquire about:');
  const onQuote = path === 'request-a-quote/';
  return `
<nav class="quick-bar" aria-label="Quick contact">
  <a href="tel:${site.contact.phoneIntl}">${icon('phone')}<span>Call</span></a>
  ${wa ? `<a href="${wa}" rel="noopener">${icon('chat')}<span>WhatsApp</span></a>` : ''}
  ${onQuote ? `<a href="mailto:${site.contact.email}">${icon('mail')}<span>Email</span></a>` : `<a class="quick-primary" href="${L('request-a-quote/')}">${icon('clipboard')}<span>Get a Quote</span></a>`}
</nav>`;
}

const ORG_ID = () => new URL('#organization', site.url).href;
const ldScript = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
const decodeEntities = (t) => t.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Home page: the business (for local and map results) and the website.
function homeJsonLd() {
  const c = site.company;
  const k = site.contact;
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': ORG_ID(),
    name: c.legalName,
    legalName: c.legalName,
    alternateName: ['Axisax', 'Axisax Investments'],
    url: site.url,
    logo: new URL('assets/img/apple-touch-icon.png', site.url).href,
    image: new URL('assets/img/og-image.png', site.url).href,
    description: c.description,
    slogan: c.tagline,
    email: k.email,
    telephone: k.phoneIntl,
    foundingDate: '2025-07-09',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${c.address[0]}, ${c.address[1]}`,
      addressLocality: c.address[2],
      ...(site.seo.region ? { addressRegion: site.seo.region } : {}),
      addressCountry: 'ZW',
    },
    areaServed: { '@type': 'Country', name: 'Zimbabwe' },
    ...(site.seo.profiles.length || site.seo.googleProfileUrl ? { sameAs: [...site.seo.profiles, site.seo.googleProfileUrl].filter(Boolean) } : {}),
    ...(site.seo.googleProfileUrl ? { hasMap: site.seo.googleProfileUrl } : {}),
  };
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: c.legalName,
    alternateName: 'Axisax',
    url: site.url,
    inLanguage: 'en-ZW',
    publisher: { '@id': ORG_ID() },
  };
  return ldScript(business) + '\n' + ldScript(website);
}

// Every page with visible breadcrumbs gets the matching BreadcrumbList.
function breadcrumbJsonLd(html, canonical) {
  const nav = html.match(/<nav class="breadcrumbs"[\s\S]*?<\/nav>/);
  if (!nav) return '';
  const items = [...nav[0].matchAll(/<li>(?:<a href="([^"]+)">([^<]*)<\/a>|<span aria-current="page">([^<]*)<\/span>)<\/li>/g)].map((m, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: decodeEntities(m[2] ?? m[3]),
    item: m[1] ? new URL(m[1], canonical).href : canonical,
  }));
  if (items.length < 2) return '';
  return ldScript({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items });
}

// Service pages: what the service is, who provides it and where.
function serviceJsonLd(service, description, canonical) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.type || service.name,
    description,
    url: canonical,
    provider: { '@type': 'LocalBusiness', '@id': ORG_ID(), name: site.company.legalName, url: site.url },
    areaServed: { '@type': 'Country', name: 'Zimbabwe' },
  };
  if (service.offers && service.offers.length) {
    data.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: service.name,
      itemListElement: service.offers.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    };
  }
  return ldScript(data);
}

export function renderPage({ path, title, description, body, scripts = [], is404 = false, noindex = false, service = null }) {
  const L = linker(path, is404);
  const fullTitle = path === '' ? `Axisax Investments | ${title}` : `${title} | ${site.company.shortName}`;
  const canonical = new URL(path, site.url).href;
  const html = body(L);
  const indexable = !is404 && !noindex;
  const v = site.seo;
  return `<!doctype html>
<html lang="en-ZW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${is404 || noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
${indexable && v.googleVerification ? `<meta name="google-site-verification" content="${esc(v.googleVerification)}">\n` : ''}${indexable && v.bingVerification ? `<meta name="msvalidate.01" content="${esc(v.bingVerification)}">\n` : ''}<meta name="theme-color" content="#1F2A44">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_ZW">
<meta property="og:site_name" content="${esc(site.company.legalName)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
${is404 ? '' : `<meta property="og:url" content="${canonical}">`}
<meta property="og:image" content="${new URL('assets/img/og-image.png', site.url).href}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.company.legalName)} logo">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${L('assets/img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="icon" href="${L('assets/img/favicon-48.png')}" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${L('assets/img/apple-touch-icon.png')}">
<link rel="preload" href="${L('assets/fonts/inter-latin-wght.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${L('assets/css/styles.css')}">
${path === '' ? homeJsonLd() : ''}
${indexable ? breadcrumbJsonLd(html, canonical) : ''}
${indexable && service ? serviceJsonLd(service, description, canonical) : ''}
</head>
<body data-events="${basePath}api/event">
${header(L, path)}
<main id="main" tabindex="-1">
${html}
</main>
${footer(L)}
${quickBar(L, path)}
<script src="${L('assets/js/main.js')}" defer></script>
${scripts.map((s) => `<script src="${L(s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

// ---------- Shared content blocks ----------

// `image`: a key from src/data/photos.js, shown beside the text on wide screens.
export function pageHero({ eyebrow, title, lead, crumbs = [], actions = '', image = '' }, L) {
  const trail = crumbs.length
    ? `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>
        <li><a href="${L()}">Home</a></li>
        ${crumbs.map(([href, text], i) => (i === crumbs.length - 1 ? `<li><span aria-current="page">${esc(text)}</span></li>` : `<li><a href="${L(href)}">${esc(text)}</a></li>`)).join('')}
      </ol></nav>`
    : '';
  const text = `
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${actions ? `<div class="hero-actions">${actions}</div>` : ''}`;
  const media = image ? photo(L, image, { sizes: '(min-width: 900px) 460px, 100vw', cls: 'page-hero-img', eager: true }) : '';
  return `
<section class="page-hero${media ? ' page-hero-media' : ''}">
  <div class="container">
    ${trail}
    ${media ? `<div class="page-hero-split"><div>${text}</div>${media}</div>` : text}
  </div>
</section>`;
}

export function ctaBand(L, { title = 'Ready to order or engage Axisax?', text = 'Send us your product list, specification or service requirement. We will confirm availability, price and timelines in a written quotation.', primary = ['request-a-quote/', 'Request a Quote'], secondary = ['contact/', 'Contact Axisax'] } = {}) {
  return `
<section class="cta-band">
  <div class="container cta-inner">
    <div>
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-primary btn-lg" href="${L(primary[0])}">${esc(primary[1])}</a>
      ${secondary ? `<a class="btn btn-outline-light btn-lg" href="${L(secondary[0])}">${esc(secondary[1])}</a>` : ''}
    </div>
  </div>
</section>`;
}

export function checkList(items) {
  return `<ul class="check-list">${items.map((i) => `<li>${icon('check')}<span>${i}</span></li>`).join('')}</ul>`;
}

export function processSteps() {
  const steps = [
    ['search', 'Browse products or services', 'Explore our product categories and services, or tell us what you are looking for.'],
    ['clipboard', 'Select or describe your need', 'Send your product list, specification, BOQ or service requirement by form, email or WhatsApp.'],
    ['file', 'Receive a quotation or proposal', 'We confirm price, availability and lead time, or send a service proposal with scope and deliverables.'],
    ['checkCircle', 'Confirm your order', 'You approve the quotation or engagement terms before we proceed.'],
    ['boxes', 'We supply or deliver', 'Axisax supplies the goods or delivers the agreed service, as set out in your quotation.'],
  ];
  return `<ol class="steps">${steps
    .map(([ic, t, d], i) => `<li class="step"><span class="step-num" aria-hidden="true">${i + 1}</span>${icon(ic, 'icon step-icon')}<h3>${t}</h3><p>${d}</p></li>`)
    .join('')}</ol>
  <p class="steps-note">Need something we don't usually carry? When an item needs special sourcing, we find suitable supply options and manage it through to delivery.</p>`;
}

export function categoryCards(L, cats, extraClass = '') {
  return `<ul class="card-grid card-grid-3${extraClass ? ' ' + extraClass : ''}">${cats
    .map(
      (c) => `<li class="card card-link${photos[c.slug] ? ' card-photo' : ''}">
        ${photos[c.slug] ? `<div class="card-media">${photo(L, c.slug)}<span class="card-icon">${icon(c.icon)}</span></div>` : `<span class="card-icon">${icon(c.icon)}</span>`}
        <h3><a href="${L(`product-categories/${c.slug}/`)}">${esc(c.name)}</a></h3>
        <p>${esc(c.short)}</p>
        <span class="card-more" aria-hidden="true">View category ${icon('arrow')}</span>
      </li>`,
    )
    .join('')}</ul>`;
}

export function faqList(faqs) {
  return `<div class="faq">${faqs
    .map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><div class="faq-body"><p>${a}</p></div></details>`)
    .join('')}</div>`;
}

export function faqJsonLd(faqs) {
  const strip = (s) => s.replace(/<[^>]+>/g, '');
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
  })}</script>`;
}
