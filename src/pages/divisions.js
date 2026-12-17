import { site } from '../data/site.js';
import { icon } from '../lib/icons.js';
import { esc, pageHero, ctaBand, checkList, whatsappLink } from '../lib/layout.js';

// Divisions of AXISAX INVESTMENTS (PRIVATE) LIMITED. These are business
// divisions of one company, not separate legal entities (Blueprint §1, §17).

const vaptBtn = (L, label = 'Request a VAPT Quote', cls = 'btn-primary btn-lg') => `<a class="btn ${cls}" href="${L('request-a-vapt-quote/')}">${label}</a>`;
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
  title: 'Axisax Technologies – Cybersecurity, Software & ICT',
  description:
    'Axisax Technologies, the technology division of Axisax: cybersecurity and VAPT, our own software and apps, and connectivity & ICT in Zimbabwe.',
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Division',
    title: 'Axisax Technologies',
    lead: `The technology division of ${esc(site.company.legalName)}: cybersecurity, our own software and applications, and connectivity &amp; ICT.`,
    crumbs: [['technologies/', 'Axisax Technologies']],
    image: 'technologies',
    actions: `<a class="btn btn-primary btn-lg" href="${L('technologies/cybersecurity-vapt/')}">Cybersecurity &amp; VAPT</a><a class="btn btn-outline-light btn-lg" href="#software-apps">Software &amp; Apps</a>`,
  },
  L,
)}
<section class="section">
  <div class="container">
    <div class="section-head"><h2>What the division covers</h2></div>
    ${cards([
      ['shield', 'Cyber Tech: VAPT', 'Vulnerability assessment and penetration testing (VAPT) consultancy and contracts, run on our in-house Axisax VAPT Master Toolkit.', 'technologies/cybersecurity-vapt/', L],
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
    <div class="info-card">
      <h2>${icon('layers')} Portfolio status</h2>
      ${checkList(['Mobile apps: in development', 'Web apps: in development', 'Software products: in development'])}
      <a class="btn btn-primary btn-block" href="${L('request-a-quote/?category=technology-software')}">Enquire About Our Software</a>
    </div>
  </div>
</section>
${ctaBand(L, { title: 'Talk to Axisax Technologies', text: 'Security testing, software or ICT: tell us what you need and we will respond with next steps.', primary: ['request-a-vapt-quote/', 'Request a VAPT Quote'], secondary: ['contact/', 'Contact Axisax'] })}`,
};

const TOOL = 'Axisax VAPT Master Toolkit';

const coverage = [
  ['layers', 'Applications &amp; APIs', ['Websites &amp; web applications', 'REST and GraphQL APIs', 'Authorisation flaws (BOLA/BFLA)', 'Source-code review (SAST)']],
  ['network', 'Network &amp; infrastructure', ['External &amp; internal testing', 'Network segmentation', 'Firewalls, routers, switches', 'Databases &amp; virtualisation']],
  ['lock', 'Identity &amp; cloud', ['Active Directory', 'Microsoft 365 / Azure / Entra', 'AWS &amp; GCP configuration']],
  ['shield', 'Perimeter &amp; comms', ['Attack-surface mapping', 'TLS/SSL configuration', 'Email security (SPF/DKIM/DMARC)', 'Voice/PABX &amp; CCTV exposure']],
  ['users', 'People &amp; endpoints', ['Phishing simulations (aggregate only)', 'Endpoint / EDR validation', 'Wireless', 'Password audit (metrics only)']],
  ['search', 'Specialist / on request', ['Read-only OT/ICS identification', 'Mobile app static analysis']],
];

const pipeline = [
  ['search', 'Discover &amp; scan', 'Map the authorised attack surface and scan in-scope systems.'],
  ['clipboard', 'Find &amp; rate', 'Identify vulnerabilities and rate each with a full CVSS score and justification.'],
  ['layers', 'Correlate', 'Merge several tools’ results into one clean, de-duplicated register.'],
  ['network', 'Show attack paths', 'Chain separate issues into a realistic compromise narrative.'],
  ['file', 'Report', 'Generate executive and technical reports with prioritised remediation.'],
  ['checkCircle', 'Retest', 'Re-scan to confirm issues are fixed, with at least two rounds.'],
];

const standards = ['OWASP Top 10', 'OWASP WSTG', 'OWASP API Top 10', 'CVSS v3.1 / v4.0', 'CWE', 'NIST SP 800-115', 'PTES', 'MITRE ATT&amp;CK', 'ISO 27001:2022', 'NIST CSF', 'CIS Controls v8'];

const governance = [
  ['Authorisation first.', 'No target is tested until it passes a scope gate; out-of-scope assets are refused, not silently skipped.'],
  ['Testing window enforced.', 'Active testing runs only inside the agreed dates.'],
  ['Exploitation is always human-approved.', 'Each action needs a confirmed finding, a logged client approval reference and an explicit tester confirmation. There is no unattended exploitation.'],
  ['Fragile &amp; critical systems protected.', 'Sensitive and operational-technology systems are handled with reduced-intensity, client-agreed settings.'],
  ['Four-eyes validation.', 'A second qualified reviewer signs off every finding before it reaches a report.'],
  ['Full audit trail &amp; chain of custody.', 'Every action is logged, evidence is hashed, and deliverables are encrypted with a recorded chain of custody.'],
  ['Data stays protected.', 'Credentials and sensitive data are never written into reports or logs.'],
];

const deliverables = [
  ['file', 'Executive summary', 'Risk-led and business-focused, for leadership.'],
  ['clipboard', 'Technical findings', 'Severity, CVSS vector, CWE, affected asset, reproduction steps, evidence and specific remediation.'],
  ['network', 'Consolidated register &amp; attack paths', 'Cross-tool correlation removes duplicates; attack-path analysis shows how issues chain.'],
  ['checkCircle', 'Roadmap, retest &amp; formats', 'Prioritised remediation, a validation/retest report, and PDF, DOCX, HTML and machine-readable (SARIF) output. Encrypted delivery on request.'],
];

const phases = [
  ['Mobilise', 'scope, Rules of Engagement, authorisation and client decisions recorded.'],
  ['Discover', 'reconnaissance and mapping of the authorised attack surface.'],
  ['Assess', 'vulnerability identification across the agreed areas.'],
  ['Validate', 'confirm findings; human-approved, controlled exploitation where authorised.'],
  ['Report', 'consolidated, prioritised, standards-aligned deliverables.'],
  ['Retest &amp; close', 'verify remediation and confirm closure.'],
];

const vapt = {
  path: 'technologies/cybersecurity-vapt/',
  title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
  service: { name: 'Vulnerability assessment and penetration testing (VAPT)', type: 'Penetration testing', offers: ['Web application and API testing', 'External and internal network testing', 'Active Directory and cloud security assessment', 'Wireless testing', 'Phishing simulation', 'Source-code review', 'Retesting'] },
  description:
    'Authorised, standards-aligned VAPT in Zimbabwe on the Axisax VAPT Master Toolkit: human-approved exploitation, validated findings, clear reports.',
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Axisax Technologies · Cybersecurity · VAPT',
    title: 'Vulnerability assessment & penetration testing (VAPT)',
    lead: `<strong>Authorised testing that proves every finding.</strong> Axisax delivers vulnerability assessment and penetration testing on a disciplined, standards-aligned methodology, run on our own governed testing platform. Every target is authorised before it is touched, every exploit is human-approved, and every finding is validated and traceable to evidence.`,
    crumbs: [['technologies/', 'Axisax Technologies'], ['technologies/cybersecurity-vapt/', 'Cybersecurity & VAPT']],
    image: 'technologies',
    actions: `${vaptBtn(L)}<a class="btn btn-outline-light btn-lg" href="#tenders">Tenders &amp; Contracts</a>`,
  },
  L,
)}
<section class="section section-tight">
  <div class="container">
    <ul class="chips" aria-label="Methodology highlights">${['PTES', 'NIST SP 800-115', 'OWASP', 'CVSS v3.1 / v4.0', 'Human-approved exploitation'].map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section-tint" aria-labelledby="platform-h">
  <div class="container split split-top">
    <div class="prose">
      <p class="eyebrow">The platform</p>
      <h2 id="platform-h">${TOOL}</h2>
      <p>Our in-house vulnerability assessment and penetration testing platform orchestrates established, industry-standard security engines, consolidates their output into one vulnerability register, and produces consistent, auditable, client-ready reports.</p>
      <p>Broad technical reach, backed by a governance model that keeps testing safe, scoped and accountable.</p>
    </div>
    <div class="info-card">
      <h2>${icon('shield')} New to VAPT?</h2>
      <p><strong>Vulnerability assessment</strong> finds security weaknesses and rates how serious each one is.</p>
      <p><strong>Penetration testing</strong> safely attempts to exploit them, under agreed rules, to show the real-world risk.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="coverage-h">
  <div class="container">
    <details class="m-collapse" open><summary class="section-head"><p class="eyebrow">What we test</p><h2 id="coverage-h">Coverage across your estate</h2></summary>
    <ul class="card-grid card-grid-3">${coverage
      .map(([ic, t, items]) => `<li class="card"><span class="card-icon">${icon(ic)}</span><h3>${t}</h3>${checkList(items)}</li>`)
      .join('')}</ul>
    <p class="muted small">Coverage depth varies by area; each engagement is scoped to what your environment and the agreed Rules of Engagement require.</p>
  </details>
  </div>
</section>

<section class="section section-tint" aria-labelledby="pipeline-h">
  <div class="container">
    <details class="m-collapse" open><summary class="section-head"><p class="eyebrow">What it does</p><h2 id="pipeline-h">From scan to validated report</h2></summary>
    <ol class="steps steps-6">${pipeline
      .map(([ic, t, d], i) => `<li class="step"><span class="step-num" aria-hidden="true">${i + 1}</span>${icon(ic, 'icon step-icon')}<h3>${t}</h3><p>${d}</p></li>`)
      .join('')}</ol>
  </details>
  </div>
</section>

<section class="section" aria-labelledby="split-h">
  <div class="container">
    <div class="section-head"><p class="eyebrow">Automated vs. by hand</p><h2 id="split-h">The platform does the heavy work; our testers make the calls</h2></div>
    <div class="panel-pair">
      <div class="panel panel-light">
        <h3>Automated by the platform</h3>
        ${checkList(['Discovery and scanning', 'Running the security engines', 'Correlating and de-duplicating findings', 'CVSS scoring', 'Report generation and retests'])}
      </div>
      <div class="panel panel-navy">
        <h3>Done by our team, by hand</h3>
        ${checkList(['<strong>All exploitation is human-approved</strong>: the toolkit never exploits on its own', 'A second qualified reviewer validates every finding (four-eyes)', 'Business-logic and authorisation testing', 'Confirming severity and classification on critical findings', 'Final report review'])}
      </div>
    </div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="standards-h">
  <div class="container">
    <details class="m-collapse" open><summary class="section-head"><p class="eyebrow">Methodology &amp; standards</p><h2 id="standards-h">Aligned to the standards that matter</h2><p>We align our methodology to recognised standards. These are the ones the platform actually uses.</p></summary>
    <ul class="chips chips-light">${standards.map((c) => `<li>${c}</li>`).join('')}</ul>
  </details>
  </div>
</section>

<section class="section" aria-labelledby="gov-h">
  <div class="container narrow">
    <details class="m-collapse" open><summary class="section-head"><p class="eyebrow">Governance &amp; safety</p><h2 id="gov-h">What sets a governed engagement apart</h2></summary>
    <ol class="numbered-list">${governance.map(([t, d]) => `<li><strong>${t}</strong> ${d}</li>`).join('')}</ol>
  </details>
  </div>
</section>

<section class="section section-tint" aria-labelledby="deliv-h">
  <div class="container">
    <details class="m-collapse" open><summary class="section-head"><p class="eyebrow">Deliverables</p><h2 id="deliv-h">What clients receive</h2></summary>
    <ul class="card-grid card-grid-4">${deliverables
      .map(([ic, t, d]) => `<li class="card"><span class="card-icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join('')}</ul>
  </details>
  </div>
</section>

<section class="section" aria-labelledby="process-h">
  <div class="container split split-top">
    <div class="prose">
      <p class="eyebrow">Engagement process</p>
      <h2 id="process-h">A phased, repeatable approach</h2>
      <ol class="engage-steps">${phases.map(([t, d]) => `<li><strong>${t}</strong>: ${d}</li>`).join('')}</ol>
    </div>
    <div class="notice notice-info">
      <h2 class="notice-title">Before you contact us</h2>
      ${checkList([
        'We test only systems that you own or are authorised to have tested, with written authorisation and agreed Rules of Engagement, in line with applicable Zimbabwean law.',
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
      ${checkList(['Send the tender or RFQ document and the submission deadline', 'Describe the systems in scope at a high level (no credentials or sensitive details)', 'Tick “include company documents” on the VAPT form if your process requires them'])}
    </div>
    <div class="info-card">
      <h2>${icon('file')} Submit a tender or RFQ</h2>
      <p>Upload the tender document with your request and we will respond with a proposal or quotation.</p>
      ${vaptBtn(L, 'Submit a Tender or RFQ', 'btn-primary btn-block')}
    </div>
  </div>
</section>
${ctaBand(L, { title: 'Need a security assessment?', text: 'Tell us what you want tested. We will agree the scope and Rules of Engagement with you and send a proposal.', primary: ['request-a-vapt-quote/', 'Request a VAPT Quote'], secondary: ['technologies/', 'Axisax Technologies'] })}`,
};

export const foodRange = [
  ['catering', 'Fresh &amp; frozen whole fish', 'Gutted and cleaned whole bream and tiger fish, in consumer packs and bulk trays.'],
  ['layers', 'Fish fillets', 'Boneless bream and tiger fish fillets, vacuum-packed and ready to cook.'],
  ['packaging', 'Smoked fish', 'Traditionally smoked whole fish and fillets, in single-fish and family packs.'],
  ['boxes', 'Dried fish', 'Sun-dried and kiln-dried fish in small, medium and large packs.'],
  ['shield', 'Kapenta / matemba', 'Lake Kariba’s signature small fish, in pack sizes from small retail packs to bulk.'],
  ['home', 'Soup packs &amp; fish mince', 'Affordable soup packs and fish mince for households and food-service operators.'],
];

const foodCustomers = ['Households', 'Supermarkets &amp; retailers', 'Hotels &amp; lodges', 'Restaurants &amp; food service', 'Schools &amp; institutions', 'Traders &amp; wholesale buyers'];

const foods = {
  path: 'foods/',
  title: 'Axisax Foods – Lake Kariba Fish & Seafood',
  description:
    'Axisax Foods is launching soon: Lake Kariba fish and seafood from Binga, processed and packaged under our own brand. Register your interest.',
  body: (L) => {
    const wa = whatsappLink('Hello Axisax Foods, I would like to register interest in:');
    return `
${pageHero(
  {
    eyebrow: 'Division · Launching soon',
    title: 'Axisax Foods',
    lead: 'Quality Fish. Healthy Living. The food division of Axisax is launching soon, starting with Lake Kariba fish and seafood, hygienically processed and packaged under our own brand in Binga, Zimbabwe.',
    crumbs: [['foods/', 'Axisax Foods']],
    image: 'foods',
    actions: `<a class="btn btn-primary btn-lg" href="${L('foods/register-interest/')}">Register Your Interest</a>${wa ? `<a class="btn btn-outline-light btn-lg" href="${wa}" rel="noopener">WhatsApp Axisax Foods</a>` : ''}`,
  },
  L,
)}
<section class="section">
  <div class="container split split-top">
    <div class="prose">
      <h2>From Lake Kariba to your table</h2>
      <p class="status-badge">Launching soon</p>
      <p>Axisax Foods is being set up to buy fish directly from fishermen along Lake Kariba, process it into a range of value-added products, package it under the Axisax Foods brand and supply it to customers across Zimbabwe.</p>
      <p>Our focus will be simple: safe, well-presented and affordable fish, with a clear Lake Kariba provenance, in place of unbranded fish sold without packaging.</p>
      <p>We are now preparing for launch. Retailers, hotels, institutions, distributors and future customers are welcome to register their interest.</p>
    </div>
    <div class="division-logo division-logo-aside"><img src="${L('assets/img/logo-foods.png')}" width="279" height="64" alt="Axisax Foods logo"></div>
  </div>
</section>

<section class="section section-tint" aria-labelledby="range-h">
  <div class="container">
    <div class="section-head"><p class="eyebrow">Planned product range</p><h2 id="range-h">Our fish &amp; seafood range</h2></div>
    <ul class="card-grid card-grid-3">${foodRange
      .map(([ic, t, d]) => `<li class="card"><span class="card-icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join('')}</ul>
    <p class="muted small">Products are not yet on sale. The range will be introduced in phases after launch, with flavoured and premium lines to follow. Pack sizes and prices will be confirmed at launch.</p>
  </div>
</section>

<section class="section" aria-labelledby="approach-h">
  <div class="container split split-top">
    <div>
      <p class="eyebrow">Our approach</p>
      <h2 id="approach-h">Proudly Zimbabwean, Lake Kariba sourced</h2>
      <p>How Axisax Foods will work:</p>
      <ul class="feature-list">
        <li>${icon('pin')}<div><h3>Lake Kariba sourced</h3><p>Fish bought directly from fishermen in the Binga area, giving a clear, local provenance.</p></div></li>
        <li>${icon('users')}<div><h3>Fair to fishing communities</h3><p>Aiming to be a dependable buyer for local fishermen, supporting livelihoods along the lake.</p></div></li>
        <li>${icon('layers')}<div><h3>Whole-fish use</h3><p>Fillets, heads, frames and trimmings all used in products, so as little as possible is wasted.</p></div></li>
        <li>${icon('checkCircle')}<div><h3>Hygiene &amp; food safety</h3><p>A focus on hygienic handling, careful packaging and clear labelling.</p></div></li>
      </ul>
    </div>
    <div class="info-card">
      <h2>${icon('boxes')} Who we will supply</h2>
      ${checkList(foodCustomers)}
      <p class="small">Interested in stocking or buying Axisax Foods products? Register your interest and we will contact you at launch.</p>
      <a class="btn btn-primary btn-block" href="${L('foods/register-interest/')}">Register Your Interest</a>
    </div>
  </div>
</section>
${ctaBand(L, { title: 'Be first to hear when Axisax Foods launches', text: 'Tell us which products interest you, roughly how much and where. We will contact you at launch.', primary: ['foods/register-interest/', 'Register Your Interest'], secondary: ['contact/', 'Contact Axisax'] })}`;
  },
};

export default [technologies, vapt, foods];
