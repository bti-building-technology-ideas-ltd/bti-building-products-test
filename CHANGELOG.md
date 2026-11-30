# Changelog

## Company pages and enquiry validation

### About Us

- Added a full-width architectural hero, company introduction, editable journey timeline, vision and mission, values, factory feature, five linked product cards, and calls to action.
- Marked company copy and milestones as drafts for review. The page does not publish dates, production volumes, awards, certifications, or other unverified corporate claims.
- Reused existing imagery and product data. The five product cards use the shared product URL helper.
- Added GSAP entrance and section motion, SVG stroke drawing, timeline progress, and desktop factory parallax. Reduced-motion mode and missing motion libraries leave the page readable and usable.

### Enquiries

- Added a shared country and region selector defaulting to Bangladesh and vendored the pinned `libphonenumber-js@1.12.25` browser bundle with max metadata and its MIT license.
- Validate telephone numbers within the selected numbering plan or as international numbers, including supported international dial-out prefixes and Bengali and Arabic digit forms. Write valid numbers to email drafts in E.164 format.
- The quote modal requires a phone number and Contact retains its optional phone field. Invalid non-empty numbers show an accessible inline message.
- Validate required text after trimming. The existing email-draft flow remains the delivery mechanism. Number validation checks the numbering plan and cannot establish ownership or whether a number is active.

### Navigation

- Added About Us to shared navigation and the footer. The homepage factory link opens the About Us manufacturing section, and the no-JavaScript catalogue link points to the products page.
- Connected the footer and newsletter to the official Privacy Policy. The verified full text needs to be supplied before adding a local copy and its table of contents.
- Replaced the inactive Full Specifications control with a link to the product catalogue. The official flyer found during research covers selected products. A verified full-range PDF is still pending.

### Files

- Added `about-us.html`, `assets/css/company.css`, `assets/js/pages/company.js`, `assets/js/components/phone-validation.js`, `assets/vendor/libphonenumber-max.js`, `assets/vendor/libphonenumber-LICENSE`, and this changelog.
- Updated `assets/js/components/contact.js`, `assets/js/components/site-chrome.js`, `style.css`, `index.html`, `contact.html`, `products.html`, `product.html`, `blog.html`, `blog-guide.html`, `photo-gallery.html`, and `video-gallery.html`.

### Browser verification

- Headless Chrome checked 13 routes across seven widths (320, 375, 390, 768, 1024, 1440, and 1920 pixels). The matrix covered the homepage, products listing and five product pages, Blog and its guide, both galleries, Contact, and About Us.
- Checked shared navigation, responsive menu placement, Escape behavior, duplicate IDs, horizontal overflow, both enquiry forms, international phone format and normalization, and required fields.
- Checked Manufacturing deep links, Blog pagination history, reduced motion, and About Us with GSAP, ScrollTrigger and Lenis unavailable.
- Third-party network requests were blocked in the matrix to isolate local behavior. Local requests completed without missing assets, uncaught errors or console error calls. No Lighthouse score was measured.

## Local Privacy Policy

- Replaced the footer and newsletter Privacy Policy destinations with a local page.
- Added a typographic hero, animated shield illustration, responsive table of contents, active section, and reading progress.
- The original notice describes the static implementation. Review the text before public launch and whenever data flows change.
