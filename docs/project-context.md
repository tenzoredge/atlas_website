# Atlas-V Project Context
**Generated:** 2026-06-05 | **Version:** 4.0 | **Status:** Brownfield Enhancement Phase

---

## Executive Summary

**Atlas-V** is a multi-tenant SaaS platform for IT Asset Management (ITAM) + Service Desk built on Next.js 16.2 + Prisma + MySQL. It serves Tenzor Edge's managed IT services business and is positioned for broader B2B SaaS resale.

**Current State:** 
- ✅ Core platform 80% complete (18 test suites passing)
- ✅ Multi-tenant isolation with row-level security
- ✅ 15+ feature modules implemented
- ✅ Role-based access control (4 levels)
- ⏳ Ready for Phase 2 expansion (payments, API, advanced analytics)

**Key Business Model:** AMC (Annual Maintenance Contracts) + on-demand service + margin on device/license sales

---

## Architecture Overview

### Technology Stack

| Tier | Technology | Version |
|------|-----------|---------|
| **Frontend** | React 19.2 + Next.js App Router | 16.2.1 |
| **Language** | TypeScript | 5.x |
| **ORM** | Prisma | 5.22 |
| **Database** | MySQL | 8.0+ |
| **Auth** | NextAuth v5 (JWT) | 5.0-beta.30 |
| **UI Framework** | shadcn/ui (Materio) | Latest |
| **Styling** | Tailwind CSS | 4.x |
| **Forms** | React Hook Form + Zod | Latest |
| **Email** | Nodemailer / Resend | 8.0 / 6.12 |
| **Testing** | Vitest + Testing Library | 4.1.5 / 16.3 |
| **Deployment** | PM2 (Node.js) | 5.x |
| **Build** | Turbopack (Next.js native) | Enabled |

### Multi-Tenancy Architecture

**Isolation Model:** Row-Level Security via Prisma Extension
```
src/modules/core/prisma-extension.ts
├── Automatic tenantId injection on all queries
├── 32 models included in tenant scope
├── Raw PrismaClient for platform-level (superadmin, plans)
└── Transparent to application code
```

**TENANT_MODELS Set (32 models):**
Organization, User, Location, Manufacturer, AssetType, Vendor, Customer, CustomerContact, Asset, AssetHistory, SoftwareLicense, LicenseAssignment, Contract, ContractRenewal, SLADefinition, WorkflowConfig, Ticket, TicketComment, TicketWorkLog, Component, ComponentTransaction, Accessory, AccessoryAssignment, PortalTicket, KnowledgeArticle, AssetLease, ReturnRequest, Order, and others.

**Foreign IDs from input:** the extension scopes `where` and stamps `tenantId` on creates, but it does not check IDs inside `data` (`assetId`, `customerId`, …), and models without a `tenantId` column (e.g. `ContractAsset`) are not scoped at all. Every foreign ID received from a form or argument goes through `assertOwned(db, "<delegate>", id)` (`src/modules/core/assert-owned.ts`) before the write; return `notFoundResult(err)` from the action's `catch`. Pass `{ required: true }` for path IDs and required arguments (an empty one is then "not found" instead of "none").

**Role checks:** writes start with `const denied = await denyBelow("TECHNICIAN" | "ORG_ADMIN"); if (denied) return denied` (`src/modules/core/role-guards.ts`). Master data, knowledge, licenses and asset assignment need TECHNICIAN; user management, SLAs and organisation settings need ORG_ADMIN. Roles granted from a tenant must pass `isTenantRole` (never SUPERADMIN), and user-changing actions use `assertManageableUser` so only a super admin can change a super admin.

### Security & Access Control

**Role Hierarchy:**
```
SUPERADMIN (4) → ORG_ADMIN (3) → TECHNICIAN (2) → ENDUSER (1)
```

**Features by Role:**
- **SUPERADMIN:** All features + tenant management + plan assignment
- **ORG_ADMIN:** Masters, settings, user management, all modules
- **TECHNICIAN:** Assets, tickets, components, accessories (can't manage users)
- **ENDUSER:** View assigned assets, self-service tickets, portal access only

**Session Management:**
- Main app: JWT via NextAuth (15-min idle timeout)
- Customer portal: HMAC-SHA256 signed cookies (8-hour expiry)
- Password reset: Token-based with 15-min expiry

---

## Current Feature Modules (15 Implemented)

### 1. **Asset Management** (`/assets`)
- **Status:** ✅ Production-ready
- **Features:** 
  - Full lifecycle: Purchase → Assign/Lease/Sell → Return/Transfer → Scrap
  - Asset statuses: AVAILABLE, ASSIGNED, MAINTENANCE, RETIRED, DISPOSED
  - Bulk CSV import with validation
  - QR code labels (print-ready)
  - Asset history audit trail
- **Entities:** Asset, AssetHistory, AssetType, Manufacturer
- **Gaps:** Advanced lifecycle workflows (conditional transitions)

### 2. **Software Licenses** (`/licenses`)
- **Status:** ✅ Production-ready
- **Features:**
  - Track OEM/Retail/Volume/Subscription/Open Source licenses
  - Seat management (assigned to assets or users)
  - Expiry tracking and renewal alerts
  - Can be sold to customers (NEW)
- **Entities:** SoftwareLicense, LicenseAssignment
- **Gaps:** License pooling, compliance tracking

### 3. **Service Desk** (`/service`)
- **Status:** ✅ Production-ready
- **Features:**
  - 6 ticket types: INCIDENT, SERVICE_REQUEST, IT_REQUEST, ASSET_REQUEST, COMPONENT_REQUEST, ACCESSORY_REQUEST
  - SLA tracking (response/resolution due with breach detection)
  - Priority-based SLA windows (LOW/MEDIUM/HIGH/CRITICAL)
  - Internal + external comments with email notifications
  - Work logs with billable hours tracking
  - CSAT ratings (1-5 stars + comments)
  - Auto-escalation on SLA breach (cron: `/api/cron/ticket-escalation`)
- **Entities:** Ticket, TicketComment, TicketWorkLog, SLADefinition, PortalTicket
- **Gaps:** Custom SLA rules per customer, AI-powered ticket triage

### 4. **Masters (Administration)** (`/masters/*`)
- **Status:** ✅ 80% complete
- **Modules:**
  - Customers (with nested contact management) ✅
  - Employees / Users ✅
  - Vendors ✅
  - Manufacturers ✅
  - Asset Types (with custom fields) ✅
  - Locations (with organization linking) ✅
  - Onboarding (superadmin-only) ✅
- **Gaps:** Bulk import, data validation rules, audit trail per entity

### 5. **Components (Spare Parts)** (`/components`)
- **Status:** ✅ Production-ready
- **Features:**
  - Categories: RAM, SSD, HDD, Toner, Battery, Adapter, Cable, Other
  - Stock tracking with cost
  - Assign to employees or sell to customers (with pricing)
  - Transaction history (PURCHASE, ISSUE, RETURN, SALE, ADJUSTMENT)
- **Entities:** Component, ComponentTransaction
- **Gaps:** Low-stock alerts, reorder points

### 6. **Accessories (Peripherals)** (`/accessories`)
- **Status:** ✅ Production-ready
- **Features:**
  - Categories: Mouse, Keyboard, Headphone, Pendrive, Webcam, Monitor, Docking Station, Other
  - Assign to employees or sell to customers
  - Transaction tracking
- **Entities:** Accessory, AccessoryAssignment
- **Gaps:** Same as Components

### 7. **Leases** (`/leases`)
- **Status:** ✅ Production-ready
- **Features:**
  - Link assets to customers with monthly rent + security deposit
  - Auto status transitions (asset becomes ASSIGNED on lease create)
  - Overdue detection
  - Financial summary
  - Return request integration
- **Entities:** AssetLease, ReturnRequest
- **Gaps:** Rent escalation, early termination penalties

### 8. **Orders & Quotes** (`/orders`)
- **Status:** ✅ Production-ready
- **Features:**
  - SALE or QUOTE order types per customer
  - Dynamic line item builder
  - Tax calculation
  - Status workflow: DRAFT → CONFIRMED → FULFILLED / CANCELLED
- **Entities:** Order
- **Gaps:** Payment integration, fulfillment tracking

### 9. **Contracts (AMC)** (`/contracts`)
- **Status:** ✅ Production-ready
- **Features:**
  - Types: AMC, On-Demand, Warranty, Subscription
  - Expiry tracking with EXPIRING_SOON detection
  - Link to SLA definitions
- **Entities:** Contract, ContractAsset, ContractRenewal
- **Gaps:** Contract templates, renewal automation

### 10. **Knowledge Base** (`/knowledge`)
- **Status:** ✅ Production-ready
- **Features:**
  - Public articles visible to staff + portal users
  - Category tagging
  - Author tracking
- **Entities:** KnowledgeArticle
- **Gaps:** Search, versioning, approval workflow

### 11. **Customer Portal** (`/portal/*`)
- **Status:** ✅ Production-ready
- **Features:**
  - Separate login for customer contacts
  - View assigned assets, leases
  - Submit support tickets
  - Track ticket status + CSAT
  - Submit return requests
  - Access knowledge base
  - Portal credentials can be set on contact create (NEW)
- **Entities:** PortalTicket, ReturnRequest
- **Gaps:** Mobile-responsive PWA, chat support

### 12. **Returns Management** (`/returns`)
- **Status:** ✅ Production-ready
- **Features:**
  - Customer submits return via portal
  - Staff approval workflow: PENDING → APPROVED → COMPLETED
  - Auto-closes lease and marks asset AVAILABLE
- **Entities:** ReturnRequest (via portal), AssetLease
- **Gaps:** Damage assessment, refund calculation

### 13. **Reports** (`/reports`)
- **Status:** ✅ Core metrics ready
- **Features:**
  - Revenue by type (sales, leases, AMC)
  - Top customers by spend
  - SLA compliance dashboard
  - Asset inventory summary
- **Gaps:** Advanced filtering, date ranges, drill-down analysis, export to PDF/Excel

### 14. **Settings** (`/settings/*`)
- **Status:** ✅ Partially complete
- **Modules:**
  - Organization settings ✅
  - Users & Roles ✅
  - SLA Definitions ✅
  - Logo upload (NEW - Atlas branding)
- **Gaps:** Email templates, notification preferences, API keys, webhooks

### 15. **Super Admin** (`/superadmin/*`)
- **Status:** ✅ Core features ready
- **Modules:**
  - Tenant management ✅
  - Plan tiers (FREE/STARTER/PROFESSIONAL/ENTERPRISE) ✅
  - Plan assignment with 365-day subscriptions ✅
  - Onboard new tenant (creates org + superadmin user) ✅
- **Gaps:** Usage analytics, payment integration (Razorpay), billing history

---

## Database Schema Summary

**49 Models** organized in 5 domains:

### Platform & Auth (2 models)
- Organization, User

### Masters & Reference (6 models)
- Location, Manufacturer, AssetType, Vendor, Customer, CustomerContact

### Asset Lifecycle (5 models)
- Asset, AssetHistory, AssetLease, AssetType, AssetImport (planned)

### License Management (2 models)
- SoftwareLicense, LicenseAssignment

### Service Desk (5 models)
- Ticket, TicketComment, TicketWorkLog, PortalTicket, SLADefinition

### Contract & Order (5 models)
- Contract, ContractAsset, ContractRenewal, Order, OrderItem (planned)

### Stock & Inventory (6 models)
- Component, ComponentTransaction, Accessory, AccessoryAssignment, ReturnRequest, StockAdjustment (planned)

### Knowledge & Portal (2 models)
- KnowledgeArticle, WorkflowConfig

### Billing (3 models)
- Plan, PlanFeature, TenantSubscription

### Geography (2 models)
- CountryMaster, StateMaster

**Total: 45 active + 4 planned = 49 models**

---

## Recent Work (Last 3 Commits)

1. ✅ **Fixed:** Forgot password reset flow
   - Added `/reset-password` to public routes (auth.config.ts)
   - Improved token extraction with useEffect (reset-password/page.tsx)

2. ✅ **Implemented:** Issues #3, #5, #7, #9
   - Component/Accessory sell pricing
   - License sell to customer
   - Customer portal credentials on create
   - Logo upload (Atlas branding)

3. ✅ **Added:** BMAD Setup Documentation
   - Prerequisites guide
   - Agent descriptions
   - Workflow phases

---

## Framework Gotchas and House Rules (from the Epic 1–3 retrospectives)

Every one of these cost a review fix or a failed live run. Check new code against them before review.

**Next.js 16 / React 19**
- Every export of a `"use server"` file is a public endpoint. Helpers that must not be callable from the browser go in a plain module.
- React 19 resets a form after its action runs: keep entered values in state, or re-fill them from the result.
- `next start` serves only the `public/` files that existed when it started. Uploaded files need a route handler (see `src/app/uploads/logos/[file]/route.ts`).
- Server Actions have a 2 MB body limit for the whole request (`next.config.ts`). Larger uploads go to an `/api` route.
- `/api` is outside the proxy matcher. Each `/api` route checks access itself (`auth()`, `isCronAuthorized()` or `getPortalSession()`); `src/test/api-route-guards.test.ts` enforces this.
- In `next.config.ts` headers, the last matching rule wins, and the site-wide CSP replaces a route's own CSP. Stricter policies are added as later rules.
- `NEXT_PUBLIC_APP_URL` is baked in at build time. Use `appUrl()` (`src/lib/app-url.ts`); it never falls back to localhost in production.

**Database**
- On Windows, `lower_case_table_names=1` turns table names in generated migrations to lower case. Write migration SQL with the exact model names (`` `TicketComment` ``).
- The running dev server locks Prisma's engine DLL, so `prisma generate` fails with EPERM. The generated JS and types still update; restart the dev server to load them.
- Check-then-write is a race. Use a conditional `updateMany` (check `count`), a transaction, or a unique constraint. Numbers come from `nextNumber()`, never `count() + 1`.
- The fake tenant DB never fails and ignores `orderBy`. Anything about concurrency, deadlocks or real SQL needs a live run on MySQL.

**Input from the public (Scan Page, portal, emails)**
- Escape every value put into HTML (`escapeHtml`). Strip line breaks from email subjects. Cap text at its column length (191 for `String`).
- Spreadsheet exports neutralise values starting with `= + - @`.
- Parse HTML, SVG and images with a maintained library (DOMPurify, sharp), never with regexes.
- Re-check tenant and organisation `isActive`, and tag `status`, on every public path.

**Emails**
- Every email to a tenant's users or customers goes through the outbox (`enqueue` / `enqueueAndSend` in `src/lib/email-outbox.ts`), with `tenantEmailContext()` for the tenant's name, logo (PNG) and Tenant Kind wording. `sendEmail` is for platform alerts only; a test enforces this.

**Wording**
- "Customer" in fixed text goes through the tenant profile (`labels.customer`, `tenantText`). A wording change comes with a list of the exact strings that must stay the same, and a test for them.

**Process**
- Run every story on `next start` with temporary data before review, and remove the data afterwards.
- Deferred items addressed to a future story are checked when that story is reviewed.

---

## Known Gaps & Technical Debt

### High Priority (Phase 2)
1. **Payment Integration** — Razorpay for plan subscriptions and customer orders
2. **API Tier** — REST API for PROFESSIONAL/ENTERPRISE customers
3. **Email Templates** — Configurable per tenant (today: fixed templates with the tenant's name, logo and wording)
4. **Advanced Reporting** — Date range filters, drill-down, export to PDF/Excel
5. **Bulk Operations** — Batch asset updates, bulk customer import

### Medium Priority
1. **Mobile Portal** — PWA for customer self-service
2. **AI Features** — Ticket triage, knowledge base search
3. **Custom Fields** — Per-tenant customization of asset/ticket fields
4. **Webhooks** — Event-driven integrations (third-party tools)
5. **Activity Audit Log** — Per-tenant change tracking for ISO compliance

### Low Priority
1. Asset depreciation tracking
2. Component pooling across locations
3. Automated SLA alerts (email/SMS)
4. Custom domain support (ENTERPRISE)
5. Mobile app (native iOS/Android)

---

## Deployment Status

**Development:** ✅ Running locally (`npm run dev`)
**Build:** ✅ Production build passing (Turbopack)
**Testing:** ✅ 18 tests passing (Vitest)
**Deployment:** 📋 Planned for EC2 (Linux) self-hosted with PM2

**Deployment Plan Created:** See `DEPLOYMENT.md`
- PM2 process manager
- Nginx reverse proxy with SSL/TLS
- MySQL on separate RDS or self-hosted
- Environment variables for production
- Manual deployment workflow (git-based)

---

## Roadmap Phases (Detailed in ROADMAP.md)

**Phase 1 (Current):** Core ITAM + Service Desk ✅
**Phase 2 (6-8 weeks):** Payments + API + Advanced Reporting
**Phase 3 (8-10 weeks):** Mobile portal + AI features + Custom fields
**Phase 4 (Ongoing):** Scale, compliance (ISO 27001), multi-region

---

## Key Constraints & Assumptions

### Constraints
1. **Database:** MySQL 8.0+ (no transactions across tenants)
2. **Hosting:** Self-hosted EC2 (no Serverless for now)
3. **Email:** Nodemailer or Resend (no SMS yet)
4. **Scale:** Up to 100 tenants initially; plan for 1000+ later
5. **Development:** TypeScript strict mode, no any casts except Prisma quirks

### Assumptions
1. Customers (contacts) can have portal access if email + password set
2. Assets are immutable once sold (no resale)
3. Service desk is ticket-centric (not incident-focused)
4. Leases are always customer-linked (not employee)
5. Components/accessories are fungible (no serial tracking)

---

## File Structure (Quick Reference)

```
src/
├── app/                           # Next.js pages & API routes
│   ├── assets/                    # Asset management
│   ├── service/                   # Service desk
│   ├── licenses/                  # License management
│   ├── [...]
│   └── api/                       # API routes + crons
├── modules/                       # Feature modules
│   ├── assets/                    # Asset actions + UI
│   ├── service/                   # Ticket actions + UI
│   ├── core/                      # Shared: Prisma extension, auth
│   ├── [...]
├── components/                    # Reusable UI components
├── lib/                           # Utilities & helpers
│   ├── email.ts                   # Email templates
│   ├── portal-session.ts          # Customer portal session
│   └── [...]
└── auth.ts                        # NextAuth configuration

prisma/
├── schema.prisma                  # Database schema (49 models)
└── seed.ts                        # Initial seed (superadmin + demo tenant)
```

---

## How to Extend

**To add a new feature module:**
1. Add model(s) to `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <change>` and commit the migration folder (`prisma db push` is for local experiments only — never on shared or production databases)
3. Create `src/modules/<name>/actions.ts` with server functions
4. Build pages under `src/app/<name>/`
5. Add nav entry in `src/components/nav-main.tsx`

**To add a new tenant-scoped model:**
- Add model name to `TENANT_MODELS` set in `prisma-extension.ts`
- All queries will auto-filter by tenantId

---

## Useful Commands

```bash
# Development
npm run dev                    # Start dev server
npm run test:watch            # Watch tests

# Build & Deploy
npm run build                 # Tests + production build
npm run build:next            # Build only (skip tests)

# Database
npx prisma migrate dev --name <change>   # Create + apply a migration (dev)
npx prisma migrate deploy     # Apply pending migrations (prod/CI; scripts/deploy.sh does this)
npx prisma db push            # Local experiments only — never on shared/production DBs
# Existing local DB created with db push: baseline once (docs/deployment.md, "Changing the schema")
npx prisma db seed            # Seed initial data
npx prisma studio            # GUI for data inspection

# Type Generation
npx prisma generate          # Regenerate Prisma client types
```

---

## Contact & Business Context

**Owner:** Chandan Tukee (Tenzor Edge)
**Business:** IT services in India (devices, CCTV, UPS, AC, generators, licenses)
**Revenue Model:** AMC (core) + on-demand service + margin on sales
**Goal:** Internal tool + SaaS product for resale
**Compliance:** ISO 27001 audit trail required

---

*Last Updated: 2026-06-05 | Maintenance: Update as features are added or architecture evolves*
