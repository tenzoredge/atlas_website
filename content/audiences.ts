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
    introHeading: string;
    introBody: string;
    benefits: AudienceBenefit[];
    screenshots: AudienceScreenshot[];
    demoRoleHint: string;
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
    },
  },
};
