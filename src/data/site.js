// Central company and site configuration.
// Check every value against company records before publishing (Blueprint §10).

function withSlash(u) {
  return u.endsWith('/') ? u : u + '/';
}

export const site = {
  // Public URL where the site is hosted, ending in '/'. Used for canonical
  // links, the sitemap and the 404 page. Set it to the company domain once
  // registered, or override per build with the SITE_URL environment variable
  // (e.g. as a build variable in the Cloudflare settings).
  url: withSlash((typeof process !== 'undefined' && process.env.SITE_URL) || 'https://www.axisaxinvestments.co.zw/'),

  company: {
    legalName: 'AXISAX INVESTMENTS (PRIVATE) LIMITED',
    shortName: 'Axisax',
    number: '50006A0872025',
    incorporated: '9 July 2025',
    address: ['Stand Number 170', 'Binga Business Centre', 'Binga', 'Zimbabwe'],
    tagline: 'Supplies. Services. Solutions.',
    supportingLine: 'One Company. Multiple Solutions.',
    description:
      'AXISAX INVESTMENTS (PRIVATE) LIMITED is a Zimbabwean supplier and service provider delivering general supplies, business services, institutional supply and project solutions to businesses, organisations and individuals.',
  },

  contact: {
    email: 'bkamurendo.work1@gmail.com',
    phoneDisplay: '0785 170 918',
    phoneIntl: '+263785170918',
    // Set to '' to hide WhatsApp links if the number is not WhatsApp-enabled.
    whatsapp: '263785170918',
    // Add confirmed business hours, e.g. 'Monday to Friday, 08:00–17:00'.
    // Left empty so the site does not publish unconfirmed hours.
    hours: '',
    serviceArea: 'Binga and customers across Zimbabwe, subject to delivery arrangements confirmed per quotation',
    responseTime: '', // e.g. 'within one business day' once confirmed
  },

  // Form delivery endpoints. By default forms go through FormSubmit
  // (https://formsubmit.co), which emails each submission to the address below
  // and needs no account: the first submission sends an "Activate Form" email
  // to that inbox, and nothing is delivered until the link in it is clicked.
  // Any other endpoint that accepts multipart POSTs (e.g. Formspree) also works.
  // An empty endpoint makes the form tell visitors plainly that nothing was
  // sent and offer email/WhatsApp instead. The site never claims an enquiry
  // was submitted unless the endpoint confirms success (Blueprint §8).
  forms: {
    // Primary: the site's own handler (cloudflare/enquiry.js), which
    // sends branded emails via Resend. Until RESEND_API_KEY is set in Cloudflare
    // it reports "not configured" and the forms fall back to FormSubmit below.
    primary: '/api/enquiry',
    quote: 'https://formsubmit.co/ajax/bkamurendo.work1@gmail.com',
    supplier: 'https://formsubmit.co/ajax/bkamurendo.work1@gmail.com',
    contact: 'https://formsubmit.co/ajax/bkamurendo.work1@gmail.com',
  },

  // Search and social. Leave a value empty to leave it out.
  seo: {
    // Region of the registered address, used in search-engine business data.
    region: 'Matabeleland North',
    // Verification codes from Google Search Console and Bing Webmaster Tools
    // (the content="..." value of the HTML-tag method), e.g. 'abc123...'.
    googleVerification: '',
    bingVerification: '',
    // Full addresses of the company's official profiles, e.g.
    // 'https://www.linkedin.com/company/axisax', 'https://www.facebook.com/axisax'.
    // Search engines use these to link the profiles to the website.
    profiles: [],
    // Google Business Profile. The review link is shown on the Contact page
    // and in the footer. Add the profile's "Share" link (https://maps.app.goo.gl/...)
    // to link the address to Google Maps and the profile to this website.
    googleReviewUrl: 'https://g.page/r/CTScRkk6iECTEBI/review',
    googleProfileUrl: 'https://maps.app.goo.gl/UjxCZKC5QfzDRE5NA',
  },

  // Optional service lines. Blueprint §5 and §16: publish only once confirmed.
  features: {
    constructionProperty: false,
  },
};
