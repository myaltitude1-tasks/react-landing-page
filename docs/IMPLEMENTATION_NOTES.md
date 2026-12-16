# Implementation notes

## Product scope and source material

- The linked Drive folder was accessible and its design system, integration guide, original SVGs, favicon and social image were used.
- The latest project brief adds more detail to the proposed product concept. NuVique remains described as a management workspace: this website does not claim to provide live data connections, automated ingestion, continuous processing or automatic transformation execution.
- The page explains the proposed PHP/Laravel + SQL application architecture as a plan, not as an implemented or deployed application.
- Per the user's clarification, the optional technical showcase remains omitted. No customer quotes or testimonials were provided, so none were fabricated.

## Content and design decisions

- The landing page now has 12 main sections: Hero, About, Features, How it works, Demo, Workspace structure, Use cases, Governance, Pricing, FAQ, Contact and Demo request. The Contact anchor is in both desktop and mobile primary navigation, as well as the footer.
- Middle-page content expands source catalog fields, pipeline records, transformations, validation configurations, processing history, quality summaries, target team roles and the planned application architecture.
- The workspace graphic and records are clearly labeled as static illustrative sample data. All prices and plan groupings remain sample data.
- The contact section and compact multi-column footer use the company names, founder and addresses/phones supplied in the brief. No extra contact email or social profiles were invented.
- The footer links to the Privacy Policy and Terms pages. Both pages are drafted from the current site behavior and visibly marked for legal review; they are not represented as legal advice.
- The cookie notice stores only its dismissal choice in local storage. No analytics or advertising cookies are active. The floating chatbot is a local scripted FAQ guide; it does not call an AI service or send/persist chat text.
- Fonts (Archivo and Instrument Sans, variable) are self-hosted locally; external font requests were removed. Canonical/metadata tags, `robots.txt` and sitemap entries cover the home, privacy and terms pages.
- Theme: the site was restyled from the dark "Confluence" theme to the light "Line Map" theme (branch `redesign/line-map`): Archivo + Instrument Sans, ink / concrete / paper surfaces, cobalt-violet-sun-emerald stage colors, a scroll-linked trunk rail with section stations (desktop), ticket-style pricing and a split-flap run-history board. All copy, sections, form, backend, chat guide and tests are unchanged. No testimonial, certification, award or customer logo was invented.
- The Demo section still uses a static sample workspace image; the tier-specific interactive demo remains a later task.

## Email backend

- The demo-request form posts to `POST /api/demo-request` and sends only the submitted email address (the hidden honeypot is discarded) through Nodemailer SMTP.
- Messages are multipart MIME with HTML and plain-text alternatives; the requester's address is set as `Reply-To`. No submissions are stored in an application database.
- The shared handler is mounted in local Vite dev/preview, Vercel Node functions and Netlify Functions. Credentials remain server-only environment variables.
- `DEMO_TO` defaults to the address the user supplied for demo requests. SMTP sender credentials have not been supplied; no real external email send has been tested. Without credentials, the form reports a delivery error instead of showing false success.
- No deployment to `nuvique.net`, Vercel or Netlify has been performed from this workspace; the site is available as a local live preview only.

## Important files

- Root: `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `index.html`, `.gitignore`, `.env.example`, `vercel.json`, `netlify.toml`, `README.md`.
- `server/`: Nodemailer mailer, request validation/handler, Node adapter and Vite API middleware.
- `api/demo-request.js`, `netlify/functions/demo-request.mjs`: Vercel and Netlify adapters.
- `src/components/sections/WorkspaceOverview.jsx`, `Contact.jsx`: added detailed mid-page product and company content.
- `src/components/layout/ChatWidget.jsx`, `CookieBanner.jsx`, `Footer.jsx`: local guided chat, essential-storage notice and expanded footer.
- `public/privacy-policy.html`, `public/terms.html`: draft legal pages; `public/sitemap.xml` includes both.
- `tests/`: structural site facts, request handling, origin checks, honeypot, MIME serialization and Netlify adapter coverage.
- `artifacts/qa.json`, `artifacts/screenshots/`: responsive checks and viewport/footer/chat captures.

## Verification

- `npm run lint`: zero warnings.
- `npm test`: 13 tests pass, including Nodemailer serialization to `multipart/alternative` with HTML and text parts and the Netlify adapter.
- `npm run build`: completed without warnings.
- Browser checks at 360, 390, 768, 1024 and 1440 px: no horizontal overflow, text overflow, console errors or failed asset/font requests; 12 main sections present and both self-hosted font families load.
- Tested the demo request's validation and expected unconfigured-SMTP error; pricing toggle, FAQ, mobile navigation, cookie dismissal persistence, local chat replies/Escape close, and both legal pages.
- Reduced-motion checks passed. Chat text generated no API requests.
- Keyboard checks confirmed the skip link and chatbot control show visible focus, the chat dialog focuses its input on open, and Escape closes it.
- The actual external email send remains untested until real SMTP credentials are configured locally or in the deploy host.

Latest Lighthouse scores are recorded in `artifacts/lighthouse-summary.json`: mobile Performance 91, Accessibility 100, Best Practices 100, SEO 100; desktop scores are 100 in all four categories.

## Pack notes

- The pipeline illustration is preserved and paired with copy that explicitly says stages are documented, not executed.
- The workspace illustration is preserved and labeled as static sample data, with no live connections or processing represented.
- No broken or missing supplied pack assets were found.
