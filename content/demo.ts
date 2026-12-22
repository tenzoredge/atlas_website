import { siteConfig } from "./site";

export interface DemoAccount {
  id: string;
  role: string;
  email: string;
  loginPath: "/login" | "/portal/login";
  loginUrl: string;
  loginLabel: string;
  buttonLabel: string;
  tryThis: string;
}

export interface DemoCompany {
  id: "internal-it" | "service-company";
  name: string;
  subtitle: string;
  badge: string;
  preview: {
    src: string;
    alt: string;
    label: string;
  };
  accounts: DemoAccount[];
}

export const demoContent = {
  eyebrow: "Live demo",
  title: "Borrow a login and look around",
  lead: "Two made-up companies, already busy with tickets, visits and AMCs. Pick a person, copy their email and the password, and log in. No sign-up.",
  serverNote: `Demo server: ${siteConfig.demoAppUrl.replace("https://", "")} · Production app for customers: ${siteConfig.appUrl.replace("https://", "")}`,
  passwordLabel: "Shared demo password",
  passwordHelper:
    "Use this same password for all six demo logins below. Atlas-V does not auto-fill or pass passwords in the URL.",
  copyEmailLabel: "Copy email",
  copyPasswordLabel: "Copy password",
  copiedLabel: "Copied",

  companies: [
    {
      id: "internal-it",
      name: "Demo Internal IT",
      subtitle: "A company with branches in Bengaluru",
      badge: "Internal IT",
      preview: {
        src: "/screens/dashboard.png",
        alt: "Demo Internal IT dashboard showing open tickets, SLA status, active assets, and warranty alerts",
        label: "Internal IT dashboard preview",
      },
      accounts: [
        {
          id: "it-admin",
          role: "Tenant Admin",
          email: "admin.it@demo.atlas-v.test",
          loginPath: "/login",
          loginUrl: siteConfig.demoLoginUrl,
          loginLabel: "Staff login (/login)",
          buttonLabel: "Log in as Tenant Admin",
          tryThis:
            "Dashboard, assets by Department and Location, Vendor AMCs, reports",
        },
        {
          id: "it-tech",
          role: "Technician",
          email: "arjun.it@demo.atlas-v.test",
          loginPath: "/login",
          loginUrl: siteConfig.demoLoginUrl,
          loginLabel: "Staff login (/login)",
          buttonLabel: "Log in as Technician",
          tryThis: "Ticket queue, SLA timers, resolve a ticket",
        },
        {
          id: "it-employee",
          role: "Employee",
          email: "rohit.it@demo.atlas-v.test",
          loginPath: "/login",
          loginUrl: siteConfig.demoLoginUrl,
          loginLabel: "Staff login (/login)",
          buttonLabel: "Log in as Employee",
          tryThis: "Self-service: raise a request, follow a ticket",
        },
      ],
    },
    {
      id: "service-company",
      name: "Demo Service Company",
      subtitle: "An IT service company with three customers",
      badge: "Service Provider",
      preview: {
        src: "/screens/sc-dashboard.png",
        alt: "Demo Service Company dashboard showing customer tickets, SLA breakdown, active assets, and POs awaiting inward",
        label: "Service Company dashboard preview",
      },
      accounts: [
        {
          id: "sc-admin",
          role: "Tenant Admin",
          email: "admin.sc@demo.atlas-v.test",
          loginPath: "/login",
          loginUrl: siteConfig.demoLoginUrl,
          loginLabel: "Staff login (/login)",
          buttonLabel: "Log in as Tenant Admin",
          tryThis: "Customers, AMCs, purchase orders, stock",
        },
        {
          id: "sc-tech",
          role: "Technician",
          email: "suresh.sc@demo.atlas-v.test",
          loginPath: "/login",
          loginUrl: siteConfig.demoLoginUrl,
          loginLabel: "Staff login (/login)",
          buttonLabel: "Log in as Technician",
          tryThis: "My Visits, diagnosis and estimate on a phone",
        },
        {
          id: "sc-customer",
          role: "Customer (portal)",
          email: "manager@lakeview.demo.atlas-v.test",
          loginPath: "/portal/login",
          loginUrl: siteConfig.demoPortalLoginUrl,
          loginLabel: "Customer portal (/portal/login)",
          buttonLabel: "Log in as Customer",
          tryThis: "Customer portal: tickets, assets, returns",
        },
      ],
    },
  ] satisfies DemoCompany[],

  notesTitle: "Before you log in",
  notes: [
    "This is shared demo data. Anyone can see what you type; please don't enter real or personal information.",
    `Demo data is reset regularly. Schedule: ${siteConfig.demoResetSchedule}.`,
    "Emails in the demo are not delivered anywhere.",
  ],

  guidedTour: {
    title: "Want a guided tour instead?",
    description:
      "Tell us about your team and we will walk you through the screens that match your workflow.",
    ctaLabel: "Book a demo",
    ctaHref: "/contact/",
  },
} as const;
