export type AudienceTag = "both" | "service" | "internal";

export interface FeatureItem {
  text: string;
  audience: AudienceTag;
}

export interface FeatureGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  groupAudience: AudienceTag;
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
    frame?: "browser" | "phone";
  };
  items: FeatureItem[];
}

export const featuresPageContent = {
  eyebrow: "Features",
  title: "Everything your team needs to run IT smoothly",
  lead: "Track hardware, handle support tickets, coordinate field visits and stay ahead of AMC renewals — all in one place. Filter below to see what fits your team.",
  groups: [
    {
      id: "asset-management",
      title: "Asset management (ITAM)",
      subtitle:
        "Keep a complete, searchable register of every piece of hardware, spare part and software licence.",
      icon: "boxes",
      groupAudience: "both",
      screenshot: {
        src: "/screens/asset-360.png",
        alt: "Real Atlas-V Asset 360 page showing Latitude 5440 details, owner, purchase price ₹72,000, and warranty status",
        caption: "Asset 360 — Demo Internal IT tenant",
        frame: "browser",
      },
      items: [
        {
          text: "Asset register for computers, CCTV, UPS, AC, generators, network gear and more; unique serial numbers.",
          audience: "both",
        },
        {
          text: "Lifecycle actions with history: assign, return, transfer, repair, retire, dispose.",
          audience: "both",
        },
        {
          text: "Asset 360 page: details, owner, tickets, visits, contracts, purchase and warranty in one view.",
          audience: "both",
        },
        {
          text: "Warranty tracking and \"expiring soon\" lists.",
          audience: "both",
        },
        {
          text: "Import from CSV with a readiness check; search, filters, CSV export.",
          audience: "both",
        },
        {
          text: "Components and accessories with stock levels and minimum-stock alerts.",
          audience: "both",
        },
        {
          text: "Software and installations; licence register with seats used vs owned and \"over by N\" warnings.",
          audience: "both",
        },
      ],
    },
    {
      id: "qr-asset-tags",
      title: "QR asset tags",
      subtitle:
        "Make reporting fast and accurate from the floor, without forcing people to remember asset numbers.",
      icon: "qr-code",
      groupAudience: "both",
      screenshot: {
        src: "/screens/qr-scan-phone.png",
        alt: "Real Atlas-V public QR scan page on mobile showing an active report warning for Online UPS 3 kVA",
        caption: "Public QR scan page (mobile) — no login required",
        frame: "phone",
      },
      items: [
        {
          text: "A QR sticker with a short code on every asset; print labels.",
          audience: "both",
        },
        {
          text: "Public scan page: scan, see the asset, report a problem with a photo — no login.",
          audience: "both",
        },
        {
          text: "\"Already reported\" warning to avoid duplicate tickets.",
          audience: "both",
        },
        {
          text: "Tag-as-you-go: register a new asset on site by scanning an unused sticker.",
          audience: "both",
        },
      ],
    },
    {
      id: "service-desk",
      title: "Service desk (ITSM)",
      subtitle:
        "Bring incidents and standard requests from every channel into one queue with clear SLA timers.",
      icon: "life-buoy",
      groupAudience: "both",
      screenshot: {
        src: "/screens/ticket-sla.png",
        alt: "Real Atlas-V ticket TKT-000002 showing Responded first-response SLA and 15 hours business time remaining",
        caption: "Ticket detail with SLA Status — Demo Internal IT tenant",
        frame: "browser",
      },
      items: [
        {
          text: "One ticket system for incidents and requests from staff, portal, self-service and QR scans.",
          audience: "both",
        },
        {
          text: "Priority from Impact × Urgency; Categories; technician Groups and queues.",
          audience: "both",
        },
        {
          text: "SLA targets per Priority in business hours, with holidays; clock pauses while waiting for the customer; \"at risk\" warning emails; at-risk and breached views.",
          audience: "both",
        },
        {
          text: "Resolve with a written Solution; requester can say \"Not fixed\"; reopen; auto-close after 7 days.",
          audience: "both",
        },
        {
          text: "Public follow-ups and private internal notes; full status history.",
          audience: "both",
        },
        {
          text: "Service Catalogue with request forms and 12 standard requests.",
          audience: "both",
        },
        {
          text: "Knowledge Base: internal and public articles, linked to tickets.",
          audience: "both",
        },
      ],
    },
    {
      id: "field-service-visits",
      title: "Field service visits",
      subtitle:
        "Guide technicians through on-site work from their phone and keep customers informed.",
      icon: "wrench",
      groupAudience: "service",
      screenshot: {
        src: "/screens/visit-hub-phone.png",
        alt: "Real Atlas-V mobile visit detail showing scheduled Diagnose visit with Next step Start the visit when you arrive",
        caption: "Technician mobile Visit view — Demo Service Company",
        frame: "phone",
      },
      items: [
        {
          text: "Schedule a visit with a time window and technician; \"My Visits\" on the phone.",
          audience: "service",
        },
        {
          text: "Guided steps: diagnosis, estimate, parts used (covered or chargeable), work done.",
          audience: "service",
        },
        {
          text: "Customers see visits on their ticket and get confirmation emails.",
          audience: "service",
        },
      ],
    },
    {
      id: "contracts-and-amc",
      title: "Contracts and AMC",
      subtitle:
        "Stay on top of Annual Maintenance Contracts, coverage rules and upcoming renewals.",
      icon: "file-text",
      groupAudience: "both",
      screenshot: {
        src: "/screens/contracts-amc.png",
        alt: "Real Atlas-V Contracts list showing active AMC contracts worth ₹60,000",
        caption: "Contracts & AMC register — Demo Service Company",
        frame: "browser",
      },
      items: [
        {
          text: "Contracts register with signed documents stored privately.",
          audience: "both",
        },
        {
          text: "AMC templates, coverage levels, exclusions, preventive-visit entitlement.",
          audience: "service",
        },
        {
          text: "\"Covered or chargeable?\" suggestion during diagnosis.",
          audience: "service",
        },
        {
          text: "Vendor AMCs for the contracts you buy.",
          audience: "internal",
        },
        {
          text: "Emails 30 days before and on expiry; \"ending\" and \"ended, not renewed\" lists.",
          audience: "both",
        },
      ],
    },
    {
      id: "procurement-and-stock",
      title: "Procurement and stock",
      subtitle:
        "Order equipment from vendors, record deliveries, and keep assets and licences in sync.",
      icon: "shopping-cart",
      groupAudience: "both",
      screenshot: {
        src: "/screens/purchase-orders.png",
        alt: "Real Atlas-V Purchase Orders screen showing PO-00001 Metro Electronics Distributors Partly received ₹50,000.00",
        caption: "Purchase Orders — Demo Service Company",
        frame: "browser",
      },
      items: [
        {
          text: "Purchase orders with tax amounts, emailed to the vendor as a branded PDF.",
          audience: "both",
        },
        {
          text: "Inwards (goods received), full or partial, that create assets, stock and licence seats.",
          audience: "both",
        },
        {
          text: "Sales orders, quotes, leases and customer returns.",
          audience: "service",
        },
      ],
    },
    {
      id: "portals",
      title: "Portals",
      subtitle:
        "Dedicated self-service views so customers and employees stop chasing updates by phone.",
      icon: "layout-grid",
      groupAudience: "both",
      screenshot: {
        src: "/screens/customer-portal.png",
        alt: "Real Atlas-V customer portal dashboard for Lakeview Dental Clinic showing assets, open tickets, and active contracts",
        caption: "Customer Portal — Lakeview Dental Clinic (demo)",
        frame: "browser",
      },
      items: [
        {
          text: "Customer portal for service companies' customers.",
          audience: "service",
        },
        {
          text: "Employee self-service.",
          audience: "internal",
        },
      ],
    },
    {
      id: "dashboard-and-reports",
      title: "Dashboard and reports",
      subtitle:
        "See today's bottlenecks at a glance and export any report to CSV.",
      icon: "bar-chart-3",
      groupAudience: "both",
      screenshot: {
        src: "/screens/itsm-report.png",
        alt: "Real Atlas-V reports overview showing SLA compliance, ticket breakdown, and asset summary bars with CSV export",
        caption: "Reports overview with CSV export — Demo Internal IT",
        frame: "browser",
      },
      items: [
        {
          text: "Dashboard: open tickets, SLA at risk, assets by status, POs awaiting delivery, warranties and contracts ending — every number clicks through to its list.",
          audience: "both",
        },
        {
          text: "Service-desk reports (tickets per period, by status/priority/category/technician, SLA met vs breached).",
          audience: "both",
        },
        {
          text: "Asset reports (by type, status, department, location; licences; warranties; low stock; purchases per vendor).",
          audience: "both",
        },
        {
          text: "CSV export everywhere.",
          audience: "both",
        },
      ],
    },
    {
      id: "platform",
      title: "Platform",
      subtitle:
        "Cloud-hosted, multi-tenant, mobile-friendly and ready for daily operational use.",
      icon: "shield-check",
      groupAudience: "both",
      items: [
        {
          text: "Multi-tenant cloud; each company's data kept separate.",
          audience: "both",
        },
        {
          text: "Your logo on screens, PDFs and emails.",
          audience: "both",
        },
        {
          text: "Roles: Tenant Admin, Technician, Employee, Customer Manager.",
          audience: "both",
        },
        {
          text: "Works on phones.",
          audience: "both",
        },
        {
          text: "Nightly backups with tested restore; uptime monitoring.",
          audience: "both",
        },
        {
          text: "Import users and manufacturers from CSV.",
          audience: "both",
        },
      ],
    },
  ] satisfies FeatureGroup[],

  roadmap: {
    eyebrow: "On our roadmap",
    title: "Planned next — not released yet",
    items: [
      {
        title: "Self-hosted option",
        description: "Planned yearly licence for teams that need to run Atlas-V on their own servers.",
      },
      {
        title: "Integrations",
        description: "Connections with external business tools are planned for a future release.",
      },
    ],
  },
} as const;
