# Maa Dental Clinic — Redesign v3: Research & QA Report
Date: 26 Dec 2026. Public sources only; no Google Maps scraping; clinic not contacted; a13f83d rejected and not reused.

## Verified facts (cross-checked, published on site)
- Maa Dental Clinic, dental clinic, Juhu Nagar, Sector 9, Vashi, Navi Mumbai 400703.
- Phone +91 98193 27552 (Places details, audit CSV, healthfinder — all match).
- Hours Mon–Sat 10 AM–9 PM, Sunday closed (Places + healthfinder/Google listing).
- Google rating 4.7 from 73 reviews, as reported Oct 2026 (healthfinder). Shown with attribution; no review schema.
- Review themes from public listings: patience with children, cleaning/fillings/crown mentions. Summarised, not quoted as testimonials.

## Conflicting (not published as fact)
- Justdial: "Dr. Ma Dental & Polyclinic", Block F-2 & A-1, 1st Floor, Near Sector 9, Opposite Motimala Jewellery, Mon–Sun 9–9, 6 doctors, 109 ratings; reviews name Dr. Yuli Ma. May be same clinic under variant name or older listing. Doctor identity/qualifications/registration NOT verified from an official source.

## Removed per critical redesign
Empty doctor cards, 8 unverified treatment claims, sterilisation/equipment/outcome claims, fake stats/testimonials/before-after, decorative tooth SVG concept, generic filler copy. Treatments page is enquiry-led by patient concern; clinic confirms treatment + price.

## Photography
No authentic Maa Dental Clinic photographs are publicly available with a usable licence. Site uses licensed Unsplash stock dental photography, every image captioned/alt-texted as illustrative and NOT the clinic/its patients. No AI illustrations, no competitor photos.

## Built (multi-page)
index, about, treatments, reviews, appointment (WhatsApp enquiry form, no fake confirmation), contact. Editorial ivory/teal/gold identity, Fraunces serif, arch hero image, English default + हिन्दी Devanagari selector (all strings), sticky mobile Call/WhatsApp, SEO meta/OG, Dentist schema (verified facts only), sitemap, robots, favicon.

## QA (26 Dec 2026)
- Local serve: all 6 pages + CSS + JS HTTP 200.
- JS syntax check OK. WhatsApp links to clinic number present (14). Illustrative-photo labels present (13).
- Claim scan: 0 hits for sterilisation/implant/root canal/whitening/braces/experience claims. Roman Hindi scan: 0.
- Responsive: mobile breakpoint 860px, single-column, sticky CTA, no fixed-width overflow sources.
- NOT done: desktop/mobile screenshots and console check — no Chromium/browser binary on VM. Preview links are the visual test; parent/owner browser check still required.

## Missing assets / clinic confirmation needed
Exact clinic name (Maa vs Dr. Ma), doctor profile + registration, confirmed treatment list + prices, real clinic/team photographs, exact shop number, Sunday/holiday hours, WhatsApp appointment acceptance, email/social, domain.
