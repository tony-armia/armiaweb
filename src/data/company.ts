export interface CompanyDivision {
  num: string;
  id: string;
  name: string;
  role: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
}

export interface CompanyPrinciple {
  title: string;
  description: string;
  iconKey: "quality" | "hybrid" | "ownership" | "innovation";
}

export const COMPANY_HERO = {
  eyebrow: "COMPANY OVERVIEW",
  headlineTop: "Software built on",
  headlineAccent: "trust & longevity.",
  summary:
    "Armia Systems partners with startups, SMBs, and enterprises worldwide to design custom web and mobile software, turnkey SaaS products, and resilient cloud infrastructure.",
  stats: [
    { value: "2003", label: "ESTABLISHED" },
    { value: "US + INDIA", label: "CHICAGO & KOCHI STUDIOS" },
    { value: "3 DIVISIONS", label: "CUSTOM • SAAS • 24/7 OPS" },
  ],
};

export const COMPANY_STORY = {
  eyebrow: "VISION & CULTURE",
  visionTitle: "Our Vision",
  visionCopy:
    "To be a leading IT service provider recognized globally for technical excellence, responsive customer service, and long-term commitment through steady innovation.",
  philosophyTitle: "How We Work",
  philosophyCopy:
    "Our culture values practical problem-solving—turning fresh ideas into reliable software through continuous learning, clean architecture, and stakeholder-first execution.",
  leadershipNote:
    "Founder-led by Aji Abraham alongside senior engineering directors, solution architects, and delivery leads.",
  credentials: [
    { label: "Quality Management", value: "ISO 9001:2015 Certified" },
    { label: "Healthcare Readiness", value: "HIPAA-Compliant Delivery" },
    { label: "Cloud Ecosystem", value: "AWS Partner & DevOps Ready" },
    { label: "Workplace Culture", value: "Great Place to Work Certified" },
  ],
};

export const COMPANY_DIVISIONS: CompanyDivision[] = [
  {
    num: "01",
    id: "armia-systems",
    name: "Armia Systems",
    role: "Custom Web, Mobile & AI Engineering",
    description:
      "Full-lifecycle software engineering tailored to your workflows—from custom web portals, native iOS/Android and React Native apps, and IoT systems to dedicated engineering teams and startup MVP consulting.",
    highlights: [
      "Custom Web & Mobile Applications",
      "Dedicated Full-Time Engineering Pods",
      "Applied AI, Cloud & IoT Solutions",
    ],
    ctaLabel: "Explore Services",
    href: "/services",
  },
  {
    num: "02",
    id: "iscripts",
    name: "iScripts",
    role: "Turnkey Software & SaaS Products",
    description:
      "Armia's software product division empowering founders and businesses to launch online marketplaces, service platforms, and e-commerce stores faster using customizable, source-code-accessible software.",
    highlights: [
      "Multi-Vendor & Storefront Platforms",
      "Mobility, Booking & SaaS Frameworks",
      "Source-Code Ownership & Customization",
    ],
    ctaLabel: "Explore Platforms",
    href: "/products",
  },
  {
    num: "03",
    id: "supportpro",
    name: "SupportPRO",
    role: "24/7 Infrastructure & Cloud Management",
    description:
      "Round-the-clock server administration, DevOps scaling, security hardening, and white-label technical support for data centers, web hosts, and mission-critical cloud environments.",
    highlights: [
      "24/7 Server Monitoring & Remediation",
      "AWS, GCP, Azure & Linux Ops",
      "Transparent L1–L3 Technical Support",
    ],
    ctaLabel: "Explore 24/7 Ops",
    href: "/services/web-hosting-support",
  },
];

export const COMPANY_PRINCIPLES: CompanyPrinciple[] = [
  {
    iconKey: "hybrid",
    title: "Hybrid Delivery Model",
    description:
      "Onshore account leadership and technical scoping paired seamlessly with dedicated offshore engineering capacity.",
  },
  {
    iconKey: "quality",
    title: "Predictable Cadence",
    description:
      "Weekly live demos, peer-reviewed pull requests, and structured QA gates across every development milestone.",
  },
  {
    iconKey: "ownership",
    title: "Full IP & Transparency",
    description:
      "Strict mutual NDA protection, scoped credentials, and complete source-code ownership on every build.",
  },
  {
    iconKey: "innovation",
    title: "Future-Ready Craft",
    description:
      "Continuous adaptation across modern full-stack web, mobile, cloud-native scaling, and applied AI workflows.",
  },
];
