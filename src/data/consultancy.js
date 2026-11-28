// Axisax Consultancy services. Used by the Business Consultancy page and by
// the quote form's "Consultancy service" question, so both stay in step.
// `slug` is used in links (request-a-quote/?category=business-consultancy&service=<slug>)
// and by the form's follow-up questions, so change it only with care.

export const registrationServices = [
  { slug: 'company-registration', icon: 'file', name: 'Company Registration (PBC & Private Limited)', desc: 'Name search, incorporation documents and lodging for a private business corporation (PBC) or a private limited company.' },
  { slug: 'shelf-company', icon: 'briefcase', name: 'Shelf Companies (Ready-Made)', desc: 'Already-registered companies ready to take over, with the transfer documentation prepared for you.' },
  { slug: 'voluntary-organisation', icon: 'users', name: 'Voluntary Organisation Registration', desc: 'Preparing and lodging the documents needed to register a voluntary organisation.' },
  { slug: 'cooperative', icon: 'users', name: 'Cooperative Registration', desc: 'Preparing and lodging the registration documents for a cooperative.' },
  { slug: 'zimra-registration', icon: 'scale', name: 'ZIMRA Registrations', desc: 'Tax registrations with the Zimbabwe Revenue Authority (ZIMRA), with the forms and supporting documents prepared.' },
  { slug: 'tax-clearance', icon: 'checkCircle', name: 'Tax Clearance Registration & Renewal', desc: 'Applying for a new tax clearance (ITF263) or renewing an existing one, which many tenders and contracts require.' },
  { slug: 'praz', icon: 'clipboard', name: 'PRAZ Registration', desc: 'Supplier registration with the Procurement Regulatory Authority of Zimbabwe, so you can bid for public tenders.' },
  { slug: 'nssa', icon: 'building', name: 'NSSA Registration', desc: 'Employer registration with the National Social Security Authority.' },
  { slug: 'tax-returns', icon: 'file', name: 'Tax Returns Preparation & Submission', desc: 'Preparing and submitting tax returns from the records you provide.' },
  { slug: 'annual-returns', icon: 'layers', name: 'Company Annual Returns', desc: 'Preparing and filing annual returns to keep your company in good standing.' },
  { slug: 're-registration', icon: 'clipboard', name: 'Company Re-Registration', desc: 'Re-registering an existing company with the Companies Registry, with the documents prepared and lodged.' },
];

export const corporateServices = [
  { slug: 'change-directors', name: 'Change of Directors & Secretary' },
  { slug: 'change-address', name: 'Change of Company Address' },
  { slug: 'name-change', name: 'Company Name Change' },
  { slug: 'beneficial-ownership', name: 'Beneficial Ownership Amendments' },
  { slug: 'share-transfer', name: 'Share Transfers' },
  { slug: 'share-capital', name: 'Increase of Share Capital' },
  { slug: 'share-allotment', name: 'Further Allotment of Shares' },
  { slug: 'general-compliance', name: 'General Company Compliance Services' },
];

export const consultancyQuotePath = (slug) => `request-a-quote/?category=business-consultancy&service=${slug}`;
