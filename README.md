# AXISAX INVESTMENTS (PRIVATE) LIMITED — Website

Corporate website for Axisax, a Zimbabwean supplier and service provider across general supplies, institutional supply, specialist services and procurement. **Supplies. Services. Solutions.**

Built from the *Website Concept, Business Positioning & Development Blueprint* (revised edition: Axisax is presented as the company customers buy goods from and engage for services; procurement and sourcing are capabilities, not the whole identity). It is a fast, mobile-first static site with no runtime dependencies, so it can be hosted almost anywhere.

## Quick start

Requires Node.js 18 or later. There is nothing to install.

```bash
npm run serve   # build and preview at http://localhost:8080/
npm run build   # build the site into dist/
npm run check   # build, then check for broken links, duplicate ids and unlabelled form fields
```

Upload the contents of `dist/` to any web host, or let the included GitHub Actions workflow publish it to GitHub Pages (see Deployment).

## What's included

| Page | Path |
| --- | --- |
| Home | `/` |
| About Axisax | `/about/` |
| Product Supply | `/products-supply/` |
| Product Categories (index + 13 category pages) | `/product-categories/…` |
| Business Consultancy | `/business-consultancy/` |
| Connectivity & ICT | `/connectivity-ict/` |
| Institutional & Contract Supply | `/institutional-contract-supply/` |
| Special Projects | `/special-projects/` |
| Axisax Technologies (division) | `/technologies/` |
| Cybersecurity & VAPT | `/technologies/cybersecurity-vapt/` |
| Axisax Foods (division) | `/foods/` |
| Construction & Property Services (**off by default**) | `/construction-property-services/` |
| Suppliers & Partnerships (supplier form) | `/suppliers-partnerships/` |
| Request a Quote (RFQ form) | `/request-a-quote/` |
| Request a VAPT Quote (security scoping form) | `/request-a-vapt-quote/` |
| Submit a Tender or RFQ (tender form) | `/submit-a-tender/` |
| Axisax Foods register-interest form | `/foods/register-interest/` |
| Contact (contact form) | `/contact/` |
| Privacy Notice, Terms & Conditions | `/privacy-notice/`, `/terms-and-conditions/` |
| Thank-you page, 404 page, `sitemap.xml`, `robots.txt` | |

Old addresses (`/general-supplies-procurement/`, `/institutional-project-procurement/`) redirect to their replacements on Netlify.

Features: responsive layout and mobile menu, keyboard and screen-reader support, skip link, accessible form errors, SEO titles and descriptions, canonical URLs, Organization and FAQ structured data, and a print stylesheet. Category links pre-select the category on the quote form (e.g. `/request-a-quote/?category=cleaning-hygiene`), and the RFQ form supports up to 20 line items plus attachments. The quote form changes its questions to suit the category: product supply (items and delivery), services (business consultancy, software), projects (special projects, connectivity & ICT, construction) and contract or tender details (institutional supply and projects). The groups are set in `CATEGORY_GROUPS` in `src/pages/forms.js`. Business Consultancy asks follow-up questions for the service chosen (e.g. proposed names for a company registration), and Connectivity & ICT adds a short site survey; sections use `data-show-for` (category) and `data-show-when` (another answer). Security testing has its own scoping form at `/request-a-vapt-quote/`, formal tenders go to `/submit-a-tender/`, and Axisax Foods uses `/foods/register-interest/`; old `?category=cybersecurity-vapt` and `?category=foods` links redirect to them.

## Where to edit things

| To change… | Edit |
| --- | --- |
| Company details, phone, email, WhatsApp, hours, site URL, form endpoints, optional service lines | `src/data/site.js` |
| Product categories (names, items, hide/show, featured on home) | `src/data/categories.js` |
| Page wording | `src/pages/*.js` |
| Header, footer, shared blocks | `src/lib/layout.js` |
| Colours, fonts, spacing | `src/assets/css/styles.css` (brand colours are at the top: navy `#1F2A44`, gold `#C9A227`) |
| Logos and icons | Originals in `brand/` (not published). Web copies in `src/assets/img/` |

Run `npm run check` after editing.

## Search engines (SEO)

Every page has a search-friendly title and description (checked by `npm run check`), a canonical link and, where it shows breadcrumbs, matching breadcrumb data. The home page describes the business (address, phone, area served) and service pages describe their services, so search engines can show richer results. The Netlify address redirects to the main domain, so only one copy is indexed.

Settings are in `seo` in `src/data/site.js`:
- Google Search Console is verified with the file `src/root/google6fc083dcbe7ce6f5.html`, served at the site root. Keep it, or verification is lost. Files in `src/root/` are copied to the site root unchanged.
- `googleVerification` / `bingVerification`: paste the code from Google Search Console or Bing Webmaster Tools (HTML-tag method), deploy, then click Verify and submit `sitemap.xml`.
- `profiles`: the full addresses of official LinkedIn, Facebook or other profiles.
- `region`: the province of the registered address.
- `googleReviewUrl` / `googleProfileUrl`: the Google Business Profile review link (shown on the Contact page and in the footer) and its Share link (links the address to Google Maps and tells search engines the profile belongs to this website).

## Guides

Articles live in `src/pages/guides.js` at `/guides/…`. A guide with `published: false` is a draft: it can be read on a preview, but it is hidden from search engines, the sitemap, the guides list and the footer, and it shows a "facts to confirm" box. To publish one, check each item in its `confirm` list, edit the text if needed, update `reviewed` to today's date and set `published: true`. The guides page and footer link appear once at least one guide is published.

## Photos

The site uses free stock photos from [Unsplash](https://unsplash.com/license) (free for commercial use, no credit required) until Axisax's own photos are ready. Every photo, with its description for screen readers, is listed in `src/data/photos.js`; the files are in `src/assets/img/photos/`.

**To use your own photo:** crop it to landscape 3:2, save it as WebP at 800 and 480 pixels wide (and 1600 for the home banner and the sourcing banner) with the same file names, e.g. `cleaning-hygiene-800.webp` and `cleaning-hygiene-480.webp`, and update its description in `src/data/photos.js`. `node scripts/fetch-photos.mjs` downloads any stock photo that is missing and never overwrites existing files.

## Traffic

- **Visitors and pages:** Cloudflare dashboard → **Analytics & Logs → Web Analytics** (no cookies).
- **Searches that find the site:** [Google Search Console](https://search.google.com/search-console). Submit `https://www.axisaxinvestments.co.zw/sitemap.xml` under **Sitemaps** once.
- **Enquiry clicks:** the site counts clicks on WhatsApp, Call, Email and quotation links, and sent forms (`assets/js/main.js` → `/api/event` in `cloudflare/worker.js`). It records only the action, the page, the form name and the visitor's country: no cookies, nothing that identifies anyone. To see them: **Workers & Pages → axisax-investments-pvt-ltd-website → Observability** (Logs), filter on `event` = `axisax_click`, then count grouped by `action` (or by `page` to see which pages bring enquiries). Workers Logs keep events for 3 days on the free plan (7 on paid), so note the weekly totals.

Actions: `whatsapp`, `call`, `email`, `quote_link` (a link to a quotation, VAPT or tender form), `form_sent` (`form` says which form; `FormSubmit` means a form with attachments).

## Forms and enquiry emails

Enquiries are handled by the site's own enquiry handler, `server/enquiry.mjs`, served at `/api/enquiry` on both hosts: by `cloudflare/worker.js` on Cloudflare and by `netlify/functions/enquiry.mjs` on Netlify. It sends **branded Axisax emails** through [Resend](https://resend.com):

- **To Axisax** (`MAIL_TO`, default bkamurendo.work1@gmail.com): a branded notification with a reference number, the customer's details, an items table, any attachments, and Reply and WhatsApp buttons. Replying goes straight to the customer.
- **To the customer:** a short branded confirmation with the same reference number. It never repeats what they typed, so the form can't be used to send spam to other people.

The email designs are in `server/email-templates.mjs`. Run `npm test` to check the handler; set `PREVIEW_DIR=some/folder` to also save the rendered emails.

**Fallback:** until `RESEND_API_KEY` is set, the handler reports "not configured" and the forms automatically use FormSubmit instead (already activated for www.axisaxinvestments.co.zw), so enquiries keep arriving. The site only says an enquiry was sent once a service confirms it (Blueprint §8). If sending fails, the visitor sees the reason and is offered pre-filled email and WhatsApp messages.

### Turning on branded emails (one-off setup)

1. **Create a free Resend account** at resend.com.
2. **Add the domain:** in Resend, go to **Domains → Add domain** and enter `axisaxinvestments.co.zw`.
3. **Add the DNS records** Resend shows (usually an MX and a TXT record on `send`, and a DKIM TXT record on `resend._domainkey`). The domain's DNS is on Cloudflare, so Resend can usually add them for you (**Auto configure**); otherwise add each one in Cloudflare under **DNS → Records**, with the proxy off (DNS only). Then click **Verify** in Resend; it can take a few minutes to a few hours.
4. **Create an API key:** in Resend, go to **API Keys → Create API key**, with sending access.
5. **Add it to the host.** On Cloudflare (the live site): **Workers & Pages → axisax-investments-pvt-ltd-website → Settings → Variables and Secrets → Add**, type **Secret**, name `RESEND_API_KEY`. On Netlify: **Site configuration → Environment variables**. Optional variables (plain text on Cloudflare):
   - `MAIL_TO`: where enquiries go (default bkamurendo.work1@gmail.com);
   - `MAIL_FROM`: the sender (default `Axisax Website <enquiries@axisaxinvestments.co.zw>`);
   - `SEND_CONFIRMATION=false`: turns off customer confirmations.
6. **Test:** Cloudflare applies the secret straight away (on Netlify, go to **Deploys → Trigger deploy**). Then send a test from each form, including one with an attachment.

Spam protection: a hidden honeypot field, an origin check (only the Axisax site may post), and limits on file types and sizes (PDF, Word, Excel, CSV, JPG, PNG; 4 MB in total).

## Deployment (no GitHub Actions needed)

**Branches and publishing**
- `main` is the live site. Set Netlify's **production branch** to `main` under *Site configuration → Build & deploy → Branches and deploy contexts*.
- Work happens on a separate branch (currently `claude/new-session-wktxl9`). With **branch deploys** turned on, Netlify publishes it to a preview address such as `https://claude-new-session-wktxl9--axisaxinvestments.netlify.app`, so changes can be checked before going live. Merging into `main` publishes them.
- Netlify runs `npm run verify` (build, checks and tests) on every deploy. If anything fails, the previous version stays live.

**Live site:** https://www.axisaxinvestments.co.zw/ (Cloudflare Workers, Option A below; DNS also on Cloudflare). `www.axisaxinvestments.co.zw` and `axisaxinvestments.co.zw` are attached to the Worker under **Settings → Domains & Routes**, and the address without www redirects to www. Cloudflare rebuilds and republishes automatically whenever `main` changes: `main` is the production branch under the Worker's **Settings → Build → Branch control**, and other branches and pull requests are built as previews only. The earlier Netlify copy is still reachable at https://axisaxinvestments.netlify.app/, which redirects to the live domain.

A domain is only the address. The site also needs a host. Pick one of these:

**Option A: Cloudflare (recommended, free).** The repository includes `wrangler.jsonc`, so Cloudflare's Workers setup works as-is: connect this repository, set the build command to `npm run verify`, keep the deploy command `npx wrangler deploy`, and set the production branch to `main` (under Advanced settings). Then attach `www.axisaxinvestments.co.zw` and `axisaxinvestments.co.zw` under the project's **Settings → Domains & Routes** (delete any existing DNS records for those names first). A small script, `cloudflare/worker.js`, runs for page addresses (not `/assets/*`): it redirects the address without www to www, serves the enquiry handler at `/api/enquiry` (see Forms above; set `RESEND_API_KEY` under **Settings → Variables and Secrets**), and serves the Google verification file at its exact address, which Cloudflare would otherwise redirect. Everything else is served as static files.

The older Cloudflare Pages flow also works: It builds on Cloudflare's servers, so it doesn't use GitHub Actions.
1. Create a free Cloudflare account and go to *Workers & Pages → Create → Pages → Connect to Git*. Choose this repository.
2. Set the build command to `npm run build` and the output directory to `dist`. Add the environment variable `SITE_URL` = `https://www.yourdomain.co.zw/`.
3. Under *Custom domains*, add your domain and follow the DNS instructions.
Every change merged to the production branch republishes the site automatically.

**Option B: Netlify (free).** *Add new site → Import from GitHub*, choose this repository, and the settings are read from `netlify.toml`. Set `SITE_URL` under *Environment variables*, then add your domain under *Domain management*.

**Option C: Ordinary web hosting (cPanel / Apache)**, e.g. hosting bought together with a `.co.zw` domain:
1. Set `url` in `src/data/site.js` to your domain, or run `SITE_URL=https://www.yourdomain.co.zw/ npm run package`.
2. Run `npm run package`, which creates `axisax-website.zip`.
3. In cPanel *File Manager*, upload the zip to `public_html`, then *Extract* it. The included `.htaccess` sets the 404 page and forces HTTPS, so turn on the free SSL certificate (AutoSSL / Let's Encrypt) in cPanel.
Repeat steps 2–3 after each change.

**GitHub Pages:** `.github/workflows/deploy.yml` is set to manual-only while Actions is unavailable on this account. Re-enable the `push` trigger to publish automatically again.

After moving to a new address, activate FormSubmit again from the live site (see Forms).

## Decisions to confirm before launch (Blueprint §15–16)

The site is written to avoid unverified claims, but these items still need the company's confirmation:

- [ ] **Registration details:** check the company number, incorporation date (9 July 2025) and registered address against company records.
- [ ] **Launch divisions and categories:** set `published: false` in `src/data/categories.js` for any category Axisax is not ready to support.
- [ ] **Construction & Property Services:** off by default. Set `features.constructionProperty: true` only if the service is genuinely offered.
- [ ] **Connectivity & ICT:** the page makes no reseller or authorised-provider claims (for example for Starlink). Add one only with written authorisation.
- [ ] **Business consultancy scope:** confirm which PRAZ, ZIMRA and NSSA tasks Axisax performs directly.
- [ ] **WhatsApp:** confirm 0785 170 918 uses WhatsApp, or set `contact.whatsapp` to `''`.
- [ ] **Business hours and response time:** add to `contact.hours` and `contact.responseTime`. They stay hidden until set.
- [ ] **Photography:** none is used. Add only genuine, licensed images that don't suggest stock, warehouses or facilities Axisax doesn't have.
- [ ] **Privacy Notice and Terms:** review the drafts against the company's actual quotation, payment, delivery, returns and warranty rules, and get advice where needed.
- [ ] **Company email domain:** move from Gmail to a company-domain address with SPF, DKIM and DMARC when practical.
- [ ] **Divisions:** the VAPT page uses Axisax’s own copy (Axisax VAPT Master Toolkit). Add accreditations (CREST, PCI ASV, ISO), insurance and team certifications only once confirmed held; add app names to the Software & Apps section of `/technologies/` as they launch, and add a description of what Axisax Foods offers (`src/pages/divisions.js`).
- [ ] **Forms:** activate FormSubmit and test all three forms on the live site (see Forms).
- [ ] **Analytics:** add a privacy-friendly analytics tool if wanted, and update the Privacy Notice to match.

## Future growth

The data is kept separate from the templates so the site can grow into a procurement portal. Categories are ready to take a `products` list for future product pages (description, specifications, unit of measure, pack basis, and a price only when current and approved). Later releases can add a CRM, catalogue, quotations and order tracking (Blueprint §13) without a redesign.
