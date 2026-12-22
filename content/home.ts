/**
 * Home page copy. The page tells one story: a UPS at Greenleaf Traders (a customer
 * in our public demo) starts beeping, and we follow it until its AMC is renewed.
 * Asset tag, serial, technician, visit window and contract match the demo tenant.
 */
export const homeContent = {
  hero: {
    headline: ["See every asset.", "Every ticket.", "Every contract."],
    lead: "In the old story, Atlas holds up the sky. In most companies it’s one IT person, holding up the laptops, the CCTV, the UPS and every AMC date. We built Atlas-V to share the load.",
    note: "IT asset management and service desk in one place. Made in Bengaluru by Tenzor Edge.",
    primaryCta: { label: "Try the live demo", href: "/demo/" },
    secondaryCta: { label: "Book a demo", href: "/contact/" },
    globeAlt:
      "A globe of IT equipment (laptop, CCTV, UPS, air conditioner, printer, server, router, licence and contract) held up by a red V. The UPS changes from beeping, to technician on the way, to fixed.",
    upsStates: ["Beeping", "Meena is on the way", "Fixed, and on record"],
  },

  mess: {
    id: "monday",
    navLabel: "The beep",
    stamp: "Monday, 10:40 am",
    title: "A UPS starts beeping.",
    lead: "The online UPS at Greenleaf Traders keeps switching to battery, even with mains power. An easy fix, once you know who owns it, who repairs it and who pays. Finding that out is what usually takes all day.",
    messyLabel: "How it usually goes",
    tidyLabel: "With Atlas-V",
    recordTitle: "Online UPS 3 kVA",
    recordTag: "TEN-00003",
    notes: [
      {
        icon: "sheet",
        source: "ups_list_FINAL_v7.xlsx",
        text: "Serial no: check with Ravi",
        field: "Serial number",
        value: "APC3K-90211",
      },
      {
        icon: "phone",
        source: "Phone call",
        text: "“Which UPS? The black one?”",
        field: "Customer",
        value: "Greenleaf Traders",
      },
      {
        icon: "chat",
        source: "WhatsApp group",
        text: "“UPS beeping again. Who is checking?”",
        field: "Open ticket",
        value: "Switches to battery on mains",
      },
      {
        icon: "diary",
        source: "Somebody’s diary",
        text: "Visit Tuesday? Ask Meena",
        field: "Next visit",
        value: "Tue, 12 to 1 pm, Meena Das",
      },
      {
        icon: "mail",
        source: "Unread email",
        text: "Your AMC is about to expire",
        field: "Contract",
        value: "UPS and AC AMC, ₹24,000",
      },
    ],
  },

  scan: {
    id: "scan",
    navLabel: "The scan",
    stamp: "Monday, 10:42 am",
    title: "Somebody scans the sticker.",
    lead: "No app and no login. The page already knows which UPS it is. Say what’s wrong, add a photo, done.",
    reporters: [
      { who: "Billing", says: "It’s beeping" },
      { who: "Stores", says: "UPS is beeping" },
      { who: "Front desk", says: "Battery light is on" },
      { who: "Manager", says: "Still beeping!" },
    ],
    resultCount: "1",
    resultLabel: "ticket, not four",
    resultDetail:
      "The page tells the next person it’s already reported, so they add to it instead of starting again.",
    phone: {
      src: "/screens/qr-scan-phone.png",
      alt: "Atlas-V public scan page on a phone. It says a problem with this UPS was reported yesterday, and offers to add to that report.",
      caption: "The actual scan page, from our demo",
    },
  },

  clock: {
    id: "clock",
    navLabel: "The clock",
    stamp: "Monday, 10:43 am",
    title: "A clock starts. A fair one.",
    lead: "An SLA should count the hours your team is really working. This one skips nights and holidays, and stops while you wait for the customer. Go on, try to trick it.",
    reportedLabel: "Reported on Monday at",
    holidayLabel: "Tuesday is a holiday",
    waitingLabel: "We waited 2 hours for the customer",
    stopwatchLabel: "A plain stopwatch says",
    atlasLabel: "Atlas-V says",
    footnote:
      "Example: an 8-hour resolution target and a 9 am to 6 pm working day. You set your own targets, hours and holidays.",
  },

  visit: {
    id: "visit",
    navLabel: "The visit",
    stamp: "Tuesday, 12 noon",
    title: "Meena walks in already knowing.",
    lead: "The tag, the fault, past visits and the AMC are on her phone before she opens the cabinet. So is the answer to the awkward question: who pays for the battery?",
    steps: ["Diagnose", "Estimate", "Parts used", "Work done"],
    coverLabel: "This customer’s AMC is",
    options: [
      {
        key: "non",
        label: "Non-comprehensive",
        rows: [
          { item: "Visit and labour", covered: true },
          { item: "New battery", covered: false },
          { item: "Water damage (excluded)", covered: false },
        ],
      },
      {
        key: "comp",
        label: "Comprehensive",
        rows: [
          { item: "Visit and labour", covered: true },
          { item: "New battery", covered: true },
          { item: "Water damage (excluded)", covered: false },
        ],
      },
    ],
    coveredLabel: "Covered",
    chargeableLabel: "Chargeable",
    footnote:
      "Atlas-V suggests, the technician decides. Coverage and exclusions come from your own contract.",
    phone: {
      src: "/screens/visit-hub-phone.png",
      alt: "Atlas-V visit screen on a technician’s phone: diagnose visit for Online UPS 3 kVA at Greenleaf Traders, with the next step and the reported issue.",
      caption: "The visit, on a technician’s phone",
    },
  },

  renewal: {
    id: "renewal",
    navLabel: "The renewal",
    stamp: "Eleven months later",
    title: "The renewal doesn’t slip past.",
    lead: "A year is long enough to forget any contract. So Atlas-V remembers it for you.",
    ringAlt:
      "One contract year drawn as a circle: four preventive visits through the year, an email 30 days before the end, and an email on the last day.",
    centreTop: "UPS and AC AMC",
    centreValue: "₹24,000",
    centreBottom: "for one year",
    events: [
      {
        kind: "visit",
        title: "Preventive visits, counted",
        detail: "Promised four, delivered three? You’ll see it before the customer does.",
      },
      {
        kind: "warn",
        title: "30 days to go: an email",
        detail: "Enough time to call the customer and send a quote.",
      },
      {
        kind: "end",
        title: "Last day: another email",
        detail: "If it still lapses, it moves to an “ended, not renewed” list.",
      },
    ],
  },

  visibility: {
    id: "visibility",
    navLabel: "The V",
    title: "That’s what the V is for.\nVisibility.",
    lead: "Every asset gets one page that remembers everything about it, from the purchase order to the day it’s scrapped.",
    screen: {
      src: "/screens/asset-360.png",
      alt: "Asset page for a Dell Latitude 5440 in the Atlas-V demo, showing who has it, the ₹72,000 purchase price and its warranty.",
      label: "Another asset from the demo: a Latitude 5440 laptop",
    },
    marks: [
      { label: "Who has it", top: 26.5, left: 23.5, width: 18, height: 9 },
      { label: "What it cost", top: 71, left: 23.5, width: 18, height: 9 },
      { label: "Still in warranty?", top: 93.2, left: 24, width: 22, height: 8 },
    ],
    life: ["Ordered", "Received", "Assigned", "Transferred", "Repaired", "Returned", "Retired", "Disposed"],
  },

  modules: {
    id: "toolbox",
    navLabel: "The toolbox",
    title: "The rest of the toolbox",
    lead: "The other things Atlas-V carries, on real screens.",
    allLabel: "Read the full feature list",
    allHref: "/features/",
    items: [
      {
        title: "Assets and licences",
        line: "From generators to Microsoft 365 seats.",
        href: "/features/#asset-management",
        src: "/screens/licenses.png",
        alt: "Software licence register with seats used and owned, and an Over by 1 warning",
      },
      {
        title: "Service desk and SLAs",
        line: "One queue for staff, portal and QR reports.",
        href: "/features/#service-desk",
        src: "/screens/ticket-sla.png",
        alt: "Ticket screen with first response met and business time left to resolve",
      },
      {
        title: "Contracts and AMCs",
        line: "The ones you sell, and the ones you buy.",
        href: "/features/#contracts-and-amc",
        src: "/screens/vendor-amc.png",
        alt: "Vendor AMC list with expiry dates and preventive visits delivered",
      },
      {
        title: "Purchase orders and stock",
        line: "Order in ₹ with tax. Receive it, and the assets appear.",
        href: "/features/#procurement-and-stock",
        src: "/screens/purchase-orders.png",
        alt: "Purchase order list with a partly received order for ₹50,000",
      },
      {
        title: "Customer portal",
        line: "Customers check the ticket instead of calling you.",
        href: "/features/#portals",
        src: "/screens/customer-portal.png",
        alt: "Customer portal for Lakeview Dental Clinic with assets, tickets and contracts",
      },
      {
        title: "Reports",
        line: "For the Friday question: “So how are we doing?”",
        href: "/features/#dashboard-and-reports",
        src: "/screens/itsm-report.png",
        alt: "Reports screen with SLA compliance and assets by type and status",
      },
    ],
  },

  audience: {
    id: "teams",
    navLabel: "Your team",
    title: "Two kinds of teams carry this weight.",
    lead: "Atlas-V changes shape to suit. Which one is yours?",
    screens: {
      service: {
        src: "/screens/customers-list.png",
        alt: "Customer list in the demo service company: Northstar Logistics, Greenleaf Traders and Lakeview Dental Clinic",
        label: "Demo Service Company",
      },
      internal: {
        src: "/screens/dashboard.png",
        alt: "Internal IT dashboard in the demo: open tickets, SLA status, assets and items expiring soon",
        label: "Demo Internal IT",
      },
    },
  },

  maker: {
    id: "makers",
    navLabel: "Who made it",
    title: "The work nobody notices until it stops.",
    body: "That’s how Chandan P started out: keeping servers, networks and backups running. More than 12 years later he leads Tenzor Edge in Bengaluru, and Atlas-V is the tool we built to run our own AMC and IT work first.",
    quote:
      "The goal isn’t to add more tools or more complexity. It’s to add only the technology a business can sustain, operate and measurably benefit from.",
    quoteBy: "Chandan P, Founder and Principal Architect, Tenzor Edge",
    linkLabel: "Meet Tenzor Edge",
    linkHref: "/about/",
    aboveLabel: "What people notice",
    above: "“The printer isn’t working.”",
    belowLabel: "What somebody was carrying all along",
    below: [
      "Backups that restore",
      "Licences counted",
      "AMC dates",
      "Spares in stock",
      "Warranty papers",
      "Branch laptops",
      "UPS batteries",
      "CCTV at night",
      "Network gear",
      "New joiners by Monday",
      "Vendor visits",
      "Who has what",
    ],
    india: [
      "Runs on IST and your holiday list",
      "₹ and GST-style tax on purchase orders",
      "Made for phones, for people on site",
    ],
  },

  faq: {
    id: "questions",
    navLabel: "Questions",
    title: "Fair questions",
    lead: "The ones we get asked most. If yours isn’t here, write to us and a person will answer.",
    linkLabel: "Ask Tenzor Edge",
    linkHref: "/contact/",
  },

  demo: {
    id: "try-it",
    navLabel: "Try it",
    title: "Now go and find that UPS.",
    lead: "It’s in our demo company with its ticket, its visit and its AMC. Borrow somebody’s login and look around. No sign-up.",
    hint: "Start as Anil and search for TEN-00003.",
    people: [
      { name: "Anil", role: "Runs the service company", company: "Demo Service Company", tab: "service-company" },
      { name: "Suresh", role: "Technician, on the road", company: "Demo Service Company", tab: "service-company" },
      { name: "Lakeview’s manager", role: "A customer, on the portal", company: "Demo Service Company", tab: "service-company" },
      { name: "Priya", role: "Runs internal IT", company: "Demo Internal IT", tab: "internal-it" },
      { name: "Arjun", role: "Works the ticket queue", company: "Demo Internal IT", tab: "internal-it" },
      { name: "Rohit", role: "Just needs his laptop fixed", company: "Demo Internal IT", tab: "internal-it" },
    ],
    primaryCta: { label: "Open the demo logins", href: "/demo/" },
    secondaryCta: { label: "Have us show you around", href: "/contact/" },
  },

  /** Closing band shared by the inner pages. */
  finalCta: {
    title: "See it with your own eyes",
    description:
      "Open the live demo now, or talk to the people in Bengaluru who built it.",
    primaryCta: { label: "Try the live demo", href: "/demo/" },
    secondaryCta: { label: "Contact us", href: "/contact/" },
  },
} as const;
