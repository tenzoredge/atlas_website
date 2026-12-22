export const contactContent = {
  eyebrow: "Contact & Book a demo",
  title: "Talk to the Tenzor Edge team",
  lead: "Want a guided walkthrough, pricing details or help planning your rollout? Send us a few details and we will get back to you.",
  preferDemoTitle: "Prefer to explore on your own?",
  preferDemoBody:
    "All six demo logins are open right now — no sign-up required.",
  preferDemoLabel: "Open the live demo",
  preferDemoHref: "/demo/",

  fields: {
    name: { label: "Your name", placeholder: "e.g. Rajesh Kumar" },
    company: { label: "Company name", placeholder: "e.g. Lakeview Technologies" },
    workEmail: { label: "Work email", placeholder: "you@company.in" },
    phone: {
      label: "Phone (optional)",
      placeholder: "e.g. 98765 43210",
    },
    companyType: {
      label: "Company type",
      options: [
        "IT service company",
        "Internal IT team",
        "Other",
      ] as const,
    },
    assetCount: {
      label: "Assets (optional)",
      placeholder: "Select a range",
      options: [
        "Under 100 assets",
        "100 – 500 assets",
        "500 – 2,000 assets",
        "2,000 – 10,000 assets",
        "More than 10,000 assets",
      ] as const,
    },
    plan: {
      label: "Plan of interest (optional)",
      placeholder: "e.g. Starter, Growth or Business",
    },
    message: {
      label: "Message (optional)",
      placeholder:
        "Tell us what you want to manage (assets, AMCs, field visits, internal tickets…)",
    },
    consent: {
      label:
        "I agree to be contacted by Tenzor Edge about Atlas-V using the details above.",
    },
  },

  submitLabel: "Send request",
  submittingLabel: "Sending…",

  thankYou: {
    title: "Thank you — we received your request",
    body: "The Tenzor Edge team will review your details and get back to you shortly. In the meantime, you can explore the live demo right away.",
    demoLabel: "Try the live demo",
    homeLabel: "Back to home",
  },
} as const;
