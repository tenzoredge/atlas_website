export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaq: FaqItem[] = [
  {
    question: "Is my data separate from other companies?",
    answer:
      "Yes. Atlas-V is a multi-tenant cloud product where each company's data is kept separate, with nightly backups, tested restores and uptime monitoring.",
  },
  {
    question: "Does it work on phones?",
    answer:
      "Yes. Atlas-V works directly in phone browsers — including My Visits for field technicians, ticket updates and QR code scanning. There are no app-store apps yet.",
  },
  {
    question: "Can my customers raise tickets?",
    answer:
      "Yes. Service companies get a customer portal where customers raise and follow tickets, view their assets and request returns. Anyone on site can also scan an asset's QR sticker and report a problem without logging in.",
  },
  {
    question: "Can I import my existing assets?",
    answer:
      "Yes. Import assets from CSV with a readiness check before anything is created. You can also import users and manufacturers from CSV.",
  },
  {
    question: "Can I put my logo on it?",
    answer:
      "Yes. Your company logo appears on screens inside Atlas-V, on branded purchase order PDFs and on emails sent from the system.",
  },
  {
    question: "Is there a self-hosted option?",
    answer:
      "A self-hosted option is on our roadmap; contact us to discuss your timeline and needs.",
  },
];
