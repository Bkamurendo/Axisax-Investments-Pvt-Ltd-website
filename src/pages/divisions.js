import { site } from '../data/site.js';
import { icon } from '../lib/icons.js';
import { esc, pageHero, ctaBand, checkList } from '../lib/layout.js';

// Divisions of AXISAX INVESTMENTS (PRIVATE) LIMITED. These are business
// divisions of one company, not separate legal entities (Blueprint §1, §17).

const quoteBtn = (L, cat, label, cls = 'btn-primary btn-lg') => `<a class="btn ${cls}" href="${L(`request-a-quote/?category=${cat}`)}">${label}</a>`;

function cards(items) {
  return `<ul class="card-grid card-grid-3">${items
    .map(
      ([ic, t, d, href, L]) => `<li class="card${href ? ' card-link' : ''}">
        <span class="card-icon">${icon(ic)}</span>
        <h3>${href ? `<a href="${L(href)}">${t}</a>` : t}</h3>
        <p>${d}</p>
        ${href ? `<span class="card-more" aria-hidden="true">Learn more ${icon('arrow')}</span>` : ''}
      </li>`,
    )
    .join('')}</ul>`;
}

const technologies = {
  path: 'technologies/',
  title: 'Axisax Technologies',
  description:
    'Axisax Technologies is the technology division of AXISAX INVESTMENTS (PRIVATE) LIMITED: cybersecurity and VAPT, our own software and apps, and connectivity & ICT in Zimbabwe.',
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Division',
    title: 'Axisax Technologies',
    lead: `The technology division of ${esc(site.company.legalName)}: cybersecurity, our own software and applications, and connectivity &amp; ICT.`,
    crumbs: [['technologies/', 'Axisax Technologies']],
    actions: `<a class="btn btn-primary btn-lg" href="${L('technologies/cybersecurity-vapt/')}">Cybersecurity &amp; VAPT</a><a class="btn btn-outline-light btn-lg" href="#software-apps">Software &amp; Apps</a>`,
  },
  L,
)}
<section class="section">
  <div class="container">
    <div class="section-head"><h2>What the division covers</h2></div>
    ${cards([
      ['shield', 'Cyber Tech: VAPT', 'Vulnerability assessment and penetration testing (VAPT) consultancy and contracts, delivered with our in-house developed VAPT tool.', 'technologies/cybersecurity-vapt/', L],
      ['layers', 'Software &amp; Apps', 'Our own mobile apps, web apps and software products, currently in development.', null, L],
      ['wifi', 'Connectivity &amp; ICT', 'Connectivity, networking and ICT equipment supplied to specification, with setup where agreed.', 'connectivity-ict/', L],
    ])}
  </div>
</section>
<section class="section section-tint" id="software-apps" aria-labelledby="apps-h">
  <div class="container split split-top">
    <div class="prose">
      <p class="eyebrow">Product portfolio</p>
      <h2 id="apps-h">Software &amp; Apps</h2>
      <p>Axisax Technologies is developing its own portfolio of mobile apps, web apps and software. Each product will be listed here, with what it does and how to get it, as it is released.</p>
      <p>Interested in a product, early access or a partnership? Get in touch and tell us what you are looking for.</p>
    </div>
    <aside class="info-card">
      <h2>${icon('layers')} Portfolio status</h2>
      ${checkList(['Mobile apps: in development', 'Web apps: in development', 'Software products: in development'])}
      <a class="btn btn-primary btn-block" href="${L('request-a-quote/?category=technology-software')}">Enquire About Our Software</a>
    </aside>
  </div>
</section>
${ctaBand(L, { title: 'Talk to Axisax Technologies', text: 'Security testing, software or ICT: tell us what you need and we will respond with next steps.', primary: ['request-a-quote/?category=cybersecurity-vapt', 'Request a VAPT Quote'], secondary: ['contact/', 'Contact Axisax'] })}`,
};

const vapt = {
  path: 'technologies/cybersecurity-vapt/',
  title: 'Cybersecurity & VAPT',
  description:
    'VAPT (vulnerability assessment and penetration testing) consultancy and contracts in Zimbabwe from Axisax Technologies, using our in-house developed VAPT tool. Authorised, scoped testing with clear reporting.',
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Axisax Technologies · Cyber Tech',
    title: 'Cybersecurity & VAPT',
    lead: 'Vulnerability assessment and penetration testing (VAPT) consultancy and contracts, delivered with our in-house developed VAPT tool.',
    crumbs: [['technologies/', 'Axisax Technologies'], ['technologies/cybersecurity-vapt/', 'Cybersecurity & VAPT']],
    actions: `${quoteBtn(L, 'cybersecurity-vapt', 'Request a VAPT Quote')}<a class="btn btn-outline-light btn-lg" href="#tenders">Tenders &amp; Contracts</a>`,
  },
  L,
)}
<section class="section">
  <div class="container split split-top">
    <div class="prose">
      <h2>What is VAPT?</h2>
      <p><strong>Vulnerability assessment</strong> identifies security weaknesses in your systems and rates how serious each one is.</p>
      <p><strong>Penetration testing</strong> goes a step further: under agreed rules, it safely attempts to exploit those weaknesses to show the real-world risk they pose.</p>
      <p>Together, they give you a clear, prioritised picture of where your systems are exposed and what to fix first.</p>
    </div>
    <aside class="info-card">
      <h2>${icon('shield')} Our approach</h2>
      ${checkList([
        'Testing with our in-house developed VAPT tool',
        'Scope agreed with you and confirmed in writing before any testing',
        'Clear reporting for both management and technical teams',
      ])}
    </aside>
  </div>
</section>
<section class="section section-tint">
  <div class="container split split-top split-even">
    <div class="prose">
      <h2>What you receive</h2>
      ${checkList([
        'A written scope and rules of engagement',
        'An executive summary for management',
        'Technical findings, each rated by severity, with supporting evidence',
        'Practical remediation guidance',
        'A retest of fixed findings, where included in the engagement',
      ])}
    </div>
    <div class="prose">
      <h2>How an engagement works</h2>
      <ol class="engage-steps">
        <li>Tell us what you want tested and why, using the quote form or a call.</li>
        <li>We agree the scope, testing window and rules of engagement in writing, with written authorisation from the system owner.</li>
        <li>We carry out testing within the agreed window and scope.</li>
        <li>We deliver the report and walk you through the findings.</li>
        <li>Optionally, we retest once fixes are in place.</li>
      </ol>
    </div>
  </div>
</section>
<section class="section">
  <div class="container narrow">
    <div class="notice notice-info">
      <h2 class="notice-title">Authorised testing only</h2>
      ${checkList([
        'We test only systems that you own or are authorised to have tested, with written authorisation and an agreed scope, in line with applicable Zimbabwean law.',
        'Findings and reports are treated as confidential and shared only with the people you nominate.',
        '<strong>Please do not send passwords, credentials, IP address lists or details of vulnerabilities through this website.</strong> Once an engagement is agreed, we arrange a secure way to exchange that information.',
      ])}
    </div>
  </div>
</section>
<section class="section section-tint" id="tenders" aria-labelledby="tenders-h">
  <div class="container split split-top">
    <div class="prose">
      <h2 id="tenders-h">Tenders &amp; contracts</h2>
      <p>We respond to VAPT tenders, RFQs and contract requirements from government departments, institutions and companies, including once-off assessments and recurring testing.</p>
      ${checkList(['Send the tender or RFQ document and the submission deadline', 'Tell us the systems in scope at a high level (no credentials or sensitive details)', 'Tick “include company documents” on the form if your process requires them'])}
    </div>
    <aside class="info-card">
      <h2>${icon('file')} Submit a tender or RFQ</h2>
      <p>Upload the tender document with your request and we will respond with a proposal or quotation.</p>
      ${quoteBtn(L, 'cybersecurity-vapt', 'Submit a Tender or RFQ', 'btn-primary btn-block')}
    </aside>
  </div>
</section>
${ctaBand(L, { title: 'Need a security assessment?', text: 'Tell us what you want tested. We will agree the scope with you and send a proposal.', primary: ['request-a-quote/?category=cybersecurity-vapt', 'Request a VAPT Quote'], secondary: ['technologies/', 'Axisax Technologies'] })}`,
};

const foods = {
  path: 'foods/',
  title: 'Axisax Foods',
  description: 'Axisax Foods is the food division of AXISAX INVESTMENTS (PRIVATE) LIMITED, Zimbabwe. Contact us with food product enquiries.',
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Division',
    title: 'Axisax Foods',
    lead: `The food division of ${esc(site.company.legalName)}.`,
    crumbs: [['foods/', 'Axisax Foods']],
  },
  L,
)}
<section class="section">
  <div class="container narrow center">
    <div class="division-logo"><img src="${L('assets/img/logo-foods.png')}" width="279" height="64" alt="Axisax Foods logo"></div>
    <p class="lead-dark">For food product enquiries, orders or partnership opportunities, get in touch and tell us what you need.</p>
    <div class="hero-actions hero-actions-center">
      ${quoteBtn(L, 'foods', 'Make a Food Enquiry')}
      <a class="btn btn-secondary btn-lg" href="${L('contact/')}">Contact Axisax</a>
    </div>
  </div>
</section>`,
};

export default [technologies, vapt, foods];
