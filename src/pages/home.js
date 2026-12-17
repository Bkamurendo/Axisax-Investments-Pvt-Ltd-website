import { site } from '../data/site.js';
import { featuredCategories, publishedCategories } from '../data/categories.js';
import { icon } from '../lib/icons.js';
import { photo } from '../data/photos.js';
import { esc, categoryCards, processSteps, faqList, faqJsonLd, ctaBand, whatsappLink, checkList } from '../lib/layout.js';

export const homeFaqs = [
  [
    'Are products available from stock?',
    'Some items may be available from stock; others are ordered for you after you confirm your order. Each quotation states the availability and lead time of every item, so you know exactly what to expect.',
  ],
  [
    'How do I order or get a quotation?',
    'Use the Request a Quote form, email us or send a WhatsApp message with the product or service, specification, quantity and delivery location. You can attach a list, BOQ, specification sheet, product photo or RFQ document.',
  ],
  [
    'How long is a quotation valid?',
    'Each quotation states its validity period and currency. After that, prices and availability are confirmed again before an order is placed.',
  ],
  [
    'Do you deliver?',
    'Delivery, collection or coordination is agreed per quotation. Delivery costs and estimated timelines are stated in the quotation and depend on the item, quantity and location.',
  ],
  [
    'How does payment work?',
    'Payment terms and accepted payment methods are set out on each quotation and must be agreed before we proceed. We do not take payments through this website.',
  ],
  [
    'Is there a minimum order?',
    'It depends on the product. If a minimum order quantity or pack size applies, we will tell you when we quote.',
  ],
  [
    'Can you supply items that are not listed?',
    'Often, yes. Send us the details, a photo or a specification. When an item needs special sourcing, we find suitable supply options and confirm what we can deliver.',
  ],
];

// Service selector (revised blueprint: lead with product supply and service delivery).
const services = [
  ['wifi', 'Connectivity & ICT', 'Connectivity, networking and ICT equipment supplied to specification, with setup where agreed.', 'connectivity-ict/'],
  ['building', 'Institutional & Contract Supply', 'Bulk, recurring and multi-category supply for institutions, organisations and contracts.', 'institutional-contract-supply/'],
  ['layers', 'Special Projects', 'Agreed project requirements supplied and delivered, with delivery coordination.', 'special-projects/'],
];

// Why buyers choose Axisax: drawn from how the company works (see About).
const reasons = [
  ['layers', 'One supplier, many needs', 'Office, cleaning, medical, PPE, ICT and more on one quotation, so you deal with one company instead of many.'],
  ['file', 'Clear written quotations', 'Every quotation states price, currency, validity, availability, lead time and delivery before you commit.'],
  ['checkCircle', 'Honest about availability', 'We tell you what is in stock and what will be ordered for you, so there are no surprises.'],
  ['chat', 'Easy to reach', 'Send a list by WhatsApp, email or the online form, attach a BOQ or photo, and we take it from there.'],
];

// Who we serve.
const sectors = [
  ['building', 'Businesses & retailers'],
  ['education', 'Schools & colleges'],
  ['medical', 'Clinics, pharmacies & hospitals'],
  ['users', 'NGOs & development partners'],
  ['scale', 'Government & local authorities'],
  ['agriculture', 'Farms & agribusiness'],
  ['catering', 'Lodges, hotels & restaurants'],
  ['home', 'Households & individuals'],
];

// Named divisions of the company (shown separately from services).
const divisions = [
  ['shield', 'Axisax Technologies', 'Cybersecurity and VAPT consultancy and contracts, plus our own software and apps in development.', 'technologies/'],
  ['briefcase', 'Axisax Consultancy', 'Company, PBC, cooperative and voluntary organisation registration, ZIMRA, tax clearance, PRAZ and NSSA, annual returns and company changes.', 'business-consultancy/'],
  ['catering', 'Axisax Foods', 'Launching soon: Lake Kariba fish and seafood, processed and packaged under our own brand.', 'foods/'],
];

// Photo keys (src/data/photos.js) match the page addresses, e.g. 'foods/' → 'foods'.
const cardList = (L, items, grid) => `<ul class="card-grid ${grid}">${items
  .map(
    ([ic, t, d, href]) => `<li class="card card-link card-service card-photo">
      <div class="card-media">${photo(L, href.replace(/\/$/, ''))}<span class="card-icon">${icon(ic)}</span></div>
      <h3><a href="${L(href)}">${t}</a></h3>
      <p>${d}</p>
      <span class="card-more" aria-hidden="true">Learn more ${icon('arrow')}</span>
    </li>`,
  )
  .join('')}</ul>`;

export default {
  path: '',
  title: 'Supplies, Services & Solutions in Zimbabwe',
  description:
    'Axisax supplies business, medical, cleaning and PPE products and delivers consultancy, ICT and cybersecurity services across Zimbabwe. Request a quote today.',
  body: (L) => {
    const wa = whatsappLink('Hello Axisax, I would like a quotation for:');
    return `
<section class="hero hero-photo">
  ${photo(L, 'hero', { wide: true, sizes: '100vw', cls: 'hero-bg', eager: true, alt: '' })}
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="eyebrow eyebrow-light">Zimbabwean supplier &amp; service provider</p>
      <h1 class="hero-title"><span>Supplies.</span> <span>Services.</span> <span class="accent">Solutions.</span></h1>
      <p class="lead">From office and cleaning supplies to medical consumables, PPE, ICT and business registrations, Axisax is the one partner that sources, quotes and delivers what your organisation needs, with clear terms at every step.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="${L('product-categories/')}">Browse Products &amp; Supplies</a>
        <a class="btn btn-outline-light btn-lg" href="#services">Explore Our Services</a>
      </div>
      <p class="hero-links">
        <a href="${L('request-a-quote/')}">Request a Supply Quote ${icon('arrow')}</a>
        <a href="${L('request-a-quote/?category=special-projects')}">Discuss a Contract or Project ${icon('arrow')}</a>
      </p>
      <ul class="hero-points">
        <li>${icon('checkCircle')}Products and services from one company</li>
        <li>${icon('checkCircle')}Written quotation before you commit</li>
        <li>${icon('checkCircle')}Based in Binga, supplying across Zimbabwe</li>
      </ul>
    </div>
    <div class="hero-panel" aria-label="Ways to order">
      <h2>Order or request a quote</h2>
      <p>Tell us what you need, how many, and where. Attach a list, BOQ or photo if you have one.</p>
      <ul class="hero-contact">
        <li><a href="${L('request-a-quote/')}">${icon('clipboard')}<span><strong>Online quote form</strong><small>Products, services and attachments</small></span></a></li>
        ${wa ? `<li><a href="${wa}" rel="noopener">${icon('chat')}<span><strong>WhatsApp</strong><small>${esc(site.contact.phoneDisplay)}</small></span></a></li>` : ''}
        <li><a href="mailto:${site.contact.email}">${icon('mail')}<span><strong>Email</strong><small>${esc(site.contact.email)}</small></span></a></li>
        <li><a href="tel:${site.contact.phoneIntl}">${icon('phone')}<span><strong>Call</strong><small>${esc(site.contact.phoneDisplay)}</small></span></a></li>
      </ul>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="about-h">
  <div class="container media-split">
    <div class="media">
      ${photo(L, 'team', { sizes: '(min-width: 900px) 560px, 100vw' })}
      ${photo(L, 'delivery', { sizes: '260px', cls: 'media-inset' })}
    </div>
    <div class="prose">
      <p class="eyebrow">Who we are</p>
      <h2 id="about-h">One company. Multiple solutions.</h2>
      <p>Buying for a business, school, clinic or organisation usually means chasing several suppliers, comparing unclear prices and waiting on goods nobody can confirm. Axisax was set up to make that simpler.</p>
      <p>We bring product supply and practical business services together under one roof. Tell us what you need, and we confirm price, availability and delivery in writing, then supply or deliver exactly what was agreed.</p>
      ${checkList([
        `General, institutional and project supply across ${publishedCategories().length} product categories`,
        'Business registrations, tax and compliance through Axisax Consultancy',
        'Connectivity, ICT and cybersecurity through Axisax Technologies',
      ])}
      <p><a class="btn btn-secondary" href="${L('about/')}">More about Axisax</a></p>
    </div>
  </div>
</section>

<section class="section section-tint" id="products" aria-labelledby="cats-h">
  <div class="container">
    <div class="section-head section-head-split">
      <div>
        <p class="eyebrow">Products</p>
        <h2 id="cats-h">Products &amp; supplies</h2>
        <p>Availability, lead time and price for each item are confirmed on your quotation.</p>
      </div>
      <a class="btn btn-secondary" href="${L('product-categories/')}">All categories</a>
    </div>
    ${categoryCards(L, featuredCategories(), 'card-grid-compact')}
  </div>
</section>

<section class="section" aria-labelledby="why-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Why Axisax</p>
      <h2 id="why-h">Why organisations choose Axisax</h2>
      <p>We keep buying simple, honest and on the record.</p>
    </div>
    <ul class="feature-grid">${reasons.map(([ic, t, d]) => `<li class="feature">${icon(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="section section-tint" id="services" aria-labelledby="services-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Services</p>
      <h2 id="services-h">Our services</h2>
      <p>Services delivered by Axisax, with clear scope and deliverables.</p>
    </div>
    ${cardList(L, services, 'card-grid-3')}
    <div class="section-head subsection-head" id="divisions">
      <h2>Our divisions</h2>
      <p>Specialist divisions of ${esc(site.company.legalName)}, each focused on its own field.</p>
    </div>
    ${cardList(L, divisions, 'card-grid-3')}
  </div>
</section>

<section class="section" aria-labelledby="serve-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Who we serve</p>
      <h2 id="serve-h">Supplying organisations of every size</h2>
      <p>From a single order to recurring and contract supply, we work with buyers across Zimbabwe.</p>
    </div>
    <ul class="sector-list">${sectors.map(([ic, t]) => `<li>${icon(ic)}${t}</li>`).join('')}</ul>
  </div>
</section>

<section class="photo-band" aria-labelledby="source-h">
  ${photo(L, 'logistics', { wide: true, sizes: '100vw', alt: '' })}
  <div class="container">
    <h2 id="source-h">Can't find what you need? We'll source it.</h2>
    <p>If an item isn't in our categories, send us the name, a photo or a specification. We find suitable supply options, confirm what we can deliver, and manage it through to your door.</p>
    <div class="hero-actions"><a class="btn btn-primary btn-lg" href="${L('request-a-quote/?category=other')}">Send Your Requirement</a></div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="how-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">How it works</p>
      <h2 id="how-h">How to buy from or engage Axisax</h2>
    </div>
    ${processSteps()}
  </div>
</section>

<section class="section" aria-labelledby="faq-h">
  <div class="container narrow">
    <div class="section-head">
      <p class="eyebrow">FAQs</p>
      <h2 id="faq-h">Frequently asked questions</h2>
    </div>
    ${faqList(homeFaqs)}
  </div>
</section>

${ctaBand(L, { title: 'Ready to order or engage Axisax?', text: 'Send your product list, specification or service requirement and we will confirm price, availability and timelines in writing.', primary: ['request-a-quote/', 'Request a Supply Quote'], secondary: ['contact/', 'Contact Axisax'] })}
${faqJsonLd(homeFaqs)}`;
  },
};
