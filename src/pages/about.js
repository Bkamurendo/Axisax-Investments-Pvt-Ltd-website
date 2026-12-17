import { site } from '../data/site.js';
import { publishedCategories } from '../data/categories.js';
import { photo } from '../data/photos.js';
import { icon } from '../lib/icons.js';
import { esc, pageHero, ctaBand, checkList } from '../lib/layout.js';

const values = [
  ['checkCircle', 'Dependable', 'We do what we say, and we confirm the details in writing so everyone is working from the same page.'],
  ['search', 'Transparent', 'Clear quotations, honest availability and no claims we cannot support.'],
  ['tools', 'Practical', 'Plain-language advice focused on getting the job done, not on selling you more than you need.'],
  ['chat', 'Responsive', 'We acknowledge requests promptly and keep you updated until the order is complete.'],
  ['clipboard', 'Organised', 'Specifications, quantities and timelines are tracked carefully from quotation to delivery.'],
];

// What the company does, each with its photo (keys in src/data/photos.js).
const areas = [
  ['institutional-contract-supply', 'Product supply', `General, institutional and contract supply across ${publishedCategories().length} product categories, from office and cleaning supplies to medical consumables, PPE, electrical and farm inputs.`, 'products-supply/'],
  ['business-consultancy', 'Axisax Consultancy', 'Company, PBC, cooperative and voluntary organisation registration, ZIMRA, tax clearance, PRAZ, NSSA, annual returns and company changes.', 'business-consultancy/'],
  ['technologies', 'Axisax Technologies', 'Connectivity and ICT supply, cybersecurity and VAPT consultancy, and our own software and apps in development.', 'technologies/'],
  ['foods', 'Axisax Foods', 'Launching soon: Lake Kariba fish and seafood, processed and packaged under our own brand.', 'foods/'],
];

export default {
  path: 'about/',
  title: 'About Axisax Investments – Binga, Zimbabwe',
  description:
    'Who we are: AXISAX INVESTMENTS (PRIVATE) LIMITED, a Zimbabwean supplier and service provider based in Binga, serving organisations across Zimbabwe.',
  body: (L) => {
    const c = site.company;
    const k = site.contact;
    return `
${pageHero(
  {
    eyebrow: 'About us',
    title: 'One company. Multiple solutions.',
    lead: 'Axisax is a Zimbabwean supplier and service provider based in Binga. We help businesses, institutions and organisations get the products and services they need from one dependable partner.',
    crumbs: [['about/', 'About']],
    image: 'team',
  },
  L,
)}

<section class="section">
  <div class="container media-split">
    <div class="prose">
      <p class="eyebrow">Our story</p>
      <h2>Making buying simpler</h2>
      <p>Anyone who buys for an organisation knows the routine: one supplier for stationery, another for cleaning materials, a third for protective clothing, and a separate consultant for registrations and tax paperwork. Every one of them means another set of calls, another quotation to compare and another delivery to chase.</p>
      <p>${esc(c.legalName)} was incorporated on ${esc(c.incorporated)} in Binga, Matabeleland North, to bring those needs together. Our promise is in our name and our line: <strong>one company, multiple solutions</strong>. You tell us what you need; we confirm it in writing and see it through.</p>
      <p>Today we supply products and deliver services to businesses, schools, health facilities, organisations and individuals, in Binga and across Zimbabwe.</p>
    </div>
    <div class="media">
      ${photo(L, 'planning', { sizes: '(min-width: 900px) 560px, 100vw' })}
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="do-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">What we do</p>
      <h2 id="do-h">Supply, services and specialist divisions</h2>
      <p>These are divisions of one company, not separate legal entities, so you deal with a single registered supplier throughout.</p>
    </div>
    <ul class="card-grid card-grid-4">${areas
      .map(
        ([key, t, d, href]) => `<li class="card card-link card-photo">
        <div class="card-media">${photo(L, key, { sizes: '(min-width: 1100px) 280px, (min-width: 620px) 50vw, 100vw' })}</div>
        <h3><a href="${L(href)}">${t}</a></h3>
        <p>${d}</p>
        <span class="card-more" aria-hidden="true">Learn more ${icon('arrow')}</span>
      </li>`,
      )
      .join('')}</ul>
    <p class="small center">We also supply <a href="${L('connectivity-ict/')}">connectivity and ICT equipment</a> and take on <a href="${L('special-projects/')}">special projects</a>.</p>
  </div>
</section>

<section class="section" aria-labelledby="how-h">
  <div class="container media-split media-split-reverse">
    <div class="prose">
      <p class="eyebrow">How we work</p>
      <h2 id="how-h">Clear terms from the first message</h2>
      <p>We are open about fulfilment. Some items are available from stock; others are ordered for you once you confirm. Either way, you know before you commit.</p>
      ${checkList([
        '<strong>You tell us what you need:</strong> a list, BOQ, specification, RFQ or just a photo, by form, email or WhatsApp.',
        '<strong>We quote in writing:</strong> price, currency, validity, availability, lead time and delivery arrangements.',
        '<strong>You confirm:</strong> nothing is ordered or delivered until you approve the quotation.',
        '<strong>We supply and deliver:</strong> exactly what was agreed, and keep you updated along the way.',
      ])}
      <p>When an item needs special sourcing, we identify suitable supply options and manage the process through to fulfilment.</p>
    </div>
    <div class="media">
      ${photo(L, 'delivery', { sizes: '(min-width: 900px) 560px, 100vw' })}
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="mission-h">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Purpose</p>
      <h2 id="mission-h">Mission and values</h2>
    </div>
    <div class="statement-grid">
      <div class="statement"><h3>Our mission</h3><p>To be a dependable supplier, service provider and business partner, giving our customers the goods and support they need from one company, with clear communication at every step.</p></div>
      <div class="statement"><h3>Our promise</h3><p>No hidden terms and no guesswork: every order starts with a written quotation, and we proceed only when you are happy with it.</p></div>
    </div>
    <div class="subsection-head"><h3>What we stand for</h3></div>
    <ul class="feature-grid feature-grid-5">${values.map(([ic, t, d]) => `<li class="feature">${icon(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="reg-h">
  <div class="container split split-top">
    <div class="prose">
      <p class="eyebrow">For procurement teams</p>
      <h2>A registered Zimbabwean company</h2>
      <p>${esc(c.legalName)} is a private limited company registered in Zimbabwe. Procurement officers and buyers can request company documents with a quotation via the <a href="${L('request-a-quote/')}">Request a Quote</a> form, or send a formal tender through the <a href="${L('submit-a-tender/')}">tender form</a>.</p>
      <p>Our registered office is at Binga Business Centre, and we supply customers across Zimbabwe, with delivery arrangements confirmed on each quotation.</p>
    </div>
    <div class="info-card">
      <h2 id="reg-h">${icon('file')} Registration details</h2>
      <dl class="details">
        <div><dt>Registered name</dt><dd>${esc(c.legalName)}</dd></div>
        <div><dt>Company number</dt><dd>${esc(c.number)}</dd></div>
        <div><dt>Incorporated</dt><dd>${esc(c.incorporated)}</dd></div>
        <div><dt>Registered address</dt><dd>${c.address.map(esc).join('<br>')}</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${k.phoneIntl}">${esc(k.phoneDisplay)}</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${k.email}">${esc(k.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>
${ctaBand(L)}`;
  },
};
