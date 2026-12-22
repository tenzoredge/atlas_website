# Atlas-V product website — build brief

This brief is for the developer (human or AI agent) building the public product website for **Atlas-V**. It says what the site is for, which pages to build, what each page says, how it looks, and how visitors reach the live demo. Where something is still to be decided by the owner, it is marked **[OWNER]**; build a sensible placeholder and list these in your hand-over.

---

## 1. What you are building

A fast, static marketing website for Atlas-V, a cloud product made by **Tenzor Edge** (an IT services company in Bengaluru, India).

The site has three jobs, in this order:

1. **Explain** what Atlas-V does, to two kinds of buyer (section 3).
2. **Let people try it**: one click from the site into a ready-made demo account in the real product (section 7).
3. **Capture leads**: "Book a demo" / "Contact us" form.

The website is a **separate project** from the Atlas-V application. Do not change the application. The site only links to it.

| | Address |
|---|---|
| The application (login, demo) | `https://atlas.tenzoredge.com` |
| Staff / admin login page | `https://atlas.tenzoredge.com/login` |
| Customer portal login page | `https://atlas.tenzoredge.com/portal/login` |
| The website itself | **[OWNER]** domain not chosen yet (for example `www.atlas-v.com` or `tenzoredge.com/atlas`). Make the base URL a single config value. |

---

## 2. The product in one paragraph

**Atlas-V** is one place to manage a company's IT: every asset, every problem reported against it, every service visit and every contract. **The "V" stands for Visibility**; use that idea in the copy, and do not give the V any other meaning.

It combines IT Asset Management (ITAM) and an IT Service Desk (ITSM) in one multi-tenant cloud product, built for Indian businesses (India time zone, rupees, GST-style tax amounts on purchase orders, phone-first screens for field technicians).

Suggested headline options (pick one, or improve):

- "See every asset, every ticket, every contract. Atlas-V — V for Visibility."
- "IT assets and service desk in one place, built for Indian IT teams and service companies."

Sub-line: "Track hardware and software, fix problems faster with QR stickers and SLAs, and never miss an AMC renewal."

---

## 3. Who it is for (two audiences)

The product adapts itself to the kind of company that signs up. The website should speak to both, with a clear switch ("I run an IT service company" / "I run IT inside my company").

### A. IT service companies (called "Service Provider" in the product)

Companies that sell, lease and maintain IT equipment (computers, CCTV, UPS, AC, generators, networks) for **their customers**, mostly under **AMCs** (Annual Maintenance Contracts).

What they get:
- A customer list with each customer's assets, contracts and tickets.
- AMCs with coverage level (comprehensive / non-comprehensive), exclusions, preventive-visit entitlement and renewal reminders.
- Field visits: schedule, diagnose, estimate, repair, close — guided on the technician's phone.
- A **customer portal** where their customers raise and follow tickets, see their assets, and request returns.
- QR stickers on customer assets: anyone can scan and report a problem, no login.
- Purchase orders, goods received (Inwards), stock, sales orders, quotes and leases.
- A monthly AMC summary email to each customer.

### B. Internal IT teams (called "Internal IT" in the product)

Companies with their own IT staff looking after their own employees and equipment.

What they get:
- An asset register by Department and Location (branch), with assign / return / transfer / repair / retire / dispose and full history.
- **Self-service** for employees: raise incidents and requests, use 12 ready-made requests (new joiner, hardware replacement, software install…), read help articles.
- Software and licence tracking: who has which software, seats used vs seats owned.
- **Vendor AMCs**: the maintenance contracts they buy from their own vendors, with covered assets, promised vs delivered vendor visits, and expiry reminders.
- Purchase orders to vendors and Inwards that add assets and licence seats automatically.

---

## 4. Feature list (what the site may claim)

Only claim what is listed here. These are all **released** in the product today. The full, maintained list is `docs/feature-status.md` in the Atlas-V repository; if the two differ, that file wins.

Group features on the Features page under these headings (S = service companies only, I = internal IT only, unmarked = both):

**Asset management (ITAM)**
- Asset register for computers, CCTV, UPS, AC, generators, network gear and more; unique serial numbers.
- Lifecycle actions with history: assign, return, transfer, repair, retire, dispose.
- Asset 360 page: details, owner, tickets, visits, contracts, purchase and warranty in one view.
- Warranty tracking and "expiring soon" lists.
- Import from CSV with a readiness check; search, filters, CSV export.
- Components and accessories with stock levels and minimum-stock alerts.
- Software and installations; licence register with seats used vs owned and "over by N" warnings.

**QR asset tags**
- A QR sticker with a short code on every asset; print labels.
- Public scan page: scan, see the asset, report a problem with a photo — no login.
- "Already reported" warning to avoid duplicate tickets.
- Tag-as-you-go: register a new asset on site by scanning an unused sticker.

**Service desk (ITSM)**
- One ticket system for incidents and requests from staff, portal, self-service and QR scans.
- Priority from Impact × Urgency; Categories; technician Groups and queues.
- SLA targets per Priority in business hours, with holidays; clock pauses while waiting for the customer; "at risk" warning emails; at-risk and breached views.
- Resolve with a written Solution; requester can say "Not fixed"; reopen; auto-close after 7 days.
- Public follow-ups and private internal notes; full status history.
- Service Catalogue with request forms and 12 standard requests.
- Knowledge Base: internal and public articles, linked to tickets.

**Field service visits** (S)
- Schedule a visit with a time window and technician; "My Visits" on the phone.
- Guided steps: diagnosis, estimate, parts used (covered or chargeable), work done.
- Customers see visits on their ticket and get confirmation emails.

**Contracts and AMC**
- Contracts register with signed documents stored privately.
- AMC templates, coverage levels, exclusions, preventive-visit entitlement (S).
- "Covered or chargeable?" suggestion during diagnosis (S).
- Vendor AMCs for the contracts you buy (I).
- Emails 30 days before and on expiry; "ending" and "ended, not renewed" lists.

**Procurement and stock**
- Purchase orders with tax amounts, emailed to the vendor as a branded PDF.
- Inwards (goods received), full or partial, that create assets, stock and licence seats.
- Sales orders, quotes, leases and customer returns (S).

**Portals**
- Customer portal for service companies' customers (S).
- Employee self-service (I).

**Dashboard and reports**
- Dashboard: open tickets, SLA at risk, assets by status, POs awaiting delivery, warranties and contracts ending — every number clicks through to its list.
- Service-desk reports (tickets per period, by status/priority/category/technician, SLA met vs breached).
- Asset reports (by type, status, department, location; licences; warranties; low stock; purchases per vendor).
- CSV export everywhere.

**Platform**
- Multi-tenant cloud; each company's data kept separate.
- Your logo on screens, PDFs and emails.
- Roles: Tenant Admin, Technician, Employee, Customer Manager.
- Works on phones.
- Nightly backups with tested restore; uptime monitoring.
- Import users and manufacturers from CSV.

**Do not claim** (not built yet): two-factor login, SSO/LDAP, mobile apps in app stores, WhatsApp/SMS messages, online payments, a public API or integrations (Keka, Tally, etc.), self-hosted installation, AI features. A small "On our roadmap" strip may mention "Self-hosted option" and "Integrations" only.

---

## 5. Pages

| Page | Path | Purpose |
|---|---|---|
| Home | `/` | Hero, two-audience switch, top features, how it works, demo CTA, FAQ teaser, final CTA |
| Features | `/features` | Full feature list from section 4, grouped, with icons and screenshots |
| For service companies | `/for-service-companies` | Audience A story (section 3A) |
| For internal IT | `/for-internal-it` | Audience B story (section 3B) |
| Live demo | `/demo` | How to log in to the demo (section 7) |
| Pricing | `/pricing` | Plans (section 8) |
| Contact / Book a demo | `/contact` | Lead form (section 9) |
| About | `/about` | Tenzor Edge: an IT services company that built Atlas-V to run its own business first |
| Privacy policy | `/privacy` | **[OWNER]** legal text; placeholder page |
| Terms | `/terms` | **[OWNER]** legal text; placeholder page |
| 404 | — | Friendly not-found page with links home and to the demo |

**Header** (sticky): logo · Features · Solutions (dropdown: Service companies / Internal IT) · Pricing · Demo · **Log in** (link) · **Try the demo** (primary button).

- "Log in" goes to `https://atlas.tenzoredge.com/login` and also offers "Customer portal login" (`/portal/login`) as a small secondary link (dropdown or on hover is fine).
- "Try the demo" goes to `/demo`.

**Footer**: logo, one-line description, page links, contact email **[OWNER]**, "© Tenzor Edge", Privacy, Terms.

### Home page sections, top to bottom

1. **Hero**: headline, sub-line, two buttons ("Try the live demo" → `/demo`, "Book a demo" → `/contact`), a product screenshot (dashboard) in a browser frame.
2. **Two-audience switch**: two cards — "For IT service companies" and "For internal IT teams" — each with 4 bullets and a link to its page.
3. **The problem**: spreadsheets, WhatsApp messages and missed AMC renewals; nobody can see the whole picture. Atlas-V gives visibility.
4. **How it works** (3–4 steps): Tag every asset with a QR sticker → Anyone scans and reports a problem → Your team fixes it within SLA → Contracts and renewals are tracked automatically.
5. **Feature highlights**: 6 tiles (Assets, QR tags, Service desk & SLA, Field visits, Contracts & AMC, Reports), linking to `/features`.
6. **Built for India**: India time, rupees, GST tax amounts, phone-first, made by an Indian IT services company that uses it daily.
7. **Demo strip**: "Log in to a real demo account — no sign-up" → `/demo`.
8. **FAQ** (5–6 questions: Is my data separate from other companies? Does it work on phones? Can my customers raise tickets? Can I import my existing assets? Can I put my logo on it? Is there a self-hosted option? — answer the last with "on our roadmap; contact us").
9. **Final CTA**.

---

## 6. Look and feel

Match the product so the jump from site to app feels seamless.

| Item | Value |
|---|---|
| Main colour ("Night") | `#0B0D12` — primary buttons, headings, dark sections |
| Brand accent ("Neon Red") | `#FF1F3D` — icons, highlights, small bars, focus rings. **Not** for small text |
| Accent for filled buttons ("Crimson") | `#C40F2E` with white text |
| Accent tint | `#FFF0F2` — subtle backgrounds |
| Page background | `#F7F8FA` |
| Heading font | Sora (500/600/700) |
| Body font | Inter |
| Monospace (codes, asset tags) | JetBrains Mono |
| Corners | Rounded (about 10–12 px on cards) |

- Style: clean, modern B2B SaaS; lots of white space; real product screenshots rather than stock photos.
- Logo files (from the app repo's `public/` folder): `atlas_mark.png` (for light backgrounds), `atlas_mark_white.png` (dark backgrounds), `atlas_mark_black.png`. Note: the logo artwork still reads "Atlas"; write the product name in text as **Atlas-V** next to it. **[OWNER]** may supply an updated logo.
- Accessibility: WCAG 2.1 AA contrast, keyboard navigation, alt text on every image, visible focus rings, `prefers-reduced-motion` respected.
- Fully responsive; most Indian B2B visitors will open it on a phone first.

### Screenshots

Take them from the demo tenants (section 7), never from a real customer. Suggested set: Dashboard, Asset 360 page, ticket with SLA pill, public QR scan page on a phone, Visit hub on a phone, Contracts / AMC list, Vendor AMC page, ITSM report, customer portal. Save as optimised WebP with width/height set. **[OWNER]** can supply these if you cannot log in.

---

## 7. Live demo page (`/demo`) — important

The Atlas-V app already contains two demo companies filled with realistic, made-up data. Visitors log in to them directly; there is no sign-up.

Show two columns (or tabs), one per demo company. For each login, show a card with: role name, one line on what to try, the email (with a copy button), and a **"Log in as …"** button that opens the login page in a new tab.

### Demo Internal IT (a company with branches in Bengaluru)

| Role | Email | Log in at | Try this |
|---|---|---|---|
| Tenant Admin | `admin.it@demo.atlas-v.test` | `/login` | Dashboard, assets by Department and Location, Vendor AMCs, reports |
| Technician | `arjun.it@demo.atlas-v.test` | `/login` | Ticket queue, SLA timers, resolve a ticket |
| Employee | `rohit.it@demo.atlas-v.test` | `/login` | Self-service: raise a request, follow a ticket |

### Demo Service Company (an IT service company with three customers)

| Role | Email | Log in at | Try this |
|---|---|---|---|
| Tenant Admin | `admin.sc@demo.atlas-v.test` | `/login` | Customers, AMCs, purchase orders, stock |
| Technician | `suresh.sc@demo.atlas-v.test` | `/login` | My Visits, diagnosis and estimate on a phone |
| Customer (portal) | `manager@lakeview.demo.atlas-v.test` | `/portal/login` | Customer portal: tickets, assets, returns |

Full login URLs: `https://atlas.tenzoredge.com/login` and `https://atlas.tenzoredge.com/portal/login`.

**Password**: one shared demo password for all of these. **[OWNER]** will give it to you; put it in a single config value (for example `DEMO_PASSWORD` in the site config), show it on the page with a copy button, and never hard-code it in several places.

Notes to show on the page:
- "This is shared demo data. Anyone can see what you type; please don't enter real or personal information."
- "Demo data is reset regularly." (**[OWNER]** confirms the schedule.)
- Emails in the demo are not delivered anywhere.

Below the cards: "Want a guided tour instead?" → `/contact`.

The app's login form takes email and password; it does not accept them in the URL. Do not try to auto-fill or auto-log-in; just open the login page.

---

## 8. Pricing page

Decided so far: **fixed, low-priced plans per company** (not per technician or per user). Extra paid items: message credits, QR sticker packs, paid support. A self-hosted yearly licence is planned but not yet available.

**[OWNER]** has not set plan names, prices or limits. Build the page with three plan cards from a single data file (name, price per month in ₹, billed yearly/monthly note, feature bullets, CTA), filled with placeholders like "Starter / Growth / Business — ₹ — contact us". Every CTA goes to `/contact?plan=<name>`. Add a "Add-ons" row (QR sticker packs, paid support) and a short FAQ.

---

## 9. Contact / Book a demo form

Fields: name*, company*, work email*, phone (Indian format, optional), company type* (IT service company / Internal IT team / Other), number of assets (ranges), message, plan (pre-filled from `?plan=`). Consent checkbox for being contacted.

- Validate on the client and on submit; show a clear thank-you state.
- Spam protection: honeypot field plus a time-to-submit check (no CAPTCHA unless the owner asks).
- Delivery: **[OWNER]** to choose. Build it against a single submit function so the target is easy to swap. Recommended: a small serverless function that sends the lead by email through Resend (the company already uses Resend for the app). Do not add a paid third-party form service without asking.
- Never put API keys in client code.

---

## 10. Technical requirements

- **Framework**: Next.js (App Router) with static export, TypeScript and Tailwind CSS, so it matches the app's stack. Astro is an acceptable alternative if you justify it. The contact-form function is the only server-side piece.
- **Hosting**: **[OWNER]** to choose. It must work as plain static files behind Nginx (the company's existing server) and also deploy to Vercel without changes.
- **Content**: keep copy, features, demo logins and plans in typed data files (for example `content/*.ts`), not scattered in components, so the owner can edit them.
- **Performance**: Lighthouse 90+ for Performance, Accessibility, Best Practices and SEO on mobile. Self-host fonts. Optimise images.
- **SEO**: per-page titles and descriptions, Open Graph and Twitter images, `sitemap.xml`, `robots.txt`, canonical URLs, JSON-LD `SoftwareApplication` and `Organization`. Target phrases: "IT asset management software India", "AMC management software", "IT service desk software", "IT helpdesk for service companies".
- **Analytics**: **[OWNER]** to choose; leave one place to add a script. No tracking cookies without a consent banner.
- **Links to the app** open in a new tab with `rel="noopener"`.
- **Quality**: TypeScript strict, ESLint clean, no console errors; README with how to run, build, deploy and edit content.

---

## 11. Writing style

- Plain, direct English for Indian business owners and IT managers. Short sentences. No buzzwords ("revolutionary", "synergy", "AI-powered").
- Say "AMC", "technician", "branch", "customer"; explain ITAM/ITSM the first time.
- Write numbers and currency the Indian way (₹, lakh if needed).
- Product name is always **Atlas-V** (capital A, hyphen, capital V).

---

## 12. Definition of done

- [ ] All pages in section 5 built and responsive (360 px to 1440 px).
- [ ] Demo page shows all six logins from data, with copy buttons and working links.
- [ ] Header "Log in" and "Try the demo" work on every page.
- [ ] Contact form validates, blocks bots, and shows a thank-you; submit target configurable.
- [ ] Lighthouse mobile scores 90+ in all four categories.
- [ ] No claims beyond section 4.
- [ ] Every **[OWNER]** item listed in the hand-over notes with the placeholder you used.

## 13. Open items for the owner

1. Website domain.
2. Shared demo password, and how often demo data is reset.
3. Plan names, prices and limits.
4. Contact email and phone for the footer and form delivery target.
5. Hosting (company server or Vercel) and analytics tool.
6. Privacy policy and terms text.
7. Updated logo reading "Atlas-V" (optional).
8. Product screenshots, if the developer cannot log in to the demo.
