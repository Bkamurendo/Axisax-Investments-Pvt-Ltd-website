import { site } from '../data/site.js';
import { featuredCategories } from '../data/categories.js';
import { icon } from '../lib/icons.js';
import { esc, categoryCards, processSteps, faqList, faqJsonLd, ctaBand, whatsappLink } from '../lib/layout.js';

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

// Named divisions of the company (shown separately from services).
const divisions = [
  ['shield', 'Axisax Technologies', 'Cybersecurity and VAPT consultancy and contracts, plus our own software and apps in development.', 'technologies/'],
  ['briefcase', 'Axisax Consultancy', 'Company registration, compliance documentation and business paperwork with clear scope and deliverables.', 'business-consultancy/'],
  ['catering', 'Axisax Foods', 'Launching soon: Lake Kariba fish and seafood, processed and packaged under our own brand.', 'foods/'],
];

const cardList = (L, items, grid) => `<ul class="card-grid ${grid}">${items
  .map(
    ([ic, t, d, href]) => `<li class="card card-link card-service">
      <span class="card-icon">${icon(ic)}</span>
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
<section class="hero">
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="eyebrow eyebrow-light">Zimbabwean supplier &amp; service provider</p>
      <h1 class="hero-title"><span>Supplies.</span> <span>Services.</span> <span class="accent">Solutions.</span></h1>
      <p class="lead">${esc(site.company.legalName)} supplies products and delivers services for businesses, institutions and organisations across Zimbabwe. From everyday business consumables and specialist supplies to consultancy and project services, we help customers get the goods and support they need from one company.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="${L('product-categories/')}">Browse Products &amp; Supplies</a>
        <a class="btn btn-outline-light btn-lg" href="#services">Explore Our Services</a>
      </div>
      <p class="hero-links">
        <a href="${L('request-a-quote/')}">Request a Supply Quote ${icon('arrow')}</a>
        <a href="${L('request-a-quote/?category=special-projects')}">Discuss a Contract or Project ${icon('arrow')}</a>
      </p>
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

<section class="section" id="services" aria-labelledby="services-h">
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
