import { siteConfig } from "./site";

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export const navigation = {
  mainLinks: [
    { label: "Features", href: "/features/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Demo", href: "/demo/" },
  ] satisfies NavLink[],

  solutionsLabel: "Solutions",
  solutionsLinks: [
    {
      label: "For IT service companies",
      href: "/for-service-companies/",
    },
    {
      label: "For internal IT teams",
      href: "/for-internal-it/",
    },
  ] satisfies NavLink[],

  loginMenu: {
    label: "Log in",
    primary: {
      label: "Staff / admin login",
      href: siteConfig.loginUrl,
      description: "Live app · app.atlaste.com/login",
    },
    secondary: {
      label: "Customer portal login",
      href: siteConfig.portalLoginUrl,
      description: "Live portal · app.atlaste.com/portal/login",
    },
    demoHint: {
      label: "Try the demo instead",
      href: "/demo/",
      description: "No sign-up · atlas.tenzoredge.com",
    },
  },

  primaryCta: {
    label: "Try the demo",
    href: "/demo/",
  } satisfies NavLink,

  footerColumns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features/" },
        { label: "Live demo", href: "/demo/" },
        { label: "Pricing", href: "/pricing/" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "For IT service companies", href: "/for-service-companies/" },
        { label: "For internal IT teams", href: "/for-internal-it/" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Tenzor Edge", href: "/about/" },
        { label: "Contact / Book a demo", href: "/contact/" },
        { label: "Privacy notice", href: "/privacy/" },
        { label: "Terms & Conditions", href: "/terms/" },
        { label: "Cookie policy", href: "/cookies/" },
      ],
    },
  ] satisfies FooterColumn[],
} as const;
