import { NavLink, ServiceItem, Testimonial, PartnerType, FooterSection, DetailedService } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'services' },
];

// --- CONTENT STRINGS ---

export const HERO_CONTENT = {
  title: "Your Trusted Partner in Clinical Research",
  subtitle: "Experienced Consultation for Quality and Compliance.",
  description: "We combine regulatory rigor with a collaborative, practical approach that integrates seamlessly into day-to-day clinical operations. Our work is grounded in current ICH E6(R3) principles and FDA and EMA inspection expectations—so quality is built into processes, oversight, and decision-making from the start."
};

export const PARTNERSHIP_APPROACH = {
  title: "Our Partnership Approach",
  text: "We operate as an extension of your team, aligning quality oversight with operational realities. Our consultants focus on proactive risk identification, critical process control, and data integrity—supporting compliance without unnecessary burden.",
  valuesTitle: "What clients value:",
  values: [
    "A calm, trusted presence before and during inspections",
    "Clear, risk-based prioritization aligned to study objectives",
    "Practical guidance that teams can apply immediately",
    "Consistent communication and accountable follow-through"
  ]
};

export const WHO_WE_SUPPORT: PartnerType[] = [
  {
    title: 'Investigator Sites',
    description: 'We help sites prepare for inspections, strengthen documentation practices, and respond confidently to regulatory inquiries—while respecting staffing constraints and enrollment priorities. Outcome: Inspection-ready sites with confident teams and organized records.'
  },
  {
    title: 'CROs',
    description: 'CROs engage us as a flexible quality partner to support sponsors and sites with independent audits, inspection readiness, and remediation support. Outcome: Consistent on-time quality delivery and strengthened sponsor confidence.'
  },
  {
    title: 'Sponsors',
    description: 'Sponsors partner with us to ensure inspection readiness is proactive, proportionate, and aligned with GCP, FDA and EMA expectations. Outcome: Controlled inspection narratives and defensible compliance.'
  }
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    title: 'Inspection Readiness',
    description: 'Proactive assessments, mock inspections, and real-time support aligned with FDA BIMO and EMA inspection frameworks.',
    iconName: 'ClipboardCheck'
  },
  {
    title: 'Audits',
    description: 'Independent, risk-based GCP audits focused on meaningful improvement and regulatory readiness.',
    iconName: 'FileSearch'
  },
  {
    title: 'Investigator Support',
    description: 'Hands-on quality and operational support to strengthen site performance and inspection outcomes.',
    iconName: 'Handshake'
  }
];

export const DETAILED_SERVICES: DetailedService[] = [
  {
    title: 'Inspection Readiness',
    summary: 'We help organizations prepare proactively for regulatory inspections.',
    details: 'We help organizations prepare proactively for regulatory inspections by identifying risk early, strengthening documentation practices, and ensuring teams understand how to communicate compliance effectively.',
    listItems: ['Regulatory alignment: FDA BIMO, EMA GCP inspections, ICH E6(R3), ALCOA+ data integrity principles.']
  },
  {
    title: 'Audits',
    summary: 'Our audits are designed to provide clear insight.',
    details: 'Our audits are designed to provide clear insight into compliance posture while supporting operational improvement.',
    listItems: ['Scope includes: site audits, CRO/vendor audits, due diligence, for-cause audits, CAPA support.']
  },
  {
    title: 'Investigator Support',
    summary: 'We provide practical, hands-on support for sites.',
    details: 'We provide practical, hands-on support for sites across study start-up, conduct, and post-inspection remediation.'
  }
];

export const ABOUT_PAGE_CONTENT = {
  mainText: "We are a boutique clinical research consulting firm specializing in quality, compliance, and inspection readiness. Our consultants bring deep experience across FDA and EMA inspections, site operations, CRO oversight, and sponsor quality systems.",
  subText: "We believe trust is built through consistency, transparency, and sound regulatory judgment. Our goal is not just inspection success—but sustainable quality practices that endure long after an inspection concludes.",
  fdaVsEma: {
    title: "FDA vs EMA Emphasis",
    text: "While our methodologies align globally, we tailor preparation and inspection strategy based on agency focus:",
    points: [
      "FDA: Emphasis on data integrity, protocol compliance, investigator oversight, and contemporaneous documentation.",
      "EMA: Emphasis on system-level controls, delegation clarity, and sponsor oversight effectiveness."
    ]
  },
  vendorPositioning: {
    title: "Preferred Vendor Positioning",
    text: "GCP Clinical Trials, LLC offers flexible engagement models and consistent quality delivery, making us well-suited as a preferred vendor for sponsors and CROs.",
    points: [
      "Demonstrated inspection readiness expertise",
      "Risk-based, regulator-aligned methodologies",
      "Ability to scale support across studies and sites",
      "Independent, objective quality oversight",
      "Strong track record of collaborative delivery"
    ]
  }
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The auditors' guidance was practical, calm, and clearly aligned with regulatory expectations. Our team felt prepared after the inspection readiness training and supported throughout the inspection.",
    author: "Director, Clinical Operations"
  },
  {
    quote: "The auditor operated as a true partner—knowledgeable, responsive, and trusted by both site and sponsor.",
    author: "Quality Lead, CRO"
  }
];

export const FOOTER_LINKS: FooterSection[] = [
  {
    title: 'Services',
    links: [
      { label: 'Inspection Readiness', page: 'services' },
      { label: 'GCP Audits', page: 'services' },
      { label: 'Investigator Support', page: 'services' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', page: 'about' },
      { label: 'Contact', page: 'contact' }
    ]
  }
];