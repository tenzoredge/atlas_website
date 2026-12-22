export const siteConfig = {
  /** Product name used everywhere in copy. The logo mark keeps "ATLAS" as supplied. */
  productName: "Atlas-V",
  /** Meaning of the V — never use any other meaning. */
  taglineShort: "V stands for Visibility.",
  companyName: "Tenzor Edge",
  companyTagline: "Precision • Performance • Progress",
  companyLocation: "Bengaluru, Karnataka, India",
  companyWebsite: "https://tenzoredge.com",
  companyLinkedin: "https://www.linkedin.com/company/tenzoredge",
  description:
    "Atlas-V brings IT Asset Management (ITAM) and an IT Service Desk (ITSM) into one cloud product for Indian IT teams and service companies.",

  /** Production website URL — overridable via NEXT_PUBLIC_SITE_URL for staging previews. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://atlaste.com",

  /** Production / Live Atlas-V application URLs — always opened in a new tab with rel="noopener". */
  appUrl: "https://app.atlaste.com",
  loginUrl: "https://app.atlaste.com/login",
  portalLoginUrl: "https://app.atlaste.com/portal/login",

  /** Testing / Demo Atlas-V server URLs — used on /demo/ login cards. */
  demoAppUrl: "https://atlas.tenzoredge.com",
  demoLoginUrl: "https://atlas.tenzoredge.com/login",
  demoPortalLoginUrl: "https://atlas.tenzoredge.com/portal/login",

  /** Public contact email for footer and general enquiries. */
  contactEmail: "support@tenzoredge.com",

  /** Recipient email for pricing requests submitted on /pricing/. */
  pricingEmail: "admin@tenzoredge.com",

  /** Shared password for all six demo accounts on /demo. Single source of truth. */
  demoPassword: "DemoPass2026",

  /** Confirmed demo data reset schedule. */
  demoResetSchedule: "Every week at 01:00 AM IST",

  /**
   * Measurement & search verification config (env-driven).
   * GA4 and Microsoft Clarity load ONLY after the visitor accepts analytics in Cookie preferences.
   * Google Search Console and Bing Webmaster Tools use meta-tag verification only (no cookies).
   */
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
    bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "",
  },
} as const;
