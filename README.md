# NuVique

A responsive React + Vite marketing site for NuVique, a proposed data integration and processing management workspace for data engineering teams.

## Run locally

Requires Node.js 20.19 or newer.

```bash
npm ci
cp .env.example .env
```

Set the SMTP sender mailbox and app password in `.env`. For Gmail, use a Google App Password (requires 2-Step Verification), not your regular account password. Keep `.env` private; it is ignored by Git.

```bash
npm run dev
```

Vite serves the website and the local `POST /api/demo-request` handler on the same origin (default port `5173`). Without SMTP credentials, the form shows a delivery error rather than pretending an email was sent. The built-in Vite preview server also mounts this handler.

## Demo request email

The form submits only an email address and a hidden anti-spam honeypot. Nodemailer sends a multipart MIME email with HTML and a plain-text fallback to `DEMO_TO`; replies go to the visitor through `Reply-To`. No form submissions are stored in an application database.

| Variable      | Purpose                                 | Example / default                         |
| ------------- | --------------------------------------- | ----------------------------------------- |
| `SMTP_HOST`   | SMTP server                             | `smtp.gmail.com`                          |
| `SMTP_PORT`   | SMTP port                               | `465`                                     |
| `SMTP_SECURE` | Use TLS on connect                      | `true` (otherwise defaults based on port) |
| `SMTP_USER`   | Authenticated sender mailbox            | Your SMTP username                        |
| `SMTP_PASS`   | SMTP password or provider app password  | Secret; never commit it                   |
| `DEMO_TO`     | Demo request inbox                      | `sugadevstu@gmail.com`                    |
| `MAIL_FROM`   | Optional authorized sender name/address | Defaults to NuVique + `SMTP_USER`         |

`SMTP_USER` and `SMTP_PASS` are required. The recipient defaults to the supplied inbox above. For production, configure credentials in the host’s environment-variable settings and redeploy; do not place secrets in frontend code, Git or a public file.

### Vercel

Import the repository with the Vite preset. `api/demo-request.js` exposes `/api/demo-request` as a Node function. Add the SMTP variables in **Project Settings → Environment Variables**, then redeploy.

### Netlify

Import the repository. `netlify.toml` builds `dist` and rewrites `/api/demo-request` to `netlify/functions/demo-request.mjs`. Add the same variables in **Site configuration → Environment variables**, then redeploy.

## Site content and behavior

- The page has 12 main sections: hero, About, Features, How it works, Demo, Workspace structure, Use cases, Governance, Pricing, FAQ, Contact and Demo request. Contact is linked from desktop and mobile navigation and the footer.
- The supplied workspace artwork is a static preview. Sample prices, plan modules and displayed measurements are illustrative. The initial product scope is source organization, pipeline documentation and review of available processing records—not live ingestion or automatic execution.
- The Workspace Structure section distinguishes the proposed PHP/Laravel + SQL application architecture from this marketing website; that application is not deployed here.
- The floating NuVique guide is a local scripted FAQ widget, not a live AI assistant. Chat text stays in the current browser session and is not sent to a service.
- The privacy notice remembers dismissal using essential local storage. No analytics or advertising cookies are currently active. The Privacy Policy and Terms pages are project drafts and require legal review before commercial use.
- Company names, founder and contact details in the Contact section are the details supplied for this task. No customer logos or testimonial quotes are fabricated; approved quotes were not supplied.
- Payment checkout, an external form provider and third-party bot verification are not wired in this version. The demo form continues to use the configured SMTP backend.

## SEO and assets

The main page and legal pages include canonical URLs and metadata. `public/robots.txt` and `public/sitemap.xml` include the site and policy pages. The visual theme is "Line Map" (see `docs/DESIGN_SYSTEM.md`): a transit-map concept with Archivo and Instrument Sans, both self-hosted under `public/fonts/`; the page does not request remote font files.

## Verify

```bash
npm run lint
npm test
npm run build
npm run preview
```

Tests cover page facts, navigation, request validation, same-origin checks, honeypot behavior, Netlify function responses and multipart HTML/plain-text email composition. The production build is written to `dist/`. No deployment to `nuvique.net`, Vercel or Netlify has been performed from this workspace.

See `docs/IMPLEMENTATION_NOTES.md` for implementation decisions and verification results.
