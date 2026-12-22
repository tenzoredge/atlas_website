# Atlas-V Product Website

Static marketing website for **Atlas-V** (IT Asset Management & IT Service Desk), made by **Tenzor Edge** in Bengaluru, Karnataka, India ([tenzoredge.com](https://tenzoredge.com)).  
The **V** in Atlas-V stands for **Visibility**.

- **Production / Live app:** `https://app.atlaste.com` (`/login` and `/portal/login`)
- **Testing / Demo server:** `https://atlas.tenzoredge.com` (`/login` and `/portal/login`)
- **Stack:** Next.js (App Router, `output: "export"`), TypeScript (strict), Tailwind CSS v4, `lucide-react`, self-hosted Google Fonts (`Sora`, `Inter`, `JetBrains Mono`) via `next/font/google`.
- **Design system:** Follows [docs/design-system/README.md](./docs/design-system/README.md) and imports [docs/design-system/tokens.css](./docs/design-system/tokens.css) directly in `app/globals.css`. The design system overrides the brief on visual matters.
- **Logos:** Keep the supplied `ATLAS` logo lockup unchanged; always write **Atlas-V** in body copy.

---

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & lint

```bash
npm run lint
npm run build
```

`npm run build` outputs pure static files to `out/` (`trailingSlash: true`, `images: { unoptimized: true }`) and runs `scripts/fix-rsc-export.mjs` to flatten Next.js 16 static-export RSC prefetch paths so static hosts never 404 on `<Link>` prefetching.

Preview the built static site locally:

```bash
npx serve out
```

---

## Deploy

### Vercel
1. Import this repository into Vercel.
2. Framework Preset: **Next.js**.
3. Build Command: `npm run build`.
4. Output Directory: `out`.
5. Optional environment variable: `NEXT_PUBLIC_SITE_URL` set to your final website domain.

### Netlify
1. Import this repository into Netlify.
2. Build Command: `npm run build`.
3. Publish Directory: `out`.
4. Optional environment variable: `NEXT_PUBLIC_SITE_URL` set to your final website domain.

### Static files behind Nginx
Copy `out/` to your server (for example `/var/www/atlas-v/`):

```nginx
server {
    listen 80;
    server_name www.atlas-v.com;
    root /var/www/atlas-v;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
}
```

---

## Editing content

All editable copy, links, logins, plans and FAQ entries live in typed files under `content/`:

| File | What it controls |
|---|---|
| `content/site.ts` | `siteUrl`, live `appUrl` (`app.atlaste.com`), `demoAppUrl` (`atlas.tenzoredge.com`), `contactEmail`, `demoPassword`, `demoResetSchedule`, analytics slot |
| `content/navigation.ts` | Header links, Solutions dropdown, Log in menu (Live app + Demo hint), Footer columns |
| `content/home.ts` | The home page story, chapter by chapter: hero, the beep, the scan, the clock, the visit, the renewal, the V, toolbox, teams, Tenzor Edge, questions, demo |
| `content/features.ts` | All released feature groups (section 4 of brief) with real demo screenshots and the roadmap strip |
| `content/audiences.ts` | Service Provider and Internal IT cards, benefits and dedicated pages with real screenshots |
| `content/demo.ts` | Two demo companies (with dashboard previews), all 6 demo login cards and notes |
| `content/pricing.ts` | Three plan cards, add-ons row, pricing FAQ |
| `content/faq.ts` | Home page FAQ |
| `content/about.ts` | Verified Tenzor Edge company information from `tenzoredge.com` |
| `content/contact.ts` | Contact / Book a demo form labels, options and thank-you state |
| `content/legal.ts` | Privacy policy and Terms placeholder text |
| `content/seo.ts` | Per-page titles, descriptions and target SEO keywords |

### Home page story
The home page follows one real demo asset, `TEN-00003` (Online UPS 3 kVA, Greenleaf Traders), from the first beep to its AMC renewal. If the demo data changes, update the tag, serial, technician and contract in `content/home.ts` to match.

- Each chapter is one component in `components/story/`, wrapped in `Scene`, which fills one screen below the header and plays its drawings once on scroll.
- Add `.rise`, `.pop` or `.draw` to anything that should animate; set `--d` (delay) and `--t` (duration) inline. All of it switches off with `prefers-reduced-motion`.
- On desktop the root font size follows window height (`app/globals.css`), so size things in rem and check a new section at 1366×650 and 390×844.
- The SLA example is calculated in `lib/sla.ts`.

### Product screenshots
Real screenshots captured from the live demo tenants (`https://atlas.tenzoredge.com`) live in `public/screens/`:
- Desktop (`1024×640`): `dashboard.png`, `sc-dashboard.png`, `asset-360.png`, `ticket-sla.png`, `vendor-amc.png`, `itsm-report.png`, `licenses.png`, `contracts-amc.png`, `customers-list.png`, `purchase-orders.png`, `customer-portal.png`
- Mobile (`474×1024`): `qr-scan-phone.png`, `visit-hub-phone.png`

### Brand assets
Brand assets copied from `docs/design-system/assets/` live in `public/brand/`. The favicon is `app/icon.png`.

### Contact & pricing form delivery (Resend)
Every submission from `/contact/` and `/pricing/` goes through `submitLead(data)` in `lib/submit-lead.ts` → `POST /api/lead`.

- **Vercel:** served automatically by `api/lead.ts`
- **Netlify:** served automatically by `netlify/functions/lead.ts` (routed via `netlify.toml`)
- **Email routing:**
  - Pricing requests (`intent: "pricing"`) → `admin@tenzoredge.com` (`PRICING_TO_EMAIL`)
  - General contact / demo requests (`intent: "contact"`) → `support@tenzoredge.com` (`CONTACT_TO_EMAIL`)

Set these environment variables in Vercel or Netlify (see `.env.example`):
- `RESEND_API_KEY` (required in production — never expose in client code)
- `LEAD_FROM_EMAIL` (sender address on your verified Resend domain, e.g. `"Atlas-V Website <noreply@atlaste.com>"`)
- `PRICING_TO_EMAIL` (default: `admin@tenzoredge.com`)
- `CONTACT_TO_EMAIL` (default: `support@tenzoredge.com`)

During local static preview (`localhost` / `127.0.0.1`), `submitLead()` logs submissions to the browser console when `/api/lead` returns 404.

### Analytics, Consent & Search Verification
- Consent banner & **Cookie preferences** modal (`components/layout/CookieConsent.tsx`) adapted from `tenzoredge.com` (DPDP Act 2023).
- **Google Analytics 4** (`NEXT_PUBLIC_GA_ID`) and **Microsoft Clarity** (`NEXT_PUBLIC_CLARITY_ID`) stay **off by default** and load only after the visitor accepts analytics. Turning analytics off deletes `_ga*`, `_clck`, `_clsk`, `CLID`, and `MUID` cookies.
- **Google Search Console** (`NEXT_PUBLIC_GSC_VERIFICATION`) and **Bing Webmaster Tools** (`NEXT_PUBLIC_BING_VERIFICATION`) emit meta-tag verification in `<head>` with no cookies.
- Legal pages (`/privacy/`, `/terms/`, `/cookies/`) are populated from `tenzoredge.com` and tailored to `atlaste.com`.

---

## Production environment checklist

1. Add `RESEND_API_KEY` (and verified `LEAD_FROM_EMAIL`) in Vercel or Netlify.
2. Add `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, and `NEXT_PUBLIC_BING_VERIFICATION` as you activate each tool.

---

## Licence and contributing

The code is public to read but **not open source**: see [LICENSE](./LICENSE). Bug reports and small fixes are welcome; see [CONTRIBUTING.md](./CONTRIBUTING.md). Report security problems privately as described in [SECURITY.md](./SECURITY.md).
