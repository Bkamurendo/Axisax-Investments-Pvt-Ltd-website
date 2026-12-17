// Photos used across the site. Stock photos from Unsplash (https://unsplash.com/license:
// free for commercial use, no credit required) stand in until Axisax's own
// photos are ready.
//
// To replace a photo with your own: save it in src/assets/img/photos/ as
// <key>-800.webp and <key>-480.webp (3:2, landscape), and for the banners
// also <key>-1600.webp, then update its alt text below. scripts/fetch-photos.mjs
// re-downloads the stock versions.
//
// `id` is the Unsplash photo id (https://images.unsplash.com/photo-<id>).
// `wide: true` also makes a 1600px version for full-width banners.

export const photos = {
  // Home and About
  hero: { id: '1553413077-190dd305871c', wide: true, alt: 'Long aisle of warehouse shelving stacked with boxed stock' },
  team: { id: '1531482615713-2afd69097998', alt: 'Two colleagues working together at a computer' },
  delivery: { id: '1566576721346-d4a3b4eaeb55', alt: 'A boxed order being handed over to a customer' },
  planning: { id: '1454165804606-c3d57bc86b40', alt: 'Two people reviewing documents and figures at a desk' },
  logistics: { id: '1565793298595-6a879b1d9492', wide: true, alt: 'Delivery trucks parked in a loading yard, seen from above' },

  // Product categories (keys match the category slugs in categories.js)
  'medical-healthcare-supplies': { id: '1584634731339-252c581abfc5', alt: 'Surgical face masks' },
  'business-office-retail-consumables': { id: '1497032628192-86f99bcd76bc', alt: 'Notebook, pens and office equipment on a desk' },
  'cleaning-hygiene': { id: '1581578731548-c64695cc6952', alt: 'A cleaner in gloves and a mask cleaning a window' },
  'ppe-safety-workwear': { id: '1589939705384-5185137a7f0f', alt: 'A worker wearing a face shield, gloves and safety workwear' },
  'school-education-supplies': { id: '1503676260728-1c00da094a0b', alt: 'Books, pencils and alphabet blocks' },
  'packaging-commercial-supplies': { id: '1607166452427-7e4477079cb9', alt: 'A plain cardboard packaging box' },
  'electrical-lighting': { id: '1621905251189-08b45d6a269e', alt: 'An electrician in a hard hat working on an electrical board' },
  'hardware-tools-maintenance': { id: '1530124566582-a618bc2615dc', alt: 'Rows of hand tools including pliers and spanners' },
  'agriculture-farm-supplies': { id: '1625246333195-78d9c38ad449', alt: 'Young maize plants growing in a field' },
  'catering-hospitality': { id: '1555396273-367ea4eb4db5', alt: 'A restaurant dining area with tables and seating' },
  'security-safety': { id: '1557597774-9d273605dfa9', alt: 'Security cameras mounted on a wall' },
  'household-general-consumer-products': { id: '1556228453-efd6c1ff04f6', alt: 'A furnished living room' },
  'promotional-corporate-supplies': { id: '1523381210434-271e8be1f52b', alt: 'Plain t-shirts on hangers, ready for branding' },

  // Services and divisions
  'connectivity-ict': { id: '1544197150-b99a580bb7a8', alt: 'Network cables connected to a patch panel' },
  'institutional-contract-supply': { id: '1586528116311-ad8dd3c8310d', alt: 'A warehouse with stock on shelving and pallets' },
  'special-projects': { id: '1504307651254-35680f356dfd', alt: 'Workers in safety gear on a project site' },
  technologies: { id: '1573164713988-8665fc963095', alt: 'An IT professional with a laptop in a server room' },
  'business-consultancy': { id: '1450101499163-c8848c66ca85', alt: 'A person signing business documents' },
  foods: { id: '1498654200943-1088dd4438ae', alt: 'Fresh whole fish' },
};

// <img> markup for a photo. `sizes` describes the rendered width.
export function photo(L, key, { sizes = '(min-width: 900px) 380px, 100vw', cls = '', eager = false, wide = false, alt } = {}) {
  const p = photos[key];
  if (!p) return '';
  const src = (w) => L(`assets/img/photos/${key}-${w}.webp`);
  const widths = wide && p.wide ? [480, 800, 1600] : [480, 800];
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(800)}" srcset="${widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="800" height="533" alt="${alt ?? p.alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
