export const aboutContent = {
  eyebrow: "About Tenzor Edge",
  title: "Technology that works for your business",
  lead: "Atlas-V is built by Tenzor Edge — a founder-led technology consulting and engineering company in Bengaluru, Karnataka, India.",
  tagline: "Precision • Performance • Progress",
  quote:
    "The goal isn’t to add more tools or more complexity. It’s to add only the technology a business can sustain, operate and measurably benefit from.",
  quoteBy: "Chandan P, Founder and Principal Architect",
  /** Drawn as the staircase on the About page, first step to latest. */
  path: [
    {
      title: "Servers, networks and backups",
      detail: "Where Chandan started. The work nobody notices until it stops.",
    },
    {
      title: "Infrastructure and cloud",
      detail: "The same job, with more of it and further away.",
    },
    {
      title: "Business platforms and products",
      detail: "Turning manual steps into connected ones.",
    },
    {
      title: "Tenzor Edge",
      detail: "Practical engineering judgement, without the overhead of a large consultancy.",
    },
    {
      title: "Atlas-V",
      detail: "Everything we wished we could see, in one place.",
    },
  ],
  highlights: [
    { label: "Location", value: "Bengaluru, Karnataka, India" },
    { label: "Founded & led by", value: "Chandan P · Principal Architect" },
    { label: "Hands-on experience", value: "12+ years" },
    { label: "Product", value: "Atlas-V (V for Visibility)" },
  ],
  story: [
    {
      heading: "Where Tenzor Edge started",
      body: "Chandan started his career keeping servers, networks and backups running — the work nobody notices until it stops. Over 12+ years across infrastructure, cloud, business platforms and product ownership, he started Tenzor Edge so growing businesses get practical engineering judgement without the overhead of a large consultancy.",
    },
    {
      heading: "Why we built Atlas-V",
      body: "Managing IT equipment, tickets, warranties and AMCs gets messy fast when everything sits in spreadsheets, emails and chat threads. Atlas-V puts every asset, ticket, visit and contract in one place — so IT managers and service companies always have clear visibility.",
    },
    {
      heading: "Why the V stands for Visibility",
      body: "Good IT decisions come from seeing the full picture clearly: what equipment is deployed, which problems keep repeating, which SLAs are at risk, and which contracts expire in the next 30 days. That is why the V in Atlas-V stands for Visibility.",
    },
  ],
  pillarsTitle: "What Tenzor Edge also does",
  pillarsSubtitle:
    "Beyond Atlas-V, Tenzor Edge partners with growing businesses, SMEs and startups across India and globally.",
  pillars: [
    {
      title: "Technology Consulting & Architecture",
      description: "Independent assessments, vendor-neutral evaluation and implementation roadmaps.",
    },
    {
      title: "Infrastructure & Cloud Engineering",
      description: "Hybrid cloud, AWS, virtualization (VMware, Hyper-V), networking, backup and monitoring.",
    },
    {
      title: "Business Solutions & Digitization",
      description: "Workflow digitization and business applications that turn manual steps into connected operations.",
    },
    {
      title: "Product & Technology Leadership",
      description: "Senior product discovery, requirement definition, architecture oversight and delivery.",
    },
  ],
  links: {
    website: "https://tenzoredge.com",
    linkedin: "https://www.linkedin.com/company/tenzoredge",
  },
  cta: {
    title: "See how Atlas-V fits your team",
    description:
      "Jump straight into the live demo or talk to us about your assets and AMC workflow.",
    primaryLabel: "Try the live demo",
    primaryHref: "/demo/",
    secondaryLabel: "Contact us",
    secondaryHref: "/contact/",
  },
} as const;
