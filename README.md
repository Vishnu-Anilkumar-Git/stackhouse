# Stackhouse — portfolio and SEO site

A mobile-first website for **Stackhouse**, a web design and development business
in Kochi, Kerala that serves clients across India. Plain HTML, CSS and
JavaScript. No build step and no libraries.

The site has a home page, five service pages, one all-India page, four area pages
and a 404 page. All share one `styles.css` and one `script.js`.

## The website address: one value

The site address lives in one place in the code and one place in this file.
Change it in both when the domain changes.

```
BASE_URL = https://stackhouse.vishnuanilkumar.in
```

No trailing slash. In the code it is `CONFIG.BASE_URL` at the top of
`script.js`. The HTML pages also hold the full address in their canonical,
Open Graph, Twitter and JSON-LD tags, so search and replace the old address
there too. See the domain switch section below.

## Files

```
index.html                          Home page, work, pricing, contact, schema
website-design-india.html           Service page for all of India
website-design-kochi.html           Service page
ecommerce-website-kochi.html        Service page
whatsapp-website-integration.html   Service page
local-seo-kochi.html                Service page
website-maintenance-kochi.html      Service page
website-design-edappally.html       Area page
website-design-kakkanad.html        Area page
website-design-aluva.html           Area page
website-design-thrippunithura.html  Area page
404.html                            Page not found (noindex)
styles.css                          Design, light/dark theme, responsive layout
script.js                           CONFIG, menu, filter, form, animations
sitemap.xml                         All 11 indexable pages
robots.txt                          Allows crawling, points to the sitemap
logo.svg                            Original logo you supplied (do not edit)
assets/logo.svg                     Full logo, used by the JSON-LD logo field
assets/logo-mark.svg                Logo tile in the header and footer
assets/favicon.svg                  Browser icon, made from the same logo
assets/og-image.png                 Social sharing image (1200×630)
README.md                           This file
```

Open `index.html` in a browser to view the site. WhatsApp links need an internet
connection to open.

## Deploy

### Netlify (fastest)
1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder onto the page.
3. Netlify gives you a public link. Add your domain under
   **Site settings → Domain management**.
4. No redirects file is needed: every page is a real `.html` file.

### GitHub Pages
1. Create a repository and upload all files to the root.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. The site appears at `https://<username>.github.io/<repo>/` after a minute.
   If you use this URL, replace the domain in the canonical tags, OG tags,
   `sitemap.xml` and `robots.txt`.

No environment variables and no server code are needed.

### Redirects
The site uses plain `.html` files, so no `_redirects` file is required. If you
later change a page address, add a redirect on the host (Netlify: `_redirects`
file with `old-page.html  new-page.html  301`) and update `sitemap.xml`.

## Where to edit things

### One place for business details: `script.js` → `CONFIG`

Open `script.js` and edit the `CONFIG` object at the top. It holds:

- `businessName`, `phoneDisplay`, `phoneTel`, `whatsappNumber`, `email`
- `BASE_URL` (the site address, no trailing slash — change this one value)
- `servingNote` (service-area text, no street address)
- `areaServed` (India, Kerala, the Kochi areas and major Indian cities; used by
  the home schema and kept in step by JS)
- `services`
- `socialProfiles` (empty array — add real profile URLs here)
- `prices` (`starter`, `business`, `growth`)

All WhatsApp, `tel:` and `mailto:` links, and all `[data-phone]` / `[data-email]`
text, are rewritten from CONFIG when the page loads. Keep `whatsappNumber` as
digits only, with the country code.

The visible `+91 62384 40260` and `stackhouse.enquiry@gmail.com` in the HTML are
fallbacks for visitors who block JavaScript. If you change the number or email,
also search and replace them in the HTML files.

### Page titles and descriptions
Each page has its own marked `<!-- EDIT PAGE TITLE AND DESCRIPTION -->` block in
`<head>`. Keep the title under 60 characters and the description under 155.

### Services and areas on the home page
The home page has `#service-pages` and `#areas` sections with one card per page.
Edit the link text there. The header, footer and related-page links also point to
the inner pages. `website-design-india.html` is the page for national searches;
the Kochi and neighbourhood pages keep the local searches.

### Schema
- Home: LocalBusiness schema (`ProfessionalService`) and FAQPage are in
  `index.html`, marked `business-schema`. It uses `areaServed` (India, Kerala,
  the Kochi areas and major Indian cities), no street address, no prices and an
  empty `sameAs` array.
- Inner pages: `BreadcrumbList` and `FAQPage` are in each page head. The FAQ
  schema answers must match the visible FAQ text.
- Do not add ratings, review counts, awards or client numbers unless they are
  real and verifiable.

### Prices
Prices are in `CONFIG.prices`. The numbers in `index.html` are fallbacks. The
domain cost note appears in every package.

## How to add a new area or service page

1. Copy an existing page with the matching layout:
   - service page: copy `website-design-kochi.html`
   - area page: copy `website-design-edappally.html`
2. Rename the file, for example `website-design-fort-kochi.html`.
3. In that file, change:
   - `<title>`, meta description, canonical URL, Open Graph and Twitter tags
   - the `breadcrumb` schema and the visible breadcrumb
   - the `<h1>`, intro text and body text (write new text, do not copy another page)
   - the three FAQ questions and answers, plus the FAQ schema answers
   - the WhatsApp message in `data-wa` and the `tel:` link
4. Add the page link to:
   - `index.html` → `#service-pages` or `#areas` section
   - the footer of `index.html` and every other page (or your main pages)
   - the related links on two or three nearby pages
   - `sitemap.xml` (new `<url>` with the full address and today's date)
5. Test the page on a phone and run it through the Rich Results Test.

## When I buy stackhouse.in

Today the site runs on `https://stackhouse.vishnuanilkumar.in`. If you later buy
`stackhouse.in` and want to move the site there, do these steps in order.

1. **Set the new value.** In `script.js`, change `CONFIG.BASE_URL` to
   `https://stackhouse.in` (no trailing slash).
2. **Replace the old address in the HTML.** The canonical, `og:url`,
   `og:image`, `twitter:image` and JSON-LD (`url`, `logo`, `image`, `@id`,
   breadcrumb and FAQ items) tags hold the full address. Use a project-wide
   search and replace from `https://stackhouse.vishnuanilkumar.in` to
   `https://stackhouse.in`. Do the same in `sitemap.xml` and `robots.txt`.
3. **Point the domain at the host.** Add `stackhouse.in` in your host's domain
   settings and update the DNS records they give you.
4. **Redeploy.** Upload the changed files. Check that
   `https://stackhouse.in/sitemap.xml` opens and every page has the new
   canonical.
5. **Set a 301 redirect from the old domain.** Keep
   `stackhouse.vishnuanilkumar.in` pointing at the new domain with a permanent
   redirect. On Netlify, add a `_redirects` file or a domain alias with a 301.
   On other hosts, use their redirect rule for the whole domain. A 301 tells
   Google the move is permanent.
6. **Add the new site in Google Search Console.** Verify
   `https://stackhouse.in` as a new property, then submit
   `https://stackhouse.in/sitemap.xml`.
7. **Use the Change of Address tool.** In Search Console, open the old
   property and use **Settings → Change of address**. Choose the new property.
   Keep the old domain and its redirect live for at least 180 days.
8. **Tell Bing too.** Add the new site in Bing Webmaster Tools and submit the
   sitemap, then submit the URL change there if it is offered.

## SEO checklist (outside the code)

- [ ] Verify your Google Business Profile. Use the same business name, phone and
      email as this site. Set it as a **service-area business** if you do not
      want a street address shown.
- [ ] Add the site to [Google Search Console](https://search.google.com/search-console)
      and submit `https://stackhouse.vishnuanilkumar.in/sitemap.xml`.
- [ ] Add the site to [Bing Webmaster Tools](https://www.bing.com/webmasters) and
      submit the same sitemap.
- [ ] Test the home page and one service page in the
      [Rich Results Test](https://search.google.com/test/rich-results).
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on the home page and
      fix anything that scores poorly on mobile.
- [ ] Add real social profile URLs to `CONFIG.socialProfiles` and to the
      `sameAs` array in the home schema.
- [ ] Add real client testimonials to the hidden section in `index.html`, then
      remove `hidden` from the `<section>` tag. Never invent reviews.
- [ ] Replace `assets/og-image.png` if you want a different share image. Keep the
      name and the 1200×630 size.
- [ ] Check that `BASE_URL` in `script.js` and the address in the HTML tags,
      `sitemap.xml` and `robots.txt` all match the live domain.
- [ ] Check the Google Map: it points to Kochi, not to an office, because the
      business is a service-area business.

## Things that are deliberately not there

- No fake reviews, ratings, awards or statistics.
- No street address, because this is a service-area business.
- No analytics or tracking.
- No `aggregateRating`, `priceRange` or opening hours in the schema until you
  provide real values.

## How the contact form works

There is no backend. On submit the form:

1. checks the name, phone number and business type,
2. builds a WhatsApp message with the visitor's details, and
3. opens `https://wa.me/916238440260` in a new tab, with the message pre-filled.

If the browser blocks the new tab, a link is shown and the current page also
opens WhatsApp.

## Accessibility and mobile

Semantic landmarks, one `h1` per page, a skip link, visible focus rings, a
keyboard-friendly menu and accordion, labelled form fields, and reduced-motion
support. The header shows the phone and email on wide screens and in the mobile
menu. Phones get a sticky **Call now / WhatsApp** bar at the bottom; the floating
WhatsApp button is hidden there to avoid overlap.

Tested at 360px, 768px and 1280px in light and dark mode.
