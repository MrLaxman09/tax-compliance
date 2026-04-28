export const highlights = [
  {
    title: "Client workspace",
    description: "Upload GST, ITR, and TDS files with one clean submission flow.",
  },
  {
    title: "Filing pipeline",
    description: "Track every document from Pending to Filed without chasing updates manually.",
  },
  {
    title: "Admin control",
    description: "Review uploads, update statuses, and monitor overall workload from one place.",
  },
];

export const keyFeatures = [
  {
    icon: "DW",
    title: "100% Digital Workflow",
    detail: "Every client, document, and status update stays in one digital trail.",
  },
  {
    icon: "AU",
    title: "Auto Document Upload",
    detail: "Monthly uploads move straight into the filing and review queue.",
  },
  {
    icon: "DR",
    title: "Due Date Reminders",
    detail: "Upcoming compliance dates are surfaced before they become escalations.",
  },
  {
    icon: "FP",
    title: "Filing History & Proofs",
    detail: "Acknowledgements and prior submissions remain easy to retrieve.",
  },
  {
    icon: "CA",
    title: "Chartered Accountant Support",
    detail: "Clients can work with an accountant inside the same workflow.",
  },
  {
    icon: "SC",
    title: "Secure Cloud Storage",
    detail: "Tax files stay linked to users, records, and filing activity.",
  },
  {
    icon: "GP",
    title: "GSTN-Style Compliance Panel",
    detail: "Structured views mirror real compliance operations and tracking needs.",
  },
  {
    icon: "SD",
    title: "Same-Day Response Guarantee",
    detail: "Fast operational follow-up for active document and filing conversations.",
  },
];

export const serviceLinks = [
  { id: "gst-filing", label: "GST Filing" },
  { id: "itr-filing", label: "ITR Filing" },
  { id: "tds-filing", label: "TDS Filing" },
  { id: "business-registration", label: "Business Registration" },
];

export const serviceGroups = [
  {
    id: "tax-compliance-services",
    eyebrow: "Core filings",
    title: "Tax & Compliance Services",
    description:
      "High-frequency filing, reporting, and compliance work organized into one operating flow.",
    panelClassName: "border-stone-200 bg-white text-slate-900",
    eyebrowClassName: "text-teal-700",
    descriptionClassName: "text-slate-500",
    dividerClassName: "border-stone-200",
    itemLabelClassName: "text-slate-900",
    itemDetailClassName: "text-slate-500",
    services: [
      { id: "gst-registration", label: "GST Registration" },
      {
        id: "gst-filing",
        label: "GST Filing",
        detail: "GSTR-1 / GSTR-3B / CMP-08 / Annual",
      },
      {
        id: "itr-filing",
        label: "Income Tax Filing",
        detail: "ITR-1 to ITR-7",
      },
      { id: "tds-filing", label: "TDS / TCS Filing" },
      { id: "accounting-bookkeeping", label: "Accounting & Bookkeeping" },
      { id: "tax-audit", label: "Tax Audit" },
      { id: "roc-mca-compliances", label: "ROC / MCA Compliances" },
      { id: "payroll-processing", label: "Payroll Processing" },
      { id: "pan-tan-services", label: "PAN / TAN Services" },
      { id: "professional-tax", label: "Professional Tax" },
    ],
  },
  {
    id: "business-services",
    eyebrow: "Entity setup",
    title: "Business Services",
    description:
      "Registration and statutory onboarding support for companies, LLPs, startups, and trade licenses.",
    panelClassName: "border-stone-200 bg-stone-50 text-slate-900",
    eyebrowClassName: "text-orange-600",
    descriptionClassName: "text-slate-500",
    dividerClassName: "border-stone-200",
    itemLabelClassName: "text-slate-900",
    itemDetailClassName: "text-slate-500",
    services: [
      { id: "company-registration", label: "Company Registration" },
      { id: "llp-registration", label: "LLP Registration" },
      { id: "msme-registration", label: "MSME Registration" },
      {
        id: "startup-india-registration",
        label: "Startup India Registration",
      },
      { id: "trademark-registration", label: "Trademark Registration" },
      { id: "fssai-registration", label: "FSSAI Registration" },
      { id: "iec-code", label: "IEC Code" },
      {
        id: "business-registration",
        label: "Business Registration Support",
        detail: "General onboarding and statutory setup guidance",
      },
    ],
  },
  {
    id: "advanced-services",
    eyebrow: "Advisory",
    title: "Advanced Services",
    description:
      "Higher-value advisory, controls, and automation support for growing businesses and finance teams.",
    panelClassName: "border-slate-800 bg-slate-900 text-white",
    eyebrowClassName: "text-teal-300",
    descriptionClassName: "text-slate-300",
    dividerClassName: "border-white/10",
    itemLabelClassName: "text-white",
    itemDetailClassName: "text-slate-300",
    services: [
      { id: "business-consulting", label: "Business Consulting" },
      { id: "tax-advisory", label: "Tax Advisory" },
      { id: "internal-audit", label: "Internal Audit" },
      { id: "gst-litigation", label: "GST Litigation" },
      { id: "data-analytics", label: "Data Analytics" },
      { id: "cfo-services", label: "CFO Services" },
      { id: "compliance-automation", label: "Compliance Automation" },
    ],
  },
];

export const pricingPackages = [
  {
    id: "gst",
    plan: "GST Filing",
    price: "Rs. 1,499",
    cycle: "/month",
    summary: "For businesses that need recurring GST return support.",
    accentClassName: "text-orange-600",
    buttonClassName: "bg-green-700 text-white hover:bg-green-500",
    features: [
      "GSTR-1 and GSTR-3B support",
      "Monthly reminders and checklist",
      "Acknowledgement archive after filing",
    ],
  },
  {
    id: "itr",
    plan: "ITR Filing",
    price: "Rs. 999",
    cycle: "/return",
    summary: "For salaried, professional, and business income tax filing.",
    accentClassName: "text-teal-700",
    buttonClassName: "bg-green-700 text-white hover:bg-green-500",
    features: [
      "ITR review and preparation",
      "Document collection guidance",
      "Proofs and filing confirmation",
    ],
  },
  {
    id: "tds",
    plan: "TDS Filing",
    price: "Rs. 1,299",
    cycle: "/quarter",
    summary: "For employers and businesses handling periodic TDS obligations.",
    accentClassName: "text-orange-600",
    buttonClassName: "bg-green-700 text-white hover:bg-green-500",
    features: [
      "Quarterly return support",
      "Challan and deduction review",
      "Acknowledgement trail retained",
    ],
  },
  {
    id: "full",
    plan: "Full Compliance Plans",
    price: "Rs. 6,999",
    cycle: "/month",
    summary: "For companies that want one bundled compliance operating plan.",
    accentClassName: "text-green-500",
    buttonClassName: "bg-green-700 text-white hover:bg-green-500",
    dark: true,
    features: [
      "GST, TDS, and recurring filings",
      "Reminder coverage and accountant support",
      "Centralized document and proof tracking",
    ],
  },
];

export const pricingComparison = [
  {
    feature: "Best for",
    gst: "Regular GST monthly filers",
    itr: "Individual and business ITR cases",
    tds: "Quarterly deduction compliance",
    full: "Ongoing full-service compliance teams",
  },
  {
    feature: "Return preparation",
    gst: "GST returns",
    itr: "ITR-1 to ITR-7",
    tds: "TDS / TCS returns",
    full: "Multi-service filing coverage",
  },
  {
    feature: "Document review",
    gst: "Monthly packs",
    itr: "Return-specific papers",
    tds: "Deduction and challan records",
    full: "Recurring document operations",
  },
  {
    feature: "Due date reminders",
    gst: "Included",
    itr: "Included",
    tds: "Included",
    full: "Priority reminder coverage",
  },
  {
    feature: "Accountant support",
    gst: "Standard",
    itr: "Standard",
    tds: "Standard",
    full: "Dedicated handling lane",
  },
  {
    feature: "History and proofs",
    gst: "Included",
    itr: "Included",
    tds: "Included",
    full: "Centralized archive",
  },
  {
    feature: "Response window",
    gst: "Same business day",
    itr: "Same business day",
    tds: "Same business day",
    full: "Priority same-day handling",
  },
];

export const businessTypeOptions = [
  "Individual",
  "Proprietorship",
  "Partnership",
  "LLP",
  "Company",
];

export const whyChooseUs = [
  {
    icon: "ISO",
    title: "ISO Certified Process",
    detail: "Structured operating checkpoints keep filings, reviews, and proofs consistent.",
  },
  {
    icon: "ENC",
    title: "Secure Encryption",
    detail: "Sensitive tax data stays protected across uploads, records, and ongoing communication.",
  },
  {
    icon: "CAL",
    title: "Automated Compliance Calendar",
    detail: "Deadline tracking is built into the workflow instead of being handled manually.",
  },
  {
    icon: "ACC",
    title: "Dedicated Accountant",
    detail: "Clients get a responsible point of contact for filing follow-up and clarifications.",
  },
  {
    icon: "PRC",
    title: "Transparent Pricing",
    detail: "Package scope and pricing stay visible before a client starts the engagement.",
  },
  {
    icon: "TAT",
    title: "Fast Turnaround",
    detail: "The process is designed for same-day operational response on active matters.",
  },
];

export const workflow = [
  "Client uploads a GST, ITR, or TDS document.",
  "Admin reviews the file and updates the filing status.",
  "Client sees the latest notes and status from the dashboard.",
];

export const dashboardPreviewCards = [
  {
    label: "Pending Filings",
    value: "06",
    detail: "Awaiting review",
    tone: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    label: "In Process",
    value: "11",
    detail: "Under active handling",
    tone: "bg-sky-50 text-sky-800 border-sky-200",
  },
  {
    label: "Filed",
    value: "24",
    detail: "Acknowledged this quarter",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
];

export const dueDateReminders = [
  { title: "GSTR-3B", date: "20 Apr 2026", priority: "High" },
  { title: "TDS Return", date: "30 Apr 2026", priority: "Medium" },
  { title: "Professional Tax", date: "05 May 2026", priority: "Upcoming" },
];

export const acknowledgementHistory = [
  { title: "ITR-4 acknowledgement", ref: "ACK-ITR-40261", date: "11 Apr 2026" },
  { title: "GSTR-1 filed", ref: "GST-APR-1382", date: "09 Apr 2026" },
  { title: "CMP-08 submitted", ref: "GST-CMP-8441", date: "28 Mar 2026" },
];

export const paymentHistory = [
  { label: "GST challan", amount: "Rs. 24,800", status: "Paid" },
  { label: "TDS payment", amount: "Rs. 11,200", status: "Paid" },
  { label: "Professional tax", amount: "Rs. 2,500", status: "Scheduled" },
];

export const testimonials = [
  {
    name: "Rohit Mehta",
    company: "Mehta Industrial Supplies",
    review:
      "Earlier we were following up over calls and email chains. Now GST, TDS, and acknowledgements sit in one place and the response time is much better.",
  },
  {
    name: "Priya Jain",
    company: "Jain Wellness Foods",
    review:
      "The dashboard makes it obvious what is pending, what was filed, and what proof is available. That alone reduced a lot of confusion in monthly compliance.",
  },
  {
    name: "Aakash Verma",
    company: "Verma Design Studio",
    review:
      "For ITR and business registrations, the workflow feels structured and professional. The accountant chat and reminders are especially useful.",
  },
];

export const faqs = [
  {
    question: "Can I request GST, ITR, and TDS filing from the same platform?",
    answer:
      "Yes. The pricing and request flow supports GST Filing, ITR Filing, TDS Filing, and bundled Full Compliance Plans.",
  },
  {
    question: "What document formats can I upload for GST, ITR, and TDS work?",
    answer:
      "The platform accepts PDF, JPG, JPEG, and PNG files up to 10MB per upload for document collection and review.",
  },
  {
    question: "How do I know whether my filing is complete?",
    answer:
      "Clients can track status changes such as Pending, In Process, and Filed, and also review acknowledgement history and notes from the accountant.",
  },
  {
    question: "Do you support different ITR forms?",
    answer:
      "Yes. The service layout covers Income Tax Filing from ITR-1 to ITR-7, depending on the user profile and filing requirement.",
  },
  {
    question: "Can your team handle quarterly TDS or TCS compliance?",
    answer:
      "Yes. TDS and TCS filing support is included as a separate package and can also be part of a Full Compliance Plan.",
  },
  {
    question: "Will I receive filing proofs and payment records?",
    answer:
      "Yes. The home page preview reflects acknowledgement history, filing proofs, and payment history as part of the client experience.",
  },
];

export const careerHighlights = [
  "Work on live GST, ITR, TDS, and advisory operations.",
  "Collaborate with accountants, compliance specialists, and product teams.",
  "Build process discipline into a client-facing tax platform.",
];

export const openRoles = [
  "GST Executive",
  "Tax Analyst",
  "Compliance Associate",
  "Client Success Manager",
];



