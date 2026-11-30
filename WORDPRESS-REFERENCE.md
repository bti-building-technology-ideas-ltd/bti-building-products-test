# WordPress design reference

Use the approved static site in this repository as the visual and interaction baseline for a custom WordPress build. Record the reference Git commit before development and compare the WordPress output against that revision.

| Reference | WordPress implementation |
| --- | --- |
| Homepage | Custom front-page template. Preserve hero timing, adaptive navigation, product and gallery crops, curved corners, and the footer. |
| Products and product details | Product archive and single templates. Keep the five existing slugs, specification tables, GSAP motion and alternating application layouts. Register the content type in a small first-party plugin if products need WordPress editing. |
| Blog and guides | WordPress posts with a custom archive and single template. Keep a 12-card page, four desktop rows, the image-corner pattern and animated pagination with working direct links and browser Back. |
| Photo and video galleries, About Us, Contact | Custom page templates. Keep the gallery interactions, About timeline, and Contact card grid, enquiry form and Leaflet map. |
| Shared header, footer and contact controls | Theme partials, with script and stylesheet dependencies enqueued. Preserve keyboard behavior and accessible control states. |

Reuse the existing CSS tokens, Space Grotesk and Manrope typography, image crops, and SVG icons. Load one Lenis instance, keep the existing GSAP and ScrollTrigger behavior, and test reduced motion. A page builder or paid visual plugin is unnecessary for matching the reference.

Compare at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Verify hero and navigation states, gallery interactions, deep links, menu Escape, form validation and responsive crops alongside screenshot comparisons.

The reference includes a local Privacy Policy describing the static site. Review its text against the actual WordPress data flows before launch. About copy is still draft, and the specifications link opens the online catalogue. The forms prepare email drafts. A WordPress submission pipeline requires a delivery destination and end-to-end verification.

References
- [WordPress template hierarchy](https://developer.wordpress.org/themes/classic-themes/basics/template-hierarchy/)
- [WordPress template files and partials](https://developer.wordpress.org/themes/classic-themes/basics/template-files/)
- [Registering custom post types](https://developer.wordpress.org/plugins/post-types/registering-custom-post-types/)
