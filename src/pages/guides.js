// Guides: practical articles that answer common customer questions and link
// to the matching service. A guide with `published: false` is a draft: it is
// built so it can be reviewed on a preview, but it is hidden from search
// engines, the sitemap, the guides list and the navigation, and it shows the
// facts that must be confirmed before publishing. To publish, check every
// item in `confirm`, update `reviewed`, and set `published: true`.

import { site } from '../data/site.js';
import { consultancyQuotePath } from '../data/consultancy.js';
import { esc, pageHero, ctaBand, checkList } from '../lib/layout.js';

const companyRegistration = {
  slug: 'register-a-company-in-zimbabwe',
  published: false,
  reviewed: '2026-11-28',
  title: 'How to register a company in Zimbabwe',
  seoTitle: 'How to Register a Company in Zimbabwe (Step by Step)',
  description: 'The steps, names, documents and follow-up registrations involved in registering a private limited company or PBC in Zimbabwe, in plain language.',
  summary: 'Choosing between a PBC and a private limited company, the name search, the documents you need and what to register next.',
  confirm: [
    'The online registration portal is still called CIPZ and is run by the Registrar of Companies.',
    'A private business corporation (PBC) can have between 1 and 20 members, and the exact wording its name must end with.',
    'The minimum number of directors for a private limited company, whether one must live in Zimbabwe, and whether a company secretary is required. Add these to Step 3 once confirmed.',
    'How long an approved name stays reserved.',
    'The registration documents issued are still commonly called the CR6 and CR14.',
  ],
  body: (L) => `
<p class="lead-text">Registering a company gives your business its own legal identity, which banks, government departments and larger customers usually expect. In Zimbabwe, companies and private business corporations are registered with the Registrar of Companies under the Companies and Other Business Entities Act [Chapter 24:31] (the COBE Act), mostly online through the registration portal known as CIPZ. Here is how the process works.</p>

<h2>Step 1: Choose the right structure</h2>
<p>Most small and growing businesses choose between two structures:</p>
<div class="panel-pair">
  <div class="panel panel-light">
    <h3>Private business corporation (PBC)</h3>
    ${checkList(['Designed for small businesses, with 1 to 20 members', 'Members own and run the business directly', 'Simpler to set up and maintain', 'Name ends in “(Private) Business Corporation” or “P.B.C.”'])}
  </div>
  <div class="panel panel-light">
    <h3>Private limited company</h3>
    ${checkList(['Owned by shareholders and run by directors', 'Shares can be transferred or issued to new investors', 'Better suited to growth, investment and larger contracts', 'Name ends in “(Private) Limited” or “(Pvt) Ltd”'])}
  </div>
</div>
<p>If you are not sure which fits, think about who will own the business, whether you plan to bring in investors, and the kind of customers and contracts you are aiming for. We can advise on the practical differences when you enquire.</p>

<h2>Step 2: Choose and search your name</h2>
<p>Before anything else, the Registrar must approve your company name. Prepare several names in order of preference, because the first choice is often unavailable. Names are usually refused if they are the same as, or very similar to, an existing business, if they are misleading, or if they suggest a government connection without permission.</p>
<p>Once a name is approved, it is reserved for a limited period while you complete the registration, so it helps to have your documents ready.</p>

<h2>Step 3: Prepare the registration documents</h2>
<p>You will typically need:</p>
<ul>
  <li>the approved name;</li>
  <li>the company’s constitution (articles of association) for a private limited company, or the incorporation statement for a PBC;</li>
  <li>full names, contact details and residential addresses of each director, shareholder or member;</li>
  <li>a clear copy of each person’s national ID or passport;</li>
  <li>the registered office address in Zimbabwe;</li>
  <li>how the shares or member interests will be split.</li>
</ul>
<p>Most delays come from unclear ID copies, missing addresses or details that do not match across documents, so check these carefully.</p>

<h2>Step 4: Lodge the application and pay the official fees</h2>
<p>The documents are submitted to the Registrar of Companies with the official fees. Official fees change from time to time, so always check the current amount. Axisax shows its service fee separately from official fees, so you can see what each part of the price covers.</p>

<h2>Step 5: Receive your registration documents</h2>
<p>When the application is approved, you receive a certificate of incorporation together with the registration documents showing the company’s directors and registered office, commonly referred to as the CR6 and CR14. Keep certified copies safe: banks, ZIMRA, PRAZ and tender evaluators regularly ask for them.</p>

<h2>After registration: what to register next</h2>
${checkList([
  '<strong>ZIMRA:</strong> register the company for tax and, where it applies, for VAT.',
  '<strong>Bank account:</strong> open a business account in the company’s name.',
  '<strong>NSSA:</strong> register as an employer once you take on staff.',
  '<strong>Tax clearance (ITF263):</strong> keep your returns and payments up to date, because most tenders and many customers ask for a valid tax clearance.',
  `<strong>PRAZ:</strong> register as a supplier if you plan to bid for public tenders. See our <a href="${L('guides/praz-supplier-registration/')}">PRAZ registration checklist</a>.`,
  '<strong>Annual returns:</strong> file them every year to keep the company in good standing.',
])}

<h2>Common mistakes to avoid</h2>
<ul>
  <li>Submitting only one name and losing time when it is refused.</li>
  <li>Using expired or unclear ID copies.</li>
  <li>Spelling names or addresses differently on different documents.</li>
  <li>Forgetting the follow-up registrations, then finding out when a tender or bank asks for them.</li>
  <li>Missing annual returns, which can lead to penalties and problems with compliance documents later.</li>
</ul>

<h2>How long does it take?</h2>
<p>Timelines depend on the Registrar’s workload and on how complete your documents are. We give you an estimate when we quote and keep you updated until your documents are issued. Registration decisions are made by the Registrar, so no agent can guarantee an outcome or a date.</p>`,
  cta: (L) => ctaBand(L, { title: 'Want us to handle your registration?', text: 'We prepare the documents, submit them and follow up, and show our fee separately from official fees.', primary: [consultancyQuotePath('company-registration'), 'Request Company Registration'], secondary: ['business-consultancy/', 'All Consultancy Services'] }),
};

const praz = {
  slug: 'praz-supplier-registration',
  published: false,
  reviewed: '2026-11-28',
  title: 'PRAZ supplier registration: a checklist',
  seoTitle: 'PRAZ Supplier Registration Checklist (Zimbabwe)',
  description: 'What PRAZ supplier registration is, the documents to prepare, how the online process works and the common reasons applications are delayed.',
  summary: 'What PRAZ registration is for, the documents to prepare, the online process, renewals and the mistakes that cause delays.',
  confirm: [
    'Registration is done online through the PRAZ eGP system (egp.praz.org.zw).',
    'The list of required documents for local companies and PBCs.',
    'How the fee is worked out (for example by business size and per category). Add the current fees, or keep the link to PRAZ.',
    'Registration runs for the calendar year and expires on 31 December.',
    'ZIMRA issues tax clearance certificates to compliant taxpayers without a fee, and how long a certificate is currently valid.',
  ],
  body: (L) => `
<p class="lead-text">Public entities in Zimbabwe, such as ministries, local authorities, state enterprises, and public schools and hospitals, generally buy from suppliers registered with the Procurement Regulatory Authority of Zimbabwe (PRAZ). If you want to bid for public tenders, registration is usually the first requirement. This checklist helps you prepare.</p>

<h2>What PRAZ registration does</h2>
<p>Registration lists your business as a supplier in the categories of goods, works or services you provide. Procuring entities check it when they evaluate bids, and many tender documents ask for a copy of your current PRAZ certificate. Registration does not guarantee that you will win work: each tender is still evaluated on its own requirements.</p>

<h2>Before you start: documents to prepare</h2>
${checkList([
  'Certificate of incorporation (or registration certificate for a PBC)',
  'Company registration documents showing directors and registered office (commonly the CR6 and CR14)',
  'A valid ZIMRA tax clearance certificate (ITF263)',
  'Clear copies of the directors’ national IDs or passports',
  'Any licence or registration your sector requires, for example for medical products or security services',
  'A business email address and phone number you check regularly',
])}
<p>Scan each document clearly as a PDF, and make sure names and numbers match across all of them. Mismatched or unclear documents are the most common cause of delays.</p>

<h2>Choose your categories carefully</h2>
<p>You register for specific categories of goods, works or services. Choose the ones you can actually supply, because you can only bid in the categories you are registered for. The fee is worked out by category, so registering for categories you will never use costs money without benefit.</p>

<h2>The online process</h2>
<ol class="engage-steps">
  <li>Create an account on the PRAZ electronic government procurement (eGP) system.</li>
  <li>Enter your business details exactly as they appear on your registration documents.</li>
  <li>Select your supply categories.</li>
  <li>Upload your documents.</li>
  <li>Pay the registration fee.</li>
  <li>Once approved, download your registration certificate and keep it with your tender documents.</li>
</ol>
<p>Fees are set by PRAZ and change from time to time, so check the current fee schedule on the PRAZ system before you pay. Register in your own business’s name and keep your own login details.</p>

<h2>Renewals</h2>
<p>PRAZ registration is annual and runs to the end of the calendar year. Renew before it expires, with updated documents, so you are not caught out by a tender that closes early in the new year.</p>

<h2>Keep your tax clearance current</h2>
<p>A valid tax clearance (ITF263) is needed for PRAZ registration and is asked for in most tenders. ZIMRA issues it to taxpayers whose returns and payments are up to date. Check the expiry date on your certificate, and keep your returns filed on time so a new one is available when you need it.</p>

<h2>Common reasons for delays</h2>
<ul>
  <li>An expired tax clearance.</li>
  <li>Company names or numbers that differ between documents.</li>
  <li>Unclear or incomplete scans.</li>
  <li>Choosing categories that do not match the business’s registered activities or licences.</li>
  <li>Leaving registration or renewal until just before a tender closes.</li>
</ul>

<h2>Ready to tender?</h2>
<p>Once you are registered, send us tenders you would like to bid on through our <a href="${L('submit-a-tender/')}">tender form</a>, or ask us to prepare your tax clearance, PRAZ and NSSA documents together.</p>`,
  cta: (L) => ctaBand(L, { title: 'Get tender-ready', text: 'We prepare your PRAZ, tax clearance and NSSA documentation and keep track of renewals.', primary: [consultancyQuotePath('praz'), 'Request PRAZ Registration'], secondary: ['business-consultancy/', 'All Consultancy Services'] }),
};

const vapt = {
  slug: 'what-is-vapt',
  published: false,
  reviewed: '2026-11-28',
  title: 'What is VAPT, and when does an organisation need it?',
  seoTitle: 'What Is VAPT and When Do You Need It?',
  description: 'Vulnerability assessment and penetration testing (VAPT) explained: the difference between the two, when to test, how an engagement works and how to prepare.',
  summary: 'The difference between a vulnerability assessment and a penetration test, when to test, how an engagement runs and how to prepare.',
  confirm: [
    'The typical engagement lengths in “How long does it take?” match how Axisax works.',
    'The compliance references: PCI DSS (vulnerability scans and annual penetration tests), ISO 27001 (technical vulnerability management) and the Cyber and Data Protection Act [Chapter 12:07] (security measures for personal data).',
  ],
  body: (L) => `
<p class="lead-text">VAPT stands for vulnerability assessment and penetration testing. Together, the two show where your systems are weak and how much harm an attacker could actually do. This guide explains the difference, when an organisation needs testing, and what to expect.</p>

<h2>Vulnerability assessment vs penetration test</h2>
<div class="panel-pair">
  <div class="panel panel-light">
    <h3>Vulnerability assessment</h3>
    <p>A broad, systematic search for known weaknesses, such as missing patches, weak configurations and outdated software. Each one is rated by severity. It answers the question: <em>what is wrong, and how serious is it?</em></p>
  </div>
  <div class="panel panel-light">
    <h3>Penetration test</h3>
    <p>A controlled attempt, within agreed rules, to exploit weaknesses the way a real attacker would, including chaining small issues together. It answers the question: <em>what could an attacker actually achieve?</em></p>
  </div>
</div>
<p>A vulnerability assessment gives coverage; a penetration test gives proof and context. Most organisations benefit from both, which is why they are usually delivered together as VAPT.</p>

<h2>When does an organisation need VAPT?</h2>
${checkList([
  '<strong>Before a new system goes live</strong>, such as a customer portal, mobile app or payment integration.',
  '<strong>After major changes</strong>, such as a new network, cloud migration or significant software release.',
  '<strong>Regularly</strong>, usually at least once a year, because new weaknesses are found all the time.',
  '<strong>For compliance</strong>: PCI DSS requires regular vulnerability scans and annual penetration tests for card environments, ISO 27001 expects technical vulnerability management, and the Cyber and Data Protection Act requires appropriate security measures for personal data.',
  '<strong>When a customer, partner, auditor or tender asks</strong> for evidence of independent security testing.',
  '<strong>After a security incident</strong>, to confirm how it happened and that the gaps are closed.',
])}

<h2>What can be tested</h2>
<p>Common targets are websites and web applications, APIs, mobile apps, internet-facing systems, internal networks, Wi-Fi, Active Directory and cloud services such as Microsoft 365, Azure or AWS. Testing can also cover people, for example through phishing simulations reported in aggregate.</p>

<h2>Black, grey or white box?</h2>
<ul>
  <li><strong>Black box:</strong> the testers start with no inside information, like an outside attacker.</li>
  <li><strong>Grey box:</strong> the testers get normal user accounts, which shows what a customer or staff member could reach. This is usually the best value.</li>
  <li><strong>White box:</strong> full information such as architecture diagrams or source code, for the deepest coverage.</li>
</ul>

<h2>How an engagement works</h2>
<ol class="engage-steps">
  <li><strong>Scoping:</strong> agree what is in and out of scope, the approach and the testing window.</li>
  <li><strong>Authorisation:</strong> written permission from the system owner and agreed Rules of Engagement. No testing starts without it.</li>
  <li><strong>Testing:</strong> discovery, vulnerability assessment and controlled exploitation within the agreed rules.</li>
  <li><strong>Reporting:</strong> an executive summary for leadership and technical findings with evidence and specific fixes.</li>
  <li><strong>Retest:</strong> after you fix the issues, a retest confirms they are closed.</li>
</ol>

<h2>How long does it take?</h2>
<p>It depends on the scope. A single web application may take a few days of testing, while a large network or several applications can take a few weeks. Reporting and retesting add time after that. A clear scope gives an accurate timeline and fee.</p>

<h2>How to prepare</h2>
${checkList([
  'List the systems you want tested at a high level, and decide what is out of scope.',
  'Confirm who can authorise the testing, and get approval from any hosting or cloud provider that requires it.',
  'Agree testing windows and an emergency contact on your side.',
  'Prepare test accounts for grey-box testing.',
  'Tell your IT team and any security provider, so testing is not mistaken for a real attack.',
])}
<p><strong>Never send passwords, IP address lists or vulnerability details by ordinary email or web forms.</strong> A professional tester arranges a secure exchange once the engagement is agreed.</p>

<h2>What you should receive</h2>
<p>A good report explains each finding’s severity (usually with a CVSS score), the evidence, the business impact and how to fix it, together with a prioritised plan and a retest report confirming what has been resolved. See <a href="${L('technologies/cybersecurity-vapt/')}">how Axisax runs VAPT engagements</a>.</p>`,
  cta: (L) => ctaBand(L, { title: 'Need a security assessment?', text: 'Tell us what you want tested and we will send a proposal, Rules of Engagement and fee.', primary: ['request-a-vapt-quote/', 'Request a VAPT Quote'], secondary: ['technologies/cybersecurity-vapt/', 'About Our VAPT Service'] }),
};

export const guides = [companyRegistration, praz, vapt];
export const publishedGuides = () => guides.filter((g) => g.published);

const prettyDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function articleJsonLd(g) {
  const url = new URL(`guides/${g.slug}/`, site.url).href;
  const org = { '@type': 'Organization', '@id': new URL('#organization', site.url).href, name: site.company.legalName, url: site.url };
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    url,
    mainEntityOfPage: url,
    dateModified: g.reviewed,
    datePublished: g.reviewed,
    author: org,
    publisher: { ...org, logo: { '@type': 'ImageObject', url: new URL('assets/img/apple-touch-icon.png', site.url).href } },
    image: new URL('assets/img/og-image.png', site.url).href,
    inLanguage: 'en-ZW',
  }).replace(/</g, '\\u003c')}</script>`;
}

const draftNotice = (g) => `
<div class="notice notice-warn guide-draft">
  <h2 class="notice-title">Draft: not published</h2>
  <p>This guide is hidden from search engines and site navigation. Before publishing, confirm:</p>
  ${checkList(g.confirm.map(esc))}
</div>`;

const guidePages = guides.map((g) => ({
  path: `guides/${g.slug}/`,
  title: g.seoTitle,
  description: g.description,
  noindex: !g.published,
  body: (L) => `
${pageHero({ eyebrow: 'Guide', title: g.title, lead: esc(g.summary), crumbs: [['guides/', 'Guides'], [`guides/${g.slug}/`, g.title]] }, L)}
<section class="section">
  <div class="container narrow prose guide">
    ${g.published ? '' : draftNotice(g)}
    <p class="small muted">Last reviewed ${prettyDate(g.reviewed)}. This guide is general information, not legal, tax or security advice. Requirements and fees are set by the relevant authorities and can change.</p>
    ${g.body(L)}
    ${(() => {
      const others = (g.published ? publishedGuides() : guides).filter((o) => o !== g);
      return others.length ? `<h2>More guides</h2><ul>${others.map((o) => `<li><a href="${L(`guides/${o.slug}/`)}">${esc(o.title)}</a></li>`).join('')}</ul>` : '';
    })()}
  </div>
</section>
${g.published ? articleJsonLd(g) : ''}
${g.cta(L)}`,
}));

const index = {
  path: 'guides/',
  title: 'Guides – Business, Tender & Security Help',
  description: 'Practical guides from Axisax on registering a company in Zimbabwe, PRAZ supplier registration, tenders and cybersecurity testing.',
  // Until at least one guide is published, the list page is hidden too.
  get noindex() {
    return publishedGuides().length === 0;
  },
  body: (L) => {
    const list = publishedGuides().length ? publishedGuides() : guides;
    return `
${pageHero({ eyebrow: 'Guides', title: 'Guides', lead: 'Practical answers to common questions about registering and running a business, tendering and security testing in Zimbabwe.', crumbs: [['guides/', 'Guides']] }, L)}
<section class="section">
  <div class="container">
    <ul class="card-grid card-grid-3">${list
      .map((g) => `<li class="card card-link"><h3><a href="${L(`guides/${g.slug}/`)}">${esc(g.title)}</a></h3><p>${esc(g.summary)}</p>${g.published ? '' : '<p class="small"><strong>Draft</strong></p>'}</li>`)
      .join('')}</ul>
  </div>
</section>`;
  },
};

export default [index, ...guidePages];
