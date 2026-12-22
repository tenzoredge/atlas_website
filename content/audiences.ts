import type { FaqItem } from "./faq";

export interface AudienceBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface AudienceScreenshot {
  src: string;
  alt: string;
  caption: string;
  frame?: "browser" | "phone";
}

/** A cost the company carries today, and what Atlas-V changes. */
export interface AudienceLeak {
  before: string;
  after: string;
  /** The part of Atlas-V that does it. */
  by: string;
}

export interface AudienceStep {
  icon: string;
  label: string;
  detail: string;
}

export interface AudienceRole {
  role: string;
  /** Product role name, when there is one. */
  productRole?: string;
  gains: string[];
}

export interface AudienceProfile {
  key: "service" | "internal";
  switchLabel: string;
  cardTitle: string;
  productLabel: string;
  shortDescription: string;
  cardBullets: string[];
  href: string;
  ctaLabel: string;
  page: {
    eyebrow: string;
    title: string;
    lead: string;
    heroScreen: AudienceScreenshot;
    value: { title: string; lead: string; leaks: AudienceLeak[] };
    flow: { title: string; lead: string; steps: AudienceStep[] };
    introHeading: string;
    introBody: string;
    benefits: AudienceBenefit[];
    roles: { title: string; lead: string; items: AudienceRole[] };
    screenshots: AudienceScreenshot[];
    demoRoleHint: string;
    faqTitle: string;
    faqs: FaqItem[];
  };
}

export const audiences: Record<"service" | "internal", AudienceProfile> = {
  service: {
    key: "service",
    switchLabel: "I run an IT service company",
    cardTitle: "For IT service companies",
    productLabel: "Service Provider mode",
    shortDescription:
      "Sell, lease and maintain computers, CCTV, UPS, AC, generators and networks under AMCs.",
    cardBullets: [
      "Customer list with each client's assets, AMCs & tickets",
      "Comprehensive / non-comprehensive AMCs & renewal reminders",
      "Guided field visits on the technician's phone",
      "Customer portal + no-login QR stickers",
    ],
    href: "/for-service-companies/",
    ctaLabel: "Explore Service Provider mode",
    page: {
      eyebrow: "For IT service companies",
      title: "Manage every customer, AMC and field visit in one place",
      lead: "Atlas-V helps IT service companies sell, lease and maintain equipment across customer sites without losing track of tickets, parts or contract renewals.",
      heroScreen: {
        src: "/screens/sc-dashboard.png",
        alt: "Real Atlas-V Service Company dashboard showing customer tickets, SLA breakdown, active assets, and POs awaiting inward",
        caption: "Service Company dashboard — live demo tenant",
        frame: "browser",
      },
      value: {
        title: "Where AMC businesses lose money",
        lead: "Not on big jobs. It slips out in the gaps between the call, the visit, the bill and the renewal. Here is what Atlas-V closes.",
        leaks: [
          {
            before: "A part is fitted under AMC that should have been billed.",
            after: "Each part on a visit is marked covered or chargeable, suggested from the AMC's coverage and exclusions.",
            by: "Field visits + AMC",
          },
          {
            before: "An AMC lapses because nobody watched the date.",
            after: "Reminders go out 30 days before and on the last day. Lapsed contracts wait in an \"ended, not renewed\" list.",
            by: "Contracts",
          },
          {
            before: "The customer can't see what their AMC fee bought them.",
            after: "A monthly AMC summary email shows each customer the work delivered, so renewals start from facts.",
            by: "AMC summary",
          },
          {
            before: "Your phone rings all day with \"any update?\"",
            after: "Customers follow tickets and visits in their own portal, with an email when a visit is booked.",
            by: "Customer portal",
          },
          {
            before: "You promise a response time you can't prove.",
            after: "SLA clocks run in business hours, warn before a breach, and report met against breached.",
            by: "Service desk",
          },
          {
            before: "Stock leaves the shelf with no record of where it went.",
            after: "Purchase orders, Inwards and stock levels, with parts used recorded on each visit.",
            by: "Procurement + stock",
          },
        ],
      },
      flow: {
        title: "One customer, from first quote to renewal",
        lead: "Every step writes to the same record, so nothing is typed twice and nothing falls between two people.",
        steps: [
          { icon: "file-text", label: "Quote & sell", detail: "Quotes, sales orders or a lease for the customer." },
          { icon: "qr-code", label: "Tag", detail: "A QR sticker on every asset you look after." },
          { icon: "life-buoy", label: "Report", detail: "The customer scans, uses the portal, or calls you." },
          { icon: "wrench", label: "Visit", detail: "Diagnosis, estimate, parts and work done on the phone." },
          { icon: "indian-rupee", label: "Bill", detail: "Covered work stays covered. Chargeable parts are clear." },
          { icon: "refresh", label: "Renew", detail: "Monthly summaries, then a reminder 30 days before the end." },
        ],
      },
      introHeading: "Built around AMC and field-service workflows",
      introBody:
        "Whether you look after computers, CCTV, UPS, AC, generators or network gear, every customer gets a clear record of their assets, contracts, tickets and visits.",
      benefits: [
        {
          icon: "users",
          title: "One list per customer",
          description:
            "Open any customer to see all their assets, active AMCs and open tickets together.",
        },
        {
          icon: "file-text",
          title: "AMCs with coverage clarity",
          description:
            "Set comprehensive or non-comprehensive coverage, exclusions and preventive visits. Renewal reminders fire 30 days before and on expiry.",
        },
        {
          icon: "wrench",
          title: "Guided field visits on phones",
          description:
            "Schedule visits with a time window and technician. Follow diagnosis, estimate, parts used (covered or chargeable) and work done from My Visits.",
        },
        {
          icon: "layout-grid",
          title: "Customer portal",
          description:
            "Separate portal login where customers raise and follow tickets, view their assets and request returns.",
        },
        {
          icon: "qr-code",
          title: "QR stickers on customer assets",
          description:
            "Anyone on site scans and reports a problem with a photo — no login. Duplicate warnings stop repeat tickets.",
        },
        {
          icon: "shopping-cart",
          title: "POs, sales, quotes & leases",
          description:
            "Run purchase orders with tax amounts, Inwards (goods received), stock levels, sales orders, quotes, leases and customer returns.",
        },
        {
          icon: "mail",
          title: "Monthly AMC summary email",
          description:
            "Send each customer a monthly AMC summary email showing the work delivered.",
        },
      ],
      roles: {
        title: "What changes for each person",
        lead: "Three people, one record. Each sees the part they need.",
        items: [
          {
            role: "You, running the business",
            productRole: "Tenant Admin",
            gains: [
              "Open tickets, SLA at risk and contracts ending, on one dashboard",
              "Every number clicks through to the list behind it",
              "Your logo on screens, PDFs and emails",
            ],
          },
          {
            role: "Your technician",
            productRole: "Technician",
            gains: [
              "Today's jobs in My Visits, on their phone",
              "The asset's past tickets and visits before they arrive",
              "Guided steps, so every job is written up the same way",
            ],
          },
          {
            role: "Your customer",
            productRole: "Customer Manager",
            gains: [
              "Raise and follow tickets in their own portal",
              "See their assets and request returns",
              "Anyone on site can scan a sticker and report, no login",
            ],
          },
        ],
      },
      screenshots: [
        {
          src: "/screens/customers-list.png",
          alt: "Real Atlas-V Customers directory showing Northstar Logistics, Greenleaf Traders, and Lakeview Dental Clinic with portal badge",
          caption: "Customers directory with Portal indicator",
          frame: "browser",
        },
        {
          src: "/screens/contracts-amc.png",
          alt: "Real Atlas-V Contracts and AMC list showing ₹60,000 active AMC revenue",
          caption: "Contracts & AMC register",
          frame: "browser",
        },
        {
          src: "/screens/customer-portal.png",
          alt: "Real Atlas-V Customer Portal dashboard for Lakeview Dental Clinic",
          caption: "Customer Portal (Lakeview Dental Clinic)",
          frame: "browser",
        },
        {
          src: "/screens/purchase-orders.png",
          alt: "Real Atlas-V Purchase Orders screen showing PO-00001 partly received for ₹50,000.00",
          caption: "Purchase Orders & Inwards",
          frame: "browser",
        },
        {
          src: "/screens/visit-hub-phone.png",
          alt: "Real Atlas-V technician mobile Visit screen with Start visit button",
          caption: "Field technician mobile view",
          frame: "phone",
        },
        {
          src: "/screens/qr-scan-phone.png",
          alt: "Real Atlas-V public QR scan page showing duplicate alert for Online UPS 3 kVA",
          caption: "Public QR scan (no login)",
          frame: "phone",
        },
      ],
      demoRoleHint:
        "Try Demo Service Company on the Live Demo page to test Tenant Admin, Technician (My Visits) and Customer portal views.",
      faqTitle: "Questions service companies ask",
      faqs: [
        {
          question: "How does Atlas-V know if a repair is covered?",
          answer:
            "Each AMC records its coverage level (comprehensive or non-comprehensive) and its exclusions. During diagnosis, Atlas-V suggests covered or chargeable for each part, and the technician confirms it.",
        },
        {
          question: "Do my technicians need a laptop or an app?",
          answer:
            "No. My Visits and the guided visit steps work in the phone's browser. There is nothing to install.",
        },
        {
          question: "Can each customer see only their own equipment?",
          answer:
            "Yes. A customer's portal login shows that customer's assets, tickets, visits and returns.",
        },
        {
          question: "What do my customers receive by email?",
          answer:
            "A confirmation when a visit is booked, and a monthly AMC summary of the work delivered. Emails carry your logo.",
        },
        {
          question: "We already keep our customers' assets in Excel. Can we bring them in?",
          answer:
            "Yes. Import assets from a CSV file. Atlas-V checks the file first and shows what is ready and what needs fixing.",
        },
      ],
    },
  },
  internal: {
    key: "internal",
    switchLabel: "I run IT inside my company",
    cardTitle: "For internal IT teams",
    productLabel: "Internal IT mode",
    shortDescription:
      "Support employees, branches, software licences and vendor AMCs from one register.",
    cardBullets: [
      "Asset register by Department & Location with full history",
      "Employee self-service + 12 ready-made requests",
      "Software & licence seats used vs owned alerts",
      "Vendor AMCs with promised vs delivered visits",
    ],
    href: "/for-internal-it/",
    ctaLabel: "Explore Internal IT mode",
    page: {
      eyebrow: "For internal IT teams",
      title: "Clear visibility across every branch, employee and vendor AMC",
      lead: "Atlas-V gives internal IT teams a single register for company hardware, software licences, employee requests and the maintenance contracts you buy from vendors.",
      heroScreen: {
        src: "/screens/dashboard.png",
        alt: "Real Atlas-V Internal IT dashboard showing open tickets, SLA status, active assets, and warranty expiry alerts",
        caption: "Internal IT dashboard — live demo tenant",
        frame: "browser",
      },
      value: {
        title: "Where IT quietly costs your company",
        lead: "None of these show up as one big bill. They add up across branches, joiners and leavers, and contracts nobody re-reads. Here is what Atlas-V changes.",
        leaks: [
          {
            before: "Someone leaves, and nobody is sure which laptop they had.",
            after: "Every asset has an owner, a Department and a Location, with a history of every assign, return and transfer.",
            by: "Asset register",
          },
          {
            before: "You pay for licences nobody uses, or use more than you own.",
            after: "Each licence shows seats used against seats owned, and warns \"over by N\" when you go past.",
            by: "Licences",
          },
          {
            before: "The vendor's AMC promised four visits. Nobody counted.",
            after: "Each vendor AMC shows visits promised against visits delivered, with reminders before it expires.",
            by: "Vendor AMCs",
          },
          {
            before: "A warranty runs out before anyone thinks to claim it.",
            after: "Warranty dates sit on every asset, with an \"expiring soon\" list on the dashboard.",
            by: "Warranty tracking",
          },
          {
            before: "Requests get lost in WhatsApp, email and corridor chats.",
            after: "One queue for incidents and requests, with SLA timers in business hours and at-risk warnings.",
            by: "Service desk",
          },
          {
            before: "Every new purchase is typed into a register by hand.",
            after: "Receiving goods against a purchase order (an Inward) adds the assets and licence seats for you.",
            by: "POs + Inwards",
          },
        ],
      },
      flow: {
        title: "One laptop, from purchase order to disposal",
        lead: "The record starts when you order it and follows it to the end, so you never rebuild its story from emails.",
        steps: [
          { icon: "shopping-cart", label: "Buy", detail: "A purchase order with tax amounts, emailed to the vendor as a PDF." },
          { icon: "package-check", label: "Receive", detail: "The Inward adds the asset and its licence seats." },
          { icon: "user-check", label: "Assign", detail: "To an employee, a Department and a branch." },
          { icon: "life-buoy", label: "Support", detail: "Employees raise requests or scan the sticker." },
          { icon: "wrench", label: "Maintain", detail: "Repairs, warranty and vendor AMC visits on record." },
          { icon: "archive", label: "Retire", detail: "Retire or dispose, with the full history kept." },
        ],
      },
      introHeading: "Designed for multi-branch Indian organisations",
      introBody:
        "Stop chasing asset ownership across emails and branch spreadsheets. Track every laptop, printer, UPS or CCTV unit from purchase order to disposal.",
      benefits: [
        {
          icon: "building-2",
          title: "Assets by Department & Location",
          description:
            "Organise your register by Department and branch. Assign, return, transfer, repair, retire or dispose assets with a full history trail.",
        },
        {
          icon: "life-buoy",
          title: "Employee self-service",
          description:
            "Staff raise incidents and requests using 12 ready-made forms (new joiner, hardware replacement, software install…) and read help articles.",
        },
        {
          icon: "key-round",
          title: "Software & licence tracking",
          description:
            "See who has which software, compare seats used vs owned, and catch \"over by N\" licence warnings early.",
        },
        {
          icon: "file-text",
          title: "Vendor AMCs",
          description:
            "Track maintenance contracts bought from vendors, covered assets, promised vs delivered visits and expiry reminders.",
        },
        {
          icon: "shopping-cart",
          title: "POs and Inwards",
          description:
            "Issue purchase orders with tax amounts as branded PDFs. Receiving goods creates assets, stock and licence seats automatically.",
        },
        {
          icon: "qr-code",
          title: "QR stickers & Asset 360",
          description:
            "Print short-code labels so anyone can scan and report without logging in. View owner, tickets, contracts and warranty in Asset 360.",
        },
      ],
      roles: {
        title: "What changes for each person",
        lead: "The IT team, the people it looks after, and the people who pay for it.",
        items: [
          {
            role: "IT head",
            productRole: "Tenant Admin",
            gains: [
              "One dashboard for tickets, SLAs, warranties and contracts",
              "Assets and reports by Department and branch",
              "Vendor AMCs held to what they promised",
            ],
          },
          {
            role: "IT technician",
            productRole: "Technician",
            gains: [
              "One queue, with a priority and an SLA timer on every ticket",
              "Asset 360: owner, history and warranty in one view",
              "Help articles linked to tickets",
            ],
          },
          {
            role: "Employees",
            productRole: "Employee",
            gains: [
              "12 ready-made requests: new joiner, replacement, software",
              "Follow their ticket, and say \"Not fixed\" if it isn't",
              "Help articles to fix small things themselves",
            ],
          },
          {
            role: "Accounts and management",
            gains: [
              "Purchase orders with tax amounts, as branded PDFs",
              "Purchases per vendor, and licences owned against used",
              "Any list exported to CSV",
            ],
          },
        ],
      },
      screenshots: [
        {
          src: "/screens/asset-360.png",
          alt: "Real Atlas-V Asset 360 view for Dell Latitude 5440",
          caption: "Asset 360 view (TEN-00002)",
          frame: "browser",
        },
        {
          src: "/screens/licenses.png",
          alt: "Real Atlas-V Software Licenses register showing Tally Prime Gold and M365 Over by 1",
          caption: "Software Licenses & seat alerts",
          frame: "browser",
        },
        {
          src: "/screens/vendor-amc.png",
          alt: "Real Atlas-V Vendor AMCs page showing Printer AMC expiring soon",
          caption: "Vendor AMCs & preventive visits",
          frame: "browser",
        },
        {
          src: "/screens/ticket-sla.png",
          alt: "Real Atlas-V ticket TKT-000002 showing SLA Status panel",
          caption: "Ticket SLA countdown",
          frame: "browser",
        },
        {
          src: "/screens/itsm-report.png",
          alt: "Real Atlas-V reports overview with SLA compliance and asset summary bars",
          caption: "Reports & CSV export",
          frame: "browser",
        },
        {
          src: "/screens/qr-scan-phone.png",
          alt: "Real Atlas-V public QR scan screen on phone",
          caption: "Public QR scan (no login)",
          frame: "phone",
        },
      ],
      demoRoleHint:
        "Try Demo Internal IT on the Live Demo page to test Tenant Admin, Technician and Employee self-service views.",
      faqTitle: "Questions IT teams ask",
      faqs: [
        {
          question: "We have several branches. Does that work?",
          answer:
            "Yes. Every asset belongs to a Department and a Location (branch), and asset reports can be split by either.",
        },
        {
          question: "Will employees need training?",
          answer:
            "Very little. They pick one of 12 ready-made requests, or scan the sticker on the device to report a problem without logging in.",
        },
        {
          question: "Will we know if we use more licences than we own?",
          answer:
            "Yes. Each licence shows seats used against seats owned, and shows \"over by N\" when you go past.",
        },
        {
          question: "Can we track the AMCs we buy from our vendors?",
          answer:
            "Yes. Vendor AMCs list the covered assets and the visits promised against visits delivered. Reminder emails go out 30 days before expiry and on the last day.",
        },
        {
          question: "Can we bring in our existing asset spreadsheet?",
          answer:
            "Yes. Import assets from a CSV file. Atlas-V checks it first and shows what is ready and what needs fixing.",
        },
      ],
    },
  },
};
