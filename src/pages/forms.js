import { site } from '../data/site.js';
import { foodRange } from './divisions.js';
import { registrationServices, corporateServices } from '../data/consultancy.js';
import { publishedCategories } from '../data/categories.js';
import { icon } from '../lib/icons.js';
import { esc, pageHero, checkList, whatsappLink } from '../lib/layout.js';
import { input, textarea, select, radios, checkboxes, fileInput, consent, formShell } from '../lib/forms.js';

const foodProducts = foodRange.map(([, name]) => name.replace(/&amp;/g, '&'));
// Consultancy services that relate to a business or organisation that already exists.
const existingEntityServices = [...registrationServices, ...corporateServices]
  .map((x) => x.slug)
  .filter((slug) => !['company-registration', 'shelf-company', 'voluntary-organisation', 'cooperative'].includes(slug));
const whenConsultancy = (list) => `consultancy_service=${list.join('|')}`;

const units = ['Each', 'Box', 'Pack', 'Carton', 'Ream', 'Roll', 'Pair', 'Set', 'Litre', 'Kilogram', 'Metre', 'Other'];

function requestOptions() {
  const services = [
    { value: 'general-supplies', label: 'Mixed products or not sure' },
    { value: 'business-consultancy', label: 'Business Consultancy' },
    { value: 'connectivity-ict', label: 'Connectivity & ICT' },
    { value: 'institutional-contract', label: 'Institutional & contract supply' },
    { value: 'special-projects', label: 'Special project' },
  ];
  const divisions = [
    { value: 'technology-software', label: 'Software & apps (Axisax Technologies)' },
  ];
  if (site.features.constructionProperty) services.push({ value: 'construction-property', label: 'Construction & Property Services' });
  return [
    { group: 'Product categories', options: publishedCategories().map((c) => ({ value: c.slug, label: c.name })) },
    { group: 'Services', options: services },
    { group: 'Divisions', options: divisions },
    { group: 'Other', options: [{ value: 'other', label: 'Something else' }] },
  ];
}

// Which follow-up questions the quote form shows for each category
// (assets/js/forms.js reads this). Anything not listed is a product supply.
const CATEGORY_GROUPS = {
  'business-consultancy': 'service',
  'technology-software': 'service',
  'connectivity-ict': 'project',
  'special-projects': 'project',
  'construction-property': 'project',
};

function lineItem(n) {
  return `<fieldset class="line-item" data-line-item>
    <legend>Item <span data-item-num>${n}</span></legend>
    <div class="grid-2">
      ${input({ name: `item_${n}_description`, label: 'Item or service needed', required: n === 1, hint: 'For example: thermal till rolls, nitrile gloves, company registration.', cls: 'span-2' })}
      ${textarea({ name: `item_${n}_specification`, label: 'Brand, size, specification, standard or model', rows: 3, hint: 'Add as much detail as you know.', cls: 'span-2' })}
      ${input({ name: `item_${n}_quantity`, label: 'Quantity', required: n === 1, attrs: 'inputmode="decimal"' })}
      ${select({ name: `item_${n}_unit`, label: 'Unit of measure', options: units, placeholder: 'Choose a unit' })}
    </div>
    <button class="btn btn-text remove-item" type="button" data-remove-item hidden>Remove this item</button>
  </fieldset>`;
}

const sideContact = (title = 'Prefer to talk?', message = 'Hello Axisax, I would like a quotation for:') => {
  const wa = whatsappLink(message);
  return `<div class="info-card form-aside">
    <h2>${title}</h2>
    <ul class="contact-list">
      <li>${icon('phone')}<a href="tel:${site.contact.phoneIntl}">${esc(site.contact.phoneDisplay)}</a></li>
      ${wa ? `<li>${icon('chat')}<a href="${wa}" rel="noopener">WhatsApp us</a></li>` : ''}
      <li>${icon('mail')}<a href="mailto:${site.contact.email}">${esc(site.contact.email)}</a></li>
    </ul>
  </div>`;
};

const quote = {
  path: 'request-a-quote/',
  title: 'Request a Quote – Supplies & Services',
  description: 'Request a quotation from Axisax. Share your product or service requirement, specification, quantity, delivery location and required date. Attach a BOQ or RFQ.',
  scripts: ['assets/js/forms.js'],
  body: (L) => `
${pageHero({ eyebrow: 'Get a quotation', title: 'Request a Supply or Service Quote', lead: 'Order products, book a service or request a contract or project quotation. We will confirm the details and send you a written quotation.', crumbs: [['request-a-quote/', 'Request a Quote']] }, L)}
<section class="section">
  <div class="container form-layout">
    <div>
      ${formShell({
        id: 'quote-form',
        name: 'Request a Quote',
        endpoint: site.forms.quote,
        subject: 'New quotation request – Axisax website',
        submitLabel: 'Submit Your Requirements',
        L,
        fields: `
        <h2 class="form-section">1. About you</h2>
        <div class="grid-2">
          ${select({
            name: 'customer_type',
            label: 'Customer type',
            required: true,
            options: ['Business / company', 'Government or public institution', 'NGO / development organisation', 'School or education institution', 'Healthcare facility', 'SME / entrepreneur', 'Individual', 'Other'],
          })}
          ${input({ name: 'organisation', label: 'Organisation name', autocomplete: 'organization', hint: 'If you are buying for an organisation.' })}
          ${input({ name: 'name', label: 'Contact person', required: true, autocomplete: 'name' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autocomplete: 'tel', hint: 'For example: 0785 170 918' })}
        </div>
        ${radios({ name: 'preferred_contact', legend: 'Preferred way to contact you', options: ['Email', 'Phone call', 'WhatsApp'] })}

        <h2 class="form-section">2. What you need</h2>
        ${radios({ name: 'request_type', legend: 'What would you like to do?', required: true, options: ['Order products', 'Book a service', 'Set up contract or recurring supply', 'Discuss a project'] })}
        ${select({ name: 'category', label: 'Product category or service', required: true, options: requestOptions(), placeholder: 'Choose a category or service', hint: `Responding to a formal tender? Use the <a href="${L('submit-a-tender/')}">tender form</a>. Security testing? Use the <a href="${L('request-a-vapt-quote/')}">VAPT scoping form</a>.`, attrs: `data-groups="${esc(JSON.stringify(CATEGORY_GROUPS))}"` })}

        <div data-show-for="supply">
          <div data-line-items>${lineItem(1)}</div>
          <button class="btn btn-secondary add-item" type="button" data-add-item hidden>+ Add another item</button>
        </div>

        <div data-show-for="business-consultancy">
          ${select({ name: 'consultancy_service', label: 'Consultancy service', required: true, placeholder: 'Choose a service', options: [
            { group: 'Registration & compliance', options: registrationServices.map((x) => ({ value: x.slug, label: x.name })) },
            { group: 'Corporate changes', options: corporateServices.map((x) => ({ value: x.slug, label: x.name })) },
          ] })}
          <div data-show-when="${whenConsultancy(['company-registration', 'voluntary-organisation', 'cooperative', 'name-change'])}">
            ${textarea({ name: 'proposed_names', label: 'Proposed names', rows: 3, hint: 'Up to three, in order of preference.' })}
          </div>
          <div class="grid-2">
            <div data-show-when="${whenConsultancy(['company-registration'])}">
              ${select({ name: 'entity_type', label: 'Type of company', options: ['Private limited company', 'Private business corporation (PBC)', 'Not sure – please advise'] })}
            </div>
            <div data-show-when="${whenConsultancy(['company-registration', 'voluntary-organisation', 'cooperative'])}">
              ${input({ name: 'directors_count', label: 'Number of directors, members or trustees', attrs: 'inputmode="numeric"' })}
            </div>
          </div>
          <div data-show-when="${whenConsultancy(existingEntityServices)}">
            <div class="grid-2">
              ${select({ name: 'business_status', label: 'Type of business or organisation', options: ['Private limited company', 'Private business corporation (PBC)', 'Cooperative', 'Voluntary organisation, NGO or trust', 'Sole trader or partnership', 'Other'] })}
              ${input({ name: 'company_number', label: 'Registration number', hint: 'If you have it.' })}
              ${input({ name: 'documents_held', label: 'Documents you already have', cls: 'span-2', hint: 'For example: certificate of incorporation, CR6, CR14, tax clearance.' })}
            </div>
          </div>
          <div data-show-when="${whenConsultancy(['tax-returns'])}">
            ${input({ name: 'tax_period', label: 'Tax year or period', hint: 'For example: 2025, or January to June 2026.' })}
          </div>
          <div data-show-when="${whenConsultancy(corporateServices.map((x) => x.slug))}">
            ${textarea({ name: 'change_details', label: 'Details of what needs to be done', rows: 3, hint: 'For example: who is joining or leaving, the new address or name, or the number of shares.' })}
          </div>
          <p class="hint">Please do not send ID numbers or copies of IDs through this form. Once you confirm, we collect them securely.</p>
        </div>

        <div data-show-for="technology-software">
          ${textarea({ name: 'service_needed', label: 'Service needed', required: true, rows: 4, hint: 'For example: early access to an app, a custom web app or a partnership.' })}
        </div>

        <div data-show-for="project">
          ${textarea({ name: 'project_description', label: 'Project or requirement', required: true, rows: 5, hint: 'Scope, what is already in place and what you want delivered. Attach a BOQ, drawings or specification below.' })}
          <div class="grid-2">
            ${input({ name: 'project_sites', label: 'Number of sites or locations', attrs: 'inputmode="numeric"' })}
            ${input({ name: 'project_users', label: 'Number of users, rooms or points', hint: 'If relevant, e.g. for networks or ICT.' })}
          </div>
          ${radios({ name: 'site_visit', legend: 'Is a site visit needed before we quote?', options: ['Yes', 'No', 'Not sure'] })}
          <div data-show-for="connectivity-ict">
            <h3 class="form-subsection">About your site</h3>
            ${checkboxes({ name: 'ict_needs', legend: 'What do you need?', options: ['Internet connection (through a third-party provider)', 'Wi-Fi and wireless coverage', 'Network cabling', 'Routers, switches and access points', 'Computers, printers and accessories', 'UPS and power backup', 'Setup and configuration'] })}
            <div class="grid-2">
              ${select({ name: 'site_type', label: 'Type of site', options: ['Office', 'School', 'Clinic or hospital', 'Shop or warehouse', 'Home', 'Farm or remote site', 'Other'] })}
              ${input({ name: 'current_connection', label: 'Current internet connection', hint: 'Provider and type, e.g. fibre, satellite or none.' })}
              ${input({ name: 'device_count', label: 'Number of devices to connect', attrs: 'inputmode="numeric"' })}
              ${input({ name: 'coverage_area', label: 'Area needing Wi-Fi coverage', hint: 'For example: 3 offices on one floor.' })}
            </div>
          </div>
        </div>

        <div data-show-for="project institutional-contract">
          <h3 class="form-subsection">Contract details</h3>
          <p class="hint">Is this a formal tender, RFQ or RFP with a closing date? Please use the <a href="${L('submit-a-tender/')}">tender form</a>.</p>
          ${radios({ name: 'contract_type', legend: 'Type of requirement', options: ['Once-off', 'Recurring supply or service', 'Framework or term contract'] })}
          <div class="grid-2">
            ${input({ name: 'contract_period', label: 'Contract period or delivery frequency', hint: 'For example: 12 months, monthly deliveries.' })}
            ${input({ name: 'budget', label: 'Budget or estimate', hint: 'If you can share it.' })}
          </div>
        </div>

        <div data-show-for="supply">
          <h2 class="form-section">3. Delivery</h2>
          <div class="grid-2">
            ${input({ name: 'delivery_town', label: 'Delivery town or city', required: true, autocomplete: 'address-level2' })}
            ${input({ name: 'required_by', label: 'Required-by date', type: 'date' })}
            ${textarea({ name: 'delivery_address', label: 'Delivery address', rows: 2, cls: 'span-2', attrs: 'autocomplete="street-address"' })}
          </div>
          ${radios({ name: 'fulfilment', legend: 'Delivery, collection or installation', options: ['Delivery', 'Collection', 'Installation or setup needed', 'Not sure yet'] })}
        </div>

        <div data-show-for="service">
          <h2 class="form-section">3. Location and timing</h2>
          <div class="grid-2">
            ${input({ name: 'service_town', label: 'Your town or city', required: true, autocomplete: 'address-level2' })}
            ${input({ name: 'service_needed_by', label: 'Needed by', type: 'date' })}
          </div>
          ${radios({ name: 'service_mode', legend: 'How would you like to work with us?', options: ['In person', 'Remotely (phone, email or WhatsApp)', 'Either'] })}
        </div>

        <div data-show-for="project">
          <h2 class="form-section">3. Site and timing</h2>
          <div class="grid-2">
            ${input({ name: 'site_town', label: 'Site town or city', required: true, autocomplete: 'address-level2' })}
            ${input({ name: 'project_start', label: 'Preferred start date', type: 'date' })}
            ${input({ name: 'project_completion', label: 'Required completion date', type: 'date' })}
            ${textarea({ name: 'site_address', label: 'Site address', rows: 2, cls: 'span-2', attrs: 'autocomplete="street-address"' })}
          </div>
        </div>

        <h2 class="form-section">4. Attachments and notes</h2>
        ${fileInput({ name: 'attachments', label: 'Attachments', hint: 'BOQ, specification sheet, product photo or RFQ document. PDF, Word, Excel, CSV, JPG or PNG; up to 4 MB in total.' })}
        ${textarea({ name: 'notes', label: 'Anything else we should know?', rows: 4, hint: 'For example: budget, reference number or preferred brands.' })}
        <div class="field">
          <label class="choice" for="f-request_documents"><input type="checkbox" id="f-request_documents" name="request_documents" value="yes"><span>Please include company registration documents with the quotation.</span></label>
        </div>
        ${consent(L, 'I agree that Axisax may use these details to respond to my request.')}`,
      })}
    </div>
    <div class="form-side">
      <div class="info-card">
        <h2>What happens next</h2>
        ${checkList(['We review your request and contact you if anything needs clarifying.', 'We prepare a written quotation or service proposal.', 'The quotation states price, currency, validity, availability and delivery.', 'We proceed only after you confirm.'])}
      </div>
      ${sideContact()}
    </div>
  </div>
</section>`,
};

const vaptQuote = {
  path: 'request-a-vapt-quote/',
  title: 'Request a VAPT Quote',
  description: 'Scope a vulnerability assessment or penetration test with Axisax Technologies. Tell us what to test and we will send a proposal and Rules of Engagement.',
  scripts: ['assets/js/forms.js'],
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Axisax Technologies · Cybersecurity & VAPT',
    title: 'Request a VAPT Quote',
    lead: 'Tell us what you want tested. These questions give us what we need to scope the work, so we can send an accurate proposal, fee and Rules of Engagement.',
    crumbs: [['technologies/', 'Axisax Technologies'], ['technologies/cybersecurity-vapt/', 'Cybersecurity & VAPT'], ['request-a-vapt-quote/', 'Request a VAPT Quote']],
  },
  L,
)}
<section class="section">
  <div class="container form-layout">
    <div>
      <div class="notice notice-info form-intro">
        <h2 class="notice-title">Keep it high level</h2>
        <p><strong>Do not send passwords, credentials, IP addresses, URLs or details of vulnerabilities through this form.</strong> Rough numbers are enough to scope the work. Once an engagement is agreed, we arrange a secure way to exchange technical details.</p>
      </div>
      ${formShell({
        id: 'vapt-form',
        name: 'VAPT scoping request',
        endpoint: site.forms.quote,
        subject: 'New VAPT scoping request – Axisax website',
        submitLabel: 'Request a VAPT Proposal',
        L,
        fields: `
        <h2 class="form-section">1. About your organisation</h2>
        <div class="grid-2">
          ${input({ name: 'organisation', label: 'Organisation name', required: true, autocomplete: 'organization' })}
          ${select({ name: 'sector', label: 'Sector', required: true, options: ['Banking and financial services', 'Insurance and pensions', 'Government or public institution', 'Telecoms or internet provider', 'Healthcare', 'Education', 'NGO / development organisation', 'Retail and e-commerce', 'Mining, energy or utilities', 'Technology or software company', 'Other'] })}
          ${input({ name: 'name', label: 'Contact person', required: true, autocomplete: 'name' })}
          ${input({ name: 'job_title', label: 'Your role or job title', autocomplete: 'organization-title' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', hint: 'A work address helps us verify the request.' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autocomplete: 'tel', hint: 'For example: 0785 170 918' })}
        </div>
        ${radios({ name: 'preferred_contact', legend: 'Preferred way to contact you', options: ['Email', 'Phone call', 'WhatsApp', 'Video call'] })}

        <h2 class="form-section">2. What you need</h2>
        ${radios({ name: 'assessment_type', legend: 'Type of assessment', required: true, options: ['Vulnerability assessment', 'Penetration test (includes vulnerability assessment)', 'Retest of an earlier assessment', 'Not sure – please advise'] })}
        ${checkboxes({ name: 'scope_areas', legend: 'Areas in scope', hint: 'Tick all that apply.', options: ['Websites and web applications', 'APIs', 'Mobile apps', 'External (internet-facing) network', 'Internal network', 'Wireless networks', 'Active Directory', 'Cloud (Microsoft 365, Azure, AWS, GCP)', 'Firewalls and network devices', 'Source-code review', 'Phishing simulation', 'Email security (SPF, DKIM, DMARC)', 'Other'] })}
        ${checkboxes({ name: 'drivers', legend: 'Why are you testing?', options: ['Regulatory or compliance requirement', 'Audit finding', 'Tender or contract requirement', 'Before a system goes live', 'After a security incident', 'Routine or annual testing', 'Customer or partner request'] })}
        ${input({ name: 'standards', label: 'Standards or regulations to align with', hint: 'For example: ISO 27001, PCI DSS, the Cyber and Data Protection Act, or a regulator’s requirements.' })}

        <h2 class="form-section">3. Size of the environment</h2>
        <p class="hint">Approximate numbers are fine. Leave blank anything that is not in scope.</p>
        <div class="grid-2">
          ${input({ name: 'count_web_apps', label: 'Number of web applications', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_apis', label: 'Number of APIs', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_mobile_apps', label: 'Number of mobile apps', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_user_roles', label: 'User roles per application', hint: 'For example: customer, staff, admin = 3.', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_external_ips', label: 'Number of internet-facing IP addresses', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_internal_hosts', label: 'Number of internal servers and hosts', attrs: 'inputmode="numeric"' })}
          ${input({ name: 'count_sites', label: 'Number of offices or sites', attrs: 'inputmode="numeric"' })}
        </div>
        ${radios({ name: 'testing_approach', legend: 'Testing approach', hint: 'Black box: no prior information. Grey box: we get test user accounts. White box: full information, such as architecture or source code.', options: ['Black box', 'Grey box', 'White box', 'Not sure'] })}
        ${radios({ name: 'environment', legend: 'Which environment should we test?', options: ['Production (live)', 'Staging or test', 'Both', 'Not sure'] })}
        ${textarea({ name: 'scope_summary', label: 'What you want tested', required: true, rows: 4, hint: 'High level only, for example: “our customer portal, its mobile API and the head-office network”.' })}

        <h2 class="form-section">4. Timing and logistics</h2>
        <div class="grid-2">
          ${input({ name: 'start_date', label: 'Preferred start date', type: 'date' })}
          ${input({ name: 'report_deadline', label: 'Report needed by', type: 'date' })}
        </div>
        ${radios({ name: 'testing_window', legend: 'When can active testing take place?', options: ['Business hours', 'After hours or weekends', 'Any time', 'To be agreed'] })}
        ${radios({ name: 'location', legend: 'Remote or onsite?', hint: 'Internal network and wireless testing usually need someone onsite.', options: ['Remote', 'Onsite', 'Either / not sure'] })}
        ${radios({ name: 'frequency', legend: 'Once-off or recurring?', options: ['Once-off', 'Quarterly', 'Twice a year', 'Annually', 'Not sure'] })}

        <h2 class="form-section">5. Authorisation and documents</h2>
        ${radios({ name: 'authority', legend: 'Authority to test', required: true, hint: 'Can your organisation authorise testing of these systems? We need written authorisation from the system owner before any testing. Systems hosted by a third party may also need the provider’s approval.', options: ['Yes – we own and run them', 'Partly – some are hosted or run by a third party', 'Not yet – we need to get approval', 'Not sure'] })}
        <div class="grid-2">
          ${input({ name: 'tender_reference', label: 'Tender or RFQ reference' })}
          ${input({ name: 'submission_deadline', label: 'Tender submission deadline', type: 'date' })}
        </div>
        ${fileInput({ name: 'attachments', label: 'Tender, RFQ or scope document', hint: 'PDF, Word, Excel, CSV, JPG or PNG; up to 4 MB in total. No credentials, IP lists or vulnerability details.' })}
        ${textarea({ name: 'notes', label: 'Anything else we should know?', rows: 3, hint: 'For example: budget, fragile or critical systems, or previous test results at a high level.' })}
        <div class="field">
          <label class="choice" for="f-nda_requested"><input type="checkbox" id="f-nda_requested" name="nda_requested" value="yes"><span>Please send us a non-disclosure agreement (NDA) before we share technical details.</span></label>
        </div>
        <div class="field">
          <label class="choice" for="f-request_documents"><input type="checkbox" id="f-request_documents" name="request_documents" value="yes"><span>Please include company registration documents with the proposal.</span></label>
        </div>
        ${consent(L, 'I agree that Axisax may use these details to respond to my request.')}`,
      })}
    </div>
    <div class="form-side">
      <div class="info-card">
        <h2>What happens next</h2>
        ${checkList(['We review your request and may arrange a short call to confirm the scope.', 'If you asked for one, we send an NDA first.', 'We send a written proposal: scope, approach, timeline, deliverables and fee.', 'We agree the Rules of Engagement and get written authorisation.', 'Testing starts only after you sign off.'])}
        <p class="small"><a href="${L('technologies/cybersecurity-vapt/')}">How we run VAPT engagements</a></p>
      </div>
      ${sideContact('Prefer to talk?', 'Hello Axisax, I would like to discuss a VAPT engagement.')}
    </div>
  </div>
</section>`,
};

const tender = {
  path: 'submit-a-tender/',
  title: 'Submit a Tender or RFQ',
  description: 'Invite Axisax to bid. Send your tender, RFQ or RFP with the closing date and requirements, and we will respond with a compliant quotation.',
  scripts: ['assets/js/forms.js'],
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Tenders & contracts',
    title: 'Submit a Tender or RFQ',
    lead: 'Procurement officers and buyers: send us your tender, RFQ or RFP. We will confirm whether we can bid and respond before the closing date.',
    crumbs: [['institutional-contract-supply/', 'Institutional & Contract Supply'], ['submit-a-tender/', 'Submit a Tender or RFQ']],
  },
  L,
)}
<section class="section">
  <div class="container form-layout">
    <div>
      <p class="muted">For security testing (VAPT) tenders, please use the <a href="${L('request-a-vapt-quote/')}">VAPT scoping form</a>.</p>
      ${formShell({
        id: 'tender-form',
        name: 'Tender or RFQ',
        endpoint: site.forms.quote,
        subject: 'New tender or RFQ – Axisax website',
        submitLabel: 'Submit Tender Details',
        L,
        fields: `
        <h2 class="form-section">1. Issuing organisation</h2>
        <div class="grid-2">
          ${input({ name: 'organisation', label: 'Organisation name', required: true, autocomplete: 'organization', hint: 'The organisation issuing the tender.' })}
          ${select({ name: 'customer_type', label: 'Type of organisation', required: true, options: ['Government ministry or department', 'Local authority', 'Parastatal or state enterprise', 'NGO / development organisation', 'School or education institution', 'Healthcare facility', 'Private company', 'Other'] })}
          ${input({ name: 'name', label: 'Contact person', required: true, autocomplete: 'name' })}
          ${input({ name: 'job_title', label: 'Your role or job title', autocomplete: 'organization-title' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autocomplete: 'tel', hint: 'For example: 0785 170 918' })}
        </div>

        <h2 class="form-section">2. Tender details</h2>
        ${radios({ name: 'tender_type', legend: 'Type of invitation', required: true, options: ['Tender', 'Request for quotation (RFQ)', 'Request for proposal (RFP)', 'Expression of interest', 'Supplier prequalification'] })}
        <div class="grid-2">
          ${input({ name: 'tender_reference', label: 'Tender or RFQ reference', required: true })}
          ${input({ name: 'closing_date', label: 'Closing date', type: 'date', required: true })}
          ${input({ name: 'tender_title', label: 'Tender title or description', required: true, cls: 'span-2', hint: 'For example: supply and delivery of cleaning materials for 12 months.' })}
          ${input({ name: 'closing_time', label: 'Closing time', type: 'time' })}
          ${input({ name: 'delivery_location', label: 'Delivery or project location', required: true, autocomplete: 'address-level2' })}
          ${input({ name: 'contract_period', label: 'Contract period', hint: 'For example: once-off, 12 months, 3 years.' })}
          ${input({ name: 'budget', label: 'Budget or estimate', hint: 'If published.' })}
        </div>
        ${checkboxes({ name: 'tender_scope', legend: 'What does it cover?', hint: 'Tick all that apply.', options: ['Office and business supplies', 'Cleaning, hygiene and PPE', 'Medical and healthcare supplies', 'School and education supplies', 'Food and catering supplies', 'Connectivity and ICT equipment', 'Business consultancy or documentation', 'Works or special project', 'Other'] })}
        ${radios({ name: 'submission_method', legend: 'How must bids be submitted?', options: ['Sealed hard copy', 'Email', 'Online e-procurement portal', 'Other'] })}
        ${radios({ name: 'briefing', legend: 'Is there a compulsory briefing or site visit?', options: ['Yes', 'No', 'Not stated'] })}
        <div data-show-when="briefing=Yes">
          ${input({ name: 'briefing_date', label: 'Briefing or site visit date', type: 'date' })}
        </div>

        <h2 class="form-section">3. Requirements</h2>
        ${radios({ name: 'bid_bond', legend: 'Is a bid bond or bid security required?', options: ['Yes', 'No', 'Not stated'] })}
        ${checkboxes({ name: 'required_documents', legend: 'Documents bidders must submit', options: ['Company registration documents', 'Tax clearance (ITF263)', 'PRAZ supplier registration', 'NSSA compliance', 'Bank reference letter', 'Reference letters or past contracts', 'Product samples', 'Other'] })}

        <h2 class="form-section">4. Documents and notes</h2>
        ${fileInput({ name: 'attachments', label: 'Tender document, BOQ or specification', hint: 'PDF, Word, Excel, CSV, JPG or PNG; up to 4 MB in total. Larger files can be emailed after you submit.' })}
        ${textarea({ name: 'notes', label: 'Anything else we should know?', rows: 4, hint: 'For example: clarification deadline, preferred brands or evaluation criteria.' })}
        ${consent(L, 'I agree that Axisax may use these details to respond to this tender.')}`,
      })}
    </div>
    <div class="form-side">
      <div class="info-card">
        <h2>What happens next</h2>
        ${checkList(['We review the tender and confirm whether we will bid.', 'We ask for any clarifications we need.', 'We prepare a compliant quotation or bid with the required documents.', 'We submit it by the stated method before the closing date.'])}
        <p class="small">Please send tenders as early as possible before the closing date. We do not claim approved-supplier status with any organisation unless confirmed in writing.</p>
      </div>
      ${sideContact('Questions about a tender?', 'Hello Axisax, I would like to discuss a tender:')}
    </div>
  </div>
</section>`,
};

const foodsInterest = {
  path: 'foods/register-interest/',
  title: 'Register Interest – Axisax Foods',
  description: 'Register your interest in Axisax Foods Lake Kariba fish and seafood. Tell us what you would buy, roughly how much and where, and we will contact you at launch.',
  scripts: ['assets/js/forms.js'],
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Axisax Foods · Launching soon',
    title: 'Register your interest',
    lead: 'Tell us which products interest you, roughly how much and where. We will contact you when Axisax Foods launches. Registering does not commit you to buy.',
    crumbs: [['foods/', 'Axisax Foods'], ['foods/register-interest/', 'Register Interest']],
  },
  L,
)}
<section class="section">
  <div class="container form-layout">
    <div>
      ${formShell({
        id: 'foods-form',
        name: 'Foods interest',
        endpoint: site.forms.quote,
        subject: 'New Axisax Foods registration of interest – Axisax website',
        submitLabel: 'Register My Interest',
        L,
        fields: `
        <h2 class="form-section">1. About you</h2>
        ${radios({ name: 'buyer_type', legend: 'Type of buyer', required: true, options: ['Household', 'Supermarket or retailer', 'Hotel or lodge', 'Restaurant or food service', 'School or institution', 'Trader or wholesale buyer', 'Other'] })}
        <div class="grid-2">
          ${input({ name: 'name', label: 'Your name', required: true, autocomplete: 'name' })}
          ${input({ name: 'organisation', label: 'Business or organisation name', autocomplete: 'organization' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autocomplete: 'tel', hint: 'For example: 0785 170 918' })}
        </div>
        ${radios({ name: 'preferred_contact', legend: 'How should we tell you about the launch?', options: ['Email', 'WhatsApp', 'Phone call'] })}

        <h2 class="form-section">2. What you are interested in</h2>
        ${checkboxes({ name: 'products', legend: 'Products', options: [...foodProducts, 'Not sure yet'] })}
        <div class="grid-2">
          ${input({ name: 'monthly_quantity', label: 'Rough quantity per month', hint: 'For example: 20 kg, 50 packs, 2 cartons.' })}
          ${input({ name: 'town', label: 'Your town or city', required: true, autocomplete: 'address-level2' })}
        </div>
        ${radios({ name: 'collection', legend: 'Delivery or collection', options: ['Delivery', 'Collection in Binga', 'Either'] })}
        ${textarea({ name: 'notes', label: 'Anything else?', rows: 3, hint: 'For example: preferred pack sizes, storage (frozen or chilled), or questions.' })}
        ${consent(L, 'I agree that Axisax may contact me about Axisax Foods.')}`,
      })}
    </div>
    <div class="form-side">
      <div class="info-card">
        <h2>What happens next</h2>
        ${checkList(['We add you to our launch list.', 'We contact you when products, pack sizes and prices are confirmed.', 'Retailers and bulk buyers get a separate trade price list.'])}
        <p class="small">Products are not yet on sale. <a href="${L('foods/')}">About Axisax Foods</a></p>
      </div>
      ${sideContact('Prefer WhatsApp?', 'Hello Axisax Foods, I would like to register interest in:')}
    </div>
  </div>
</section>`,
};

const supplier = {
  path: 'suppliers-partnerships/',
  title: 'Suppliers & Partnerships',
  description: 'Manufacturers, wholesalers and distributors: share your catalogue, price list, MOQs, lead times and terms with Axisax.',
  scripts: ['assets/js/forms.js'],
  body: (L) => `
${pageHero(
  {
    eyebrow: 'Work with us',
    title: 'Suppliers & Partnerships',
    lead: 'We welcome manufacturers, wholesalers, importers and distributors who can supply our customers reliably. Share your details and catalogue below.',
    crumbs: [['suppliers-partnerships/', 'Suppliers & Partnerships']],
  },
  L,
)}
<section class="section">
  <div class="container form-layout">
    <div>
      ${formShell({
        id: 'supplier-form',
        name: 'Supplier enquiry',
        endpoint: site.forms.supplier,
        subject: 'New supplier enquiry – Axisax website',
        submitLabel: 'Submit Supplier Details',
        L,
        fields: `
        <h2 class="form-section">1. Company details</h2>
        <div class="grid-2">
          ${input({ name: 'company', label: 'Company name', required: true, autocomplete: 'organization' })}
          ${input({ name: 'name', label: 'Contact person', required: true, autocomplete: 'name' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, autocomplete: 'tel' })}
          ${input({ name: 'website', label: 'Website', type: 'url', autocomplete: 'url', hint: 'Include https://' })}
          ${input({ name: 'location', label: 'Town and country', autocomplete: 'address-level2' })}
        </div>

        <h2 class="form-section">2. What you supply</h2>
        ${checkboxes({ name: 'categories', legend: 'Product categories supplied', options: [...publishedCategories().map((c) => c.name), 'ICT & connectivity equipment', 'Other'] })}
        ${input({ name: 'brands', label: 'Brands supplied' })}
        ${select({ name: 'supplier_status', label: 'Your status', required: true, options: ['Manufacturer', 'Distributor', 'Wholesaler', 'Importer', 'Retailer', 'Service provider', 'Other'], hint: 'If you are an authorised distributor for a brand, please attach evidence below.' })}

        <h2 class="form-section">3. Commercial terms</h2>
        <div class="grid-2">
          ${input({ name: 'moq', label: 'Minimum order quantity (MOQ)' })}
          ${input({ name: 'pack_size', label: 'Pack / carton size' })}
          ${select({ name: 'stock_status', label: 'Stock status', options: ['Stock held in Zimbabwe', 'Stock held outside Zimbabwe', 'Made or imported to order', 'Mixed'] })}
          ${input({ name: 'lead_time', label: 'Typical lead time' })}
          ${input({ name: 'delivery_area', label: 'Delivery area' })}
          ${select({ name: 'export_capability', label: 'Can you deliver into Zimbabwe from outside the country?', options: ['Yes', 'No', 'Not applicable (based in Zimbabwe)'] })}
          ${input({ name: 'payment_terms', label: 'Payment terms' })}
          ${input({ name: 'quote_validity', label: 'Quotation / price list validity' })}
        </div>

        <h2 class="form-section">4. Documents</h2>
        ${fileInput({ name: 'catalogue', label: 'Catalogue and wholesale price list', hint: 'PDF, Word, Excel, CSV, JPG or PNG; up to 4 MB in total across all attachments.' })}
        ${fileInput({ name: 'quality_documents', label: 'Quality, regulatory or authorisation documents', hint: 'For example: certificates, registrations or distributor authorisation letters.' })}
        ${textarea({ name: 'message', label: 'Message', rows: 4 })}
        ${consent(L, 'I agree that Axisax may store and use these details to assess and contact my company about supply opportunities.')}`,
      })}
    </div>
    <div class="form-side">
      <div class="info-card">
        <h2>What we look for</h2>
        ${checkList(['Clear product specifications and pack sizes', 'Current, dated price lists', 'Reliable lead times and delivery areas', 'Relevant quality and regulatory documents', 'Permission before we use your product images or logos'])}
        <p class="small">Submitting your details does not create a supply agreement. We contact suppliers as customer requirements arise.</p>
      </div>
      ${sideContact('Questions?')}
    </div>
  </div>
</section>`,
};

const contact = {
  path: 'contact/',
  title: 'Contact Axisax – Phone, WhatsApp & Email',
  description: `Contact AXISAX INVESTMENTS (PRIVATE) LIMITED in Binga, Zimbabwe. Phone ${site.contact.phoneDisplay}, email ${site.contact.email}, WhatsApp or our enquiry form.`,
  scripts: ['assets/js/forms.js'],
  body: (L) => {
    const k = site.contact;
    const wa = whatsappLink();
    return `
${pageHero({ eyebrow: 'Get in touch', title: 'Contact Axisax', lead: 'Questions, requirements or partnership ideas – we would like to hear from you.', crumbs: [['contact/', 'Contact']] }, L)}
<section class="section">
  <div class="container form-layout">
    <div class="form-side form-side-first">
      <div class="info-card">
        <h2>Contact details</h2>
        <ul class="contact-list">
          <li>${icon('phone')}<span><strong>Phone</strong><a href="tel:${k.phoneIntl}">${esc(k.phoneDisplay)}</a></span></li>
          ${wa ? `<li>${icon('chat')}<span><strong>WhatsApp</strong><a href="${wa}" rel="noopener">${esc(k.phoneDisplay)}</a></span></li>` : ''}
          <li>${icon('mail')}<span><strong>Email</strong><a href="mailto:${k.email}">${esc(k.email)}</a></span></li>
          <li>${icon('pin')}<span><strong>Registered address</strong>${site.company.address.map(esc).join(', ')}${site.seo.googleProfileUrl ? `<br><a href="${esc(site.seo.googleProfileUrl)}" rel="noopener">View on Google Maps</a>` : ''}</span></li>
          <li>${icon('building')}<span><strong>Service area</strong>${esc(k.serviceArea)}</span></li>
          ${k.hours ? `<li>${icon('clock')}<span><strong>Business hours</strong>${esc(k.hours)}</span></li>` : ''}
        </ul>
        ${k.responseTime ? `<p class="small">We aim to respond ${esc(k.responseTime)}.</p>` : ''}
      </div>
      ${site.seo.googleReviewUrl ? `<div class="info-card">
        <h2>Worked with us?</h2>
        <p>We would value your feedback. A short Google review helps other customers find and trust Axisax.</p>
        <a class="btn btn-secondary btn-block" href="${esc(site.seo.googleReviewUrl)}" rel="noopener">Review Us on Google</a>
      </div>` : ''}
      <div class="info-card">
        <h2>Looking for a quotation?</h2>
        <p>The quote form lets you add items, quantities and attachments.</p>
        <a class="btn btn-primary btn-block" href="${L('request-a-quote/')}">Request a Quote</a>
      </div>
    </div>
    <div>
      <h2>Send us a message</h2>
      ${formShell({
        id: 'contact-form',
        name: 'Contact',
        endpoint: site.forms.contact,
        subject: 'New contact message – Axisax website',
        submitLabel: 'Send Message',
        L,
        fields: `
        <div class="grid-2">
          ${input({ name: 'name', label: 'Your name', required: true, autocomplete: 'name' })}
          ${input({ name: 'organisation', label: 'Organisation', autocomplete: 'organization' })}
          ${input({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}
          ${input({ name: 'phone', label: 'Phone / WhatsApp', type: 'tel', autocomplete: 'tel' })}
        </div>
        ${select({ name: 'topic', label: 'Topic', required: true, options: ['General question', 'Quotation follow-up', 'Business consultancy', 'Connectivity & ICT', 'Supplier or partnership', 'Privacy request', 'Other'] })}
        ${textarea({ name: 'message', label: 'Message', required: true, rows: 6 })}
        ${consent(L, 'I agree that Axisax may use these details to respond to my message.')}`,
      })}
    </div>
  </div>
</section>`;
  },
};

const thanks = {
  path: 'thank-you/',
  noindex: true,
  title: 'Thank you',
  description: 'Your enquiry has been sent to Axisax.',
  body: (L) => `
${pageHero({ eyebrow: 'Enquiry sent', title: 'Thank you – your enquiry has been sent', lead: 'We have received your details and will contact you using the information you provided.' }, L)}
<section class="section">
  <div class="container narrow">
    <div class="hero-actions">
      <a class="btn btn-primary btn-lg" href="${L()}">Back to the homepage</a>
      <a class="btn btn-secondary btn-lg" href="${L('product-categories/')}">Browse categories</a>
    </div>
  </div>
</section>`,
};

export default [quote, vaptQuote, tender, foodsInterest, supplier, contact, thanks];
