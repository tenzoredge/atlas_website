import { siteConfig } from "./site";

export interface LegalTable {
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: LegalTable;
  showCookieButton?: boolean;
  dpdpEmailLink?: boolean;
  cookiePolicyLink?: boolean;
}

export const legalContent = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Notice",
    subtitle:
      "What personal data we collect on atlaste.com, why, who processes it, and your rights under the Digital Personal Data Protection Act, 2023.",
    updatedLabel: "Last updated: 24 November 2026",
    sections: [
      {
        heading: "1. Who we are",
        paragraphs: [
          `Tenzor Edge (“we”, “us”) is a technology consulting and engineering company based in ${siteConfig.companyLocation}, and the maker of ${siteConfig.productName}. For the personal data described here we are the Data Fiduciary under the Digital Personal Data Protection Act, 2023 (“DPDP Act”). You can reach us about anything in this notice at ${siteConfig.contactEmail}.`,
        ],
      },
      {
        heading: "2. What we collect and why",
        paragraphs: [
          "We collect only what each purpose needs. We do not sell personal data or use it for advertising.",
        ],
        table: {
          headers: ["When", "Personal data", "Purpose", "Basis"],
          rows: [
            [
              "You send a contact, demo or pricing request form",
              "Name, company, work email, phone (optional), company type, asset count range (optional), plan of interest (optional), message (optional), and the consent tick you give",
              "To review and reply to your enquiry or prepare a quote",
              "Your consent (required tick box on the form)",
            ],
            [
              "You allow analytics in Cookie preferences",
              "Pages viewed, referring site, device and browser type, approximate location (city/country), clicks and scrolling. Form fields are masked and never recorded",
              "To understand which pages are useful and improve the website",
              "Your consent. Off by default",
            ],
            [
              "You email us directly",
              "Whatever you include in your email",
              "To reply and to manage any engagement that follows",
              "Your consent, given by contacting us",
            ],
            [
              "Search indexing verification",
              "No personal data or browser cookies are collected from visitors by verification meta tags (Google Search Console and Bing Webmaster Tools)",
              "To measure search visibility, indexing health and technical errors for atlaste.com",
              "Site operation and search diagnostics",
            ],
            [
              "Any visit",
              "Your privacy choice (stored in your own browser), and technical request data such as IP address and browser processed by our hosting provider",
              "To remember your choice and deliver the site securely",
              "Necessary to provide the website you requested",
            ],
          ],
        },
      },
      {
        heading: "3. Who processes it for us",
        paragraphs: [
          "These service providers (Data Processors) process personal data only on our instructions and for the purposes above. Some are located outside India; such transfers are made as permitted under the DPDP Act and any restrictions notified by the Government of India.",
        ],
        bullets: [
          "Hosting provider (Vercel Inc. or Netlify, Inc.) — Website hosting, delivery and the server function that turns a form submission into an email (the website itself does not store submissions). Location: Global network.",
          "Resend (Plus Five Five, Inc.) — Delivers contact, demo and pricing-request form submissions to our inbox by email. Location: United States.",
          "Google LLC (Google Analytics 4) — Website analytics, only with your consent. Location: United States / global.",
          "Microsoft Corporation (Clarity) — Heatmaps and anonymised session replays, only with your consent. Location: United States / global.",
          "Google Search Console & Microsoft Bing Webmaster Tools — Aggregate search performance and indexing reports for atlaste.com. No tracking cookies are placed on visitor browsers.",
          "Our email provider — Receiving and replying to enquiries. Location: May be outside India.",
        ],
      },
      {
        heading: "4. Shared demo environment",
        paragraphs: [
          `The demo login links on this website open our shared testing server (${siteConfig.demoAppUrl}) filled with sample data. Anyone visiting the demo can see what is entered, and demo data is reset regularly (${siteConfig.demoResetSchedule}). Please do not enter real customer or personal information into the demo.`,
        ],
      },
      {
        heading: "5. How long we keep it",
        bullets: [
          "Enquiries and pricing requests: for as long as needed to respond and, if we work together, for the engagement; then up to 3 years from our last contact for business records, unless the law requires longer. You can ask us to erase an enquiry sooner.",
          "Analytics: Google Analytics data for up to 14 months; Microsoft Clarity recordings for up to 30 days and aggregated heatmaps for up to 13 months.",
          "Your privacy choice: 12 months in your browser, after which we ask again.",
          "Where the DPDP Rules require us to keep processing logs for a minimum period, we keep those logs for that period only.",
        ],
      },
      {
        heading: "6. Consent and how to withdraw it",
        paragraphs: [
          "Optional purposes are off until you switch them on. You can withdraw consent as easily as you gave it:",
        ],
        bullets: [
          "Analytics: open Cookie preferences (also linked in every page footer) and switch it off.",
          `An enquiry: email ${siteConfig.contactEmail} with the subject “DPDP Request”.`,
        ],
        showCookieButton: true,
        dpdpEmailLink: true,
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          "Under the DPDP Act you have the right to:",
        ],
        bullets: [
          "obtain a summary of the personal data we hold about you, how we process it, and who we have shared it with;",
          "have your personal data corrected, completed, updated or erased;",
          "have your grievances addressed by us;",
          "nominate another person to exercise your rights if you die or become incapable.",
        ],
        dpdpEmailLink: true,
      },
      {
        heading: "8. Grievances and complaints",
        bullets: [
          "Grievance Officer: Founder & Principal Solution Architect, Tenzor Edge",
          `Email: ${siteConfig.contactEmail} (subject “DPDP Grievance”)`,
          `Address: ${siteConfig.companyLocation}`,
          "Response: we acknowledge grievances within 7 business days and resolve them within the period prescribed under the DPDP Rules.",
          "If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
        ],
      },
      {
        heading: "9. Security and breaches",
        paragraphs: [
          "We use reasonable security safeguards, including encrypted connections (HTTPS), access controls and reputable processors. If a personal data breach affects you, we will inform you and the Data Protection Board of India as required by the DPDP Act and Rules.",
        ],
      },
      {
        heading: "10. Children",
        paragraphs: [
          "This website and Atlas-V are intended for businesses and adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us personal data, contact us and we will erase it.",
        ],
      },
      {
        heading: "11. Language",
        paragraphs: [
          "This notice is in English. If you would like it in another language listed in the Eighth Schedule to the Constitution of India, email us and we will provide it.",
        ],
      },
      {
        heading: "12. Changes to this notice",
        paragraphs: [
          "We will update this notice when our processing changes, and change the date above. If a change affects an optional purpose you agreed to, we will ask for your consent again.",
        ],
        cookiePolicyLink: true,
      },
    ] satisfies LegalSection[],
  },

  terms: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    subtitle: `Terms of service for using the ${siteConfig.productName} website by ${siteConfig.companyName}`,
    updatedLabel: "Last updated: January 10, 2026",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          `By accessing and using the ${siteConfig.productName} website (atlaste.com) and ${siteConfig.companyName} services, you accept and agree to be bound by the terms and provisions of this agreement.`,
        ],
      },
      {
        heading: "2. Eligibility",
        paragraphs: [
          "You must be at least 18 years old to use our services. By using our services, you represent and warrant that you are at least 18 years old.",
        ],
      },
      {
        heading: "3. Nature of Services",
        paragraphs: [
          `${siteConfig.companyName} provides ${siteConfig.productName}, a cloud IT Asset Management and IT Service Desk platform, alongside related consulting and professional services. All services are provided digitally unless otherwise agreed upon.`,
        ],
      },
      {
        heading: "4. Shared Demo Environment",
        paragraphs: [
          `The demo accounts listed on /demo/ connect to a shared testing environment (${siteConfig.demoAppUrl}) provided for evaluation only. Demo data is visible to other visitors and resets regularly (${siteConfig.demoResetSchedule}). Do not enter real, confidential or personal data into the demo.`,
        ],
      },
      {
        heading: "5. Intellectual Property",
        paragraphs: [
          `All content, features, and functionality of this website, ${siteConfig.productName}, the ATLAS lockup and ${siteConfig.companyName} branding are owned by ${siteConfig.companyName} and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.`,
        ],
      },
      {
        heading: "6. Acceptable Use",
        paragraphs: [
          "You agree to use our website and services only for lawful purposes and in accordance with these Terms. You may not use our services to transmit harmful, offensive, or illegal content.",
        ],
      },
      {
        heading: "7. Limitation of Liability",
        paragraphs: [
          `${siteConfig.companyName} shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of this website or our services. Our total liability shall not exceed the amount paid by you for our services.`,
        ],
      },
      {
        heading: "8. Governing Law and Jurisdiction",
        paragraphs: [
          "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of India.",
        ],
      },
      {
        heading: "9. Changes to Terms",
        paragraphs: [
          "We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the updated Terms on this page.",
        ],
      },
      {
        heading: "10. Contact Information",
        paragraphs: [
          `If you have any questions about these Terms & Conditions, please contact us at ${siteConfig.contactEmail}.`,
        ],
      },
    ] satisfies LegalSection[],
  },

  cookies: {
    eyebrow: "Legal",
    title: "Cookie Policy",
    subtitle:
      "Exactly what this website stores in your browser, why, and how to change your choice.",
    updatedLabel: "Last updated: 24 November 2026",
    sections: [
      {
        heading: "1. Our approach",
        paragraphs: [
          "Only strictly necessary storage is used by default. Analytics cookies are set only after you switch analytics on, and never for advertising. Google Search Console and Bing Webmaster Tools use meta-tag site verification only and place no cookies on your device.",
        ],
        showCookieButton: true,
      },
      {
        heading: "2. What we store",
        table: {
          headers: ["Name", "Provider", "Category", "Purpose", "Duration"],
          rows: [
            [
              "atlas_v_consent_v1 (Local storage)",
              "Tenzor Edge",
              "Strictly necessary",
              "Remembers your privacy choice so we do not ask on every page",
              "12 months",
            ],
            [
              "_ga, _ga_<ID> (Cookie)",
              "Google Analytics 4",
              "Analytics (consent)",
              "Distinguishes visits to count pages viewed and traffic sources",
              "Up to 2 years",
            ],
            [
              "_clck, CLID, MUID (Cookie)",
              "Microsoft Clarity",
              "Analytics (consent)",
              "Links page views in one visit for heatmaps and session replays",
              "Up to 1 year",
            ],
            [
              "_clsk (Cookie)",
              "Microsoft Clarity",
              "Analytics (consent)",
              "Groups page views into a single session",
              "1 day",
            ],
          ],
        },
      },
      {
        heading: "3. Withdrawing consent",
        paragraphs: [
          "Switching analytics off in Cookie preferences stops Google Analytics and Microsoft Clarity and deletes their cookies from this site. You can also clear cookies in your browser settings at any time.",
        ],
        showCookieButton: true,
      },
      {
        heading: "4. Contact",
        paragraphs: [
          `Questions about cookies or your personal data: ${siteConfig.contactEmail}. Full details of how we handle personal data are in our Privacy Notice.`,
        ],
      },
    ] satisfies LegalSection[],
  },

  consentBanner: {
    heading: "Your privacy choices",
    body: "We only use what this site needs to work. With your permission, we’d also use analytics to see which pages are useful and improve them. It stays off unless you turn it on, and you can change your mind any time from Cookie preferences in the footer.",
    privacyLabel: "Privacy notice",
    manageLabel: "Manage preferences",
    rejectLabel: "Reject non-essential",
    acceptLabel: "Accept analytics",
    dialogTitle: "Cookie preferences",
    dialogSubtitle: "Choose what this website may use. You can change this at any time.",
    necessaryTitle: "Strictly necessary",
    necessaryBadge: "Always on",
    necessaryDesc:
      "Remembers your privacy choice and keeps the site working securely. Stored only in your browser. No personal data is shared.",
    analyticsTitle: "Analytics",
    analyticsDesc:
      "Helps us understand which pages are useful so we can improve them. Google Analytics records pages visited, how you arrived, device and approximate location. Microsoft Clarity records clicks and scrolling as anonymised heatmaps and replays, with form fields masked. Never used for advertising and never sold.",
    dialogFooter:
      "Details, retention periods and your rights under the Digital Personal Data Protection Act, 2023 are in our",
    rejectAllLabel: "Reject all",
    acceptAllLabel: "Accept all",
    saveLabel: "Save my choices",
  },
} as const;
