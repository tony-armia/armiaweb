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

export interface CompanyNavTab {
  num: string;
  label: string;
  href: string;
}

export interface InfrastructureFeature {
  title: string;
  description: string;
  iconKey: "bms" | "bandwidth" | "power" | "network" | "climate" | "safety";
}

export interface ManagementLeader {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  bio: string;
}

export const COMPANY_NAV_TABS: CompanyNavTab[] = [
  { num: "01", label: "Overview", href: "#company-overview" },
  { num: "02", label: "Corporate Vision", href: "#company-vision" },
  { num: "03", label: "Infrastructure", href: "#company-infrastructure" },
  { num: "04", label: "Management Team", href: "#company-management" },
];

export const COMPANY_HERO = {
  eyebrow: "COMPANY OVERVIEW",
  headlineTop: "Software built on",
  headlineAccent: "trust & longevity.",
  summary:
    "Founded in 2003 in the Chicagoland area, Armia Systems partners with startups, SMBs, and enterprises worldwide to design custom web and mobile software, turnkey SaaS products, and resilient cloud infrastructure.",
  stats: [
    { value: "2003", label: "ESTABLISHED" },
    { value: "US + INDIA", label: "DEERFIELD & KOCHI STUDIOS" },
    { value: "3 DIVISIONS", label: "CUSTOM • SAAS • 24/7 OPS" },
  ],
};

export const COMPANY_STORY = {
  eyebrow: "CORPORATE VISION",
  visionTitle: "Our Vision",
  visionCopy:
    "With consistent pursuit of innovation and excellence, Armia aims to be a leading IT service provider recognized globally for technical excellence, responsive customer service, and long-term commitment.",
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

export const COMPANY_INFRASTRUCTURE = {
  eyebrow: "INFRASTRUCTURE",
  headlineTop: "Built inside Infopark,",
  headlineAccent: "India's bandwidth hub.",
  summary:
    "Headquartered in Illinois with our dedicated Offshore Development Center opened in 2004 inside state-owned Infopark, Kochi—designed for uninterrupted 24/7 global delivery.",
  stats: [
    { value: "2004", label: "KOCHI ODC OPENED" },
    { value: "100+ SEATS", label: "SCALABLE CAMPUS" },
    { value: "24/7/365", label: "REDUNDANT CONNECTIVITY" },
  ],
  features: [
    {
      iconKey: "bms",
      title: "Intelligent Building Management",
      description:
        "Automated facility controls inside state-owned Infopark Phase II Special Economic Zone in Kakkanad, Kochi.",
    },
    {
      iconKey: "bandwidth",
      title: "Kakkanad Bandwidth Hub",
      description:
        "Situated in Cochin's premier Tier-1 fiber corridor delivering ultra-low-latency global connectivity.",
    },
    {
      iconKey: "power",
      title: "1000 KVA Dual Power Backup",
      description:
        "Two redundant 1000 KVA diesel generators ensuring 100% continuous power uptime across engineering floors.",
    },
    {
      iconKey: "network",
      title: "Gigabit LAN & CAT6 Network",
      description:
        "Enterprise-grade Gigabit switching and structured CAT6 cabling interconnecting every engineering workstation.",
    },
    {
      iconKey: "climate",
      title: "Redundant Radio & Leased Lines",
      description:
        "Centralized 24x7 air-conditioning paired with dual radio links and underground leased fiber lines.",
    },
    {
      iconKey: "safety",
      title: "Intelligent Fire Detection",
      description:
        "Advanced automated fire detection sensors and multi-zone physical access security safeguards.",
    },
  ] as InfrastructureFeature[],
};

export const COMPANY_MANAGEMENT: ManagementLeader[] = [
  {
    id: "aji-abraham",
    name: "Aji Abraham",
    role: "Founder & CEO",
    location: "USA & India",
    image: "/images/team/aji.jpg",
    bio: "Entrepreneur behind Armia Systems, iScripts, and SupportPRO—driving profitable global growth across Chicagoland onshore leadership and Kochi offshore engineering teams since 2003.",
  },
  {
    id: "jon-skulemowski",
    name: "Jon Skulemowski",
    role: "Startup & Business Strategy Advisor",
    location: "USA",
    image: "/images/team/jon.jpg",
    bio: "Guides founders through the initial phases of launching online businesses—aligning product concepts, revenue models, and online venture strategy with the right technical roadmap.",
  },
  {
    id: "george-stanislavos",
    name: "George Stanislavos",
    role: "New Business Development Manager",
    location: "USA",
    image: "/images/team/george.jpg",
    bio: "Helps startups, enterprises, and partner agencies scope and launch custom web and mobile platforms tailored to real business opportunities and operational goals.",
  },
  {
    id: "milan-mathew",
    name: "Milan Mathew",
    role: "Business Development Manager",
    location: "India",
    image: "/images/team/milan.jpg",
    bio: "Leads strategic software programs, resource coordination, and client project bids across Armia's engineering departments.",
  },
  {
    id: "mahesh-surendran",
    name: "Mahesh Surendran",
    role: "Technical Lead",
    location: "India",
    image: "/images/team/mahesh.jpg",
    bio: "Oversees technical architecture, engineering standards, and production implementation across internal products and enterprise client builds.",
  },
];
