# Aqua Serene Spa - HSR Layout

Editorial luxury wellness website for Aqua Serene Spa at 254, 14th Main Rd, Sector 5, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102, near Nemo Aqua Pets.

## Experience
- Mineral ivory, deep aqua and brushed-champagne design system with responsive editorial layouts.
- Hero, hospitality details, facilities, four signature therapies, a filterable 34-treatment menu and six curated spa journeys.
- Eight-image lightbox gallery and an atmospheric spa film panel with a static poster fallback.
- Appointment request form with Solo/Couple selection, service and package auto-fill, duration, date, time slot, phone validation and live price estimate.
- Booking requests open WhatsApp at +91 87970 67041. The website does not itself confirm appointments or take payments.
- Exact Nemo Aqua Pets map search pin, address and local discovery copy for HSR Layout and nearby neighbourhoods.
- Privacy, booking/cancellation and professional wellness/hygiene dialogs.
- FAQ and DaySpa / HealthAndBeautyBusiness structured data.

## Business configuration
- Brand: Aqua Serene Spa - HSR Layout
- Phone / WhatsApp: +91 87970 67041
- Telephone URI: tel:+918797067041
- WhatsApp URI: https://wa.me/918797067041
- Address: 254, 14th Main Rd, Sector 5, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102
- Landmark: Near Nemo Aqua Pets
- Hours: Daily, 6:00 AM – 3:00 AM (next day)
- Map directions: the exact Google Maps search URL is in src/data/spaData.js.

## Data and assets
- `src/data/spaData.ts`: editable business/treatment data contract and OPERATING_HOURS constant.
- `src/data/spaData.js`: browser-ready static runtime data imported by script.js. Keep the runtime mirror aligned with the TypeScript source when editing.
- `src/data/images.ts` and `src/data/images.js`: typed and browser-ready image registry with fallback URLs.
- `src/data/reviews.ts` and `src/data/reviews.js`: review data stays empty until authentic, permissioned or verifiable guest feedback is supplied.
- Image URLs are centralised in the image registry. Every image uses a fallback; failed remote media falls back to a second image or its reserved visual background.
- All external imagery is editorial spa/wellness photography, not confirmed photographs of the Aqua Serene premises.

## Pricing note
The launch menu is deliberately value-led relative to published HSR Layout menus. Public listings vary widely, especially coupon prices. Treat this as a proposed launch menu and have the business owner approve every tariff before publishing it as a binding offer.

## Technical stack
- Static HTML, CSS and browser ES modules; no bundler or package installation required.
- GSAP 3.13 + ScrollTrigger for restrained reveal motion, with `gsap.matchMedia()` and `prefers-reduced-motion` support.
- Google Fonts: Playfair Display and DM Sans.
- Static deploy remains compatible with the existing Cloudflare Pages root-output setup.

## Cloudflare Pages
- Pages project identifier: `aqua-serene-spa-hsr-layout`.
- Connected repository: `shubhm-01/nisha-daynight-spa`, production branch `main`.
- Build command: blank; output directory: repository root `/`.
- The production deployment for commit `5a226085c723f43d70d657aa230bb91f34014df1` completed successfully.
- Existing public Pages hostname remains `https://nisha-daynight-spa.pages.dev`; Cloudflare's project rename changed the dashboard project identifier but did not change the existing `pages.dev` hostname. A branded custom domain can be connected when one is supplied.

## Verification before public launch
- Check the rendered page at 360px, tablet and 1440px+ widths.
- Confirm that remote Unsplash/Pexels images and the Pexels MP4 are available from the production browser.
- Confirm that the Google Maps embed resolves to the Nemo Aqua Pets pin.
- Owner-confirm operating hours, tariffs, facilities, payment modes, policy wording and service availability.
- Add genuine Google review snippets only after verification and permission.
- Confirm that the live WhatsApp destination is +91 87970 67041.
