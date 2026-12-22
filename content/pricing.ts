export interface AddOnItem {
  title: string;
  description: string;
  tag: string;
}

export interface IncludedItem {
  title: string;
  description: string;
}

export const pricingContent = {
  eyebrow: "Pricing",
  title: "One price for the whole company.",
  lead: "Not per technician, not per employee. Tell us roughly what you look after and we’ll send a clear quote in ₹.",

  modelHighlight: {
    eyebrow: "How pricing works",
    title: "One company price — no per-seat surprises",
    points: [
      {
        title: "Add everybody",
        description:
          "Admins, technicians, employees and portal customers. Nobody counts seats.",
      },
      {
        title: "Sized to your work",
        description:
          "It depends on your assets, and whether you serve customers or your own branches.",
      },
      {
        title: "In ₹, in writing",
        description:
          "Monthly or yearly billing, confirmed before you start.",
      },
    ] satisfies IncludedItem[],
  },

  addOns: {
    eyebrow: "Optional add-ons",
    title: "Add only what you need",
    items: [
      {
        title: "QR sticker packs",
        description: "Printed short-code QR asset labels ready to stick on hardware.",
        tag: "Physical labels",
      },
      {
        title: "Paid support",
        description: "Priority onboarding and hands-on setup help for your team.",
        tag: "Onboarding",
      },
      {
        title: "Message credits",
        description: "Extra email and notification volume as your organisation grows.",
        tag: "Usage-based",
      },
    ] satisfies AddOnItem[],
    roadmapNote:
      "A self-hosted yearly licence is on our roadmap and is not yet available. Mention it in your request if you want to be notified when it opens.",
  },

  requestCard: {
    eyebrow: "Request pricing",
    title: "Get a quote for your company",
    lead: "Send us a few quick details. Your request goes straight to our team at admin@tenzoredge.com.",
    submitLabel: "Request pricing",
    submittingLabel: "Sending request…",
    thankYouTitle: "Pricing request received",
    thankYouBody:
      "Thank you. We have received your details and will send a custom Atlas-V quote to your work email shortly.",
  },

  faqTitle: "Pricing questions",
  faq: [
    {
      question: "Do I pay per technician or per employee?",
      answer:
        "No. Atlas-V plans are fixed per company, not per technician or per user.",
    },
    {
      question: "How quickly will I receive a quote?",
      answer:
        "Our team responds with a tailored quote after reviewing your company type, asset range and workflow needs.",
    },
    {
      question: "Can I try Atlas-V before asking for pricing?",
      answer:
        "Yes. Visit the Live Demo page to log straight into a working demo company with no sign-up.",
    },
    {
      question: "Is there a self-hosted yearly licence?",
      answer:
        "A self-hosted option is on our roadmap and is not available yet. Mention it in the form above to share your requirements.",
    },
  ],
} as const;
