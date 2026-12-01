export type TechCategoryId =
  | "frontend"
  | "backend"
  | "mobile"
  | "databases"
  | "ai-iot"
  | "cloud-devops"
  | "commerce-cms";

export interface TechCategory {
  id: TechCategoryId;
  num: string;
  tabLabel: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  highlight: string;
  bgImage: string;
  accentHex: string;
}

export interface TechPrinciple {
  title: string;
  description: string;
  iconKey: "fit" | "maintain" | "security" | "integration";
}

export const TECHNOLOGY_HERO = {
  eyebrow: "WEB & PLATFORM STACK",
  headlineTop: "Proven tech,",
  headlineAccent: "built to last.",
  summary:
    "We build with battle-tested languages, modern web and mobile frameworks, resilient databases, and cloud infrastructure—selecting the right stack for your roadmap, budget, and scale.",
  stats: [
    { value: "7 DOMAINS", label: "WEB • MOBILE • AI • CLOUD" },
    { value: "OPEN & CUSTOM", label: "PHP • NODE • PYTHON • REACT" },
    { value: "MULTI-CLOUD", label: "AWS • AZURE • GOOGLE CLOUD" },
  ],
};

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    num: "01",
    tabLabel: "Frontend",
    title: "Frontend & UI Engineering",
    tagline: "Fast, accessible interfaces built for desktop and mobile browsers.",
    description:
      "Responsive web interfaces engineered for clean navigation, sub-second page transitions, and maintainable component systems.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Angular",
      "Redux",
      "HTML5 / CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
    highlight: "SEO-friendly rendering & WCAG accessibility",
    bgImage: "/images/technology/bg-1.jpg",
    accentHex: "#FF5A00",
  },
  {
    id: "backend",
    num: "02",
    tabLabel: "Backend",
    title: "Backend Languages & Frameworks",
    tagline: "Dependable server-side architectures tailored to complex workflows.",
    description:
      "Over two decades of open-source and enterprise backend mastery across high-traffic APIs, custom portals, and legacy upgrades.",
    technologies: [
      "PHP / Laravel",
      "Node.js",
      "Python",
      ".NET",
      "Ruby on Rails",
      "Java",
      "GraphQL",
      "REST APIs",
    ],
    highlight: "Clean API contracts & modular codebases",
    bgImage: "/images/technology/bg-2.jpg",
    accentHex: "#3B82F6",
  },
  {
    id: "mobile",
    num: "03",
    tabLabel: "Mobile",
    title: "Mobile App Technologies",
    tagline: "Smooth native and cross-platform apps synced with your cloud backend.",
    description:
      "Consumer and enterprise mobile applications engineered for responsive gestures, offline sync, and reliable app-store delivery.",
    technologies: [
      "Swift (iOS)",
      "Kotlin",
      "Android",
      "React Native",
      "Flutter",
      "HTML5 Mobile",
      "Firebase",
    ],
    highlight: "iPhone, iPad, Android & tablet support",
    bgImage: "/images/technology/bg-3.jpg",
    accentHex: "#A855F7",
  },
  {
    id: "databases",
    num: "04",
    tabLabel: "Databases",
    title: "Databases & Data Storage",
    tagline: "Structured and high-scale data stores tuned for speed and accuracy.",
    description:
      "Relational and NoSQL engines configured with clean schemas, caching layers, automated backups, and query optimization.",
    technologies: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Cassandra",
      "Oracle",
      "Hadoop",
      "Teradata",
    ],
    highlight: "Indexed performance & automated failover",
    bgImage: "/images/technology/bg-4.jpg",
    accentHex: "#14B8A6",
  },
  {
    id: "ai-iot",
    num: "05",
    tabLabel: "AI & IoT",
    title: "AI, Machine Learning & IoT",
    tagline: "Practical intelligence and connected sensor platforms in production.",
    description:
      "Integrating natural language processing, recommendation engines, computer vision, and smart-device telemetry into everyday software.",
    technologies: [
      "LLMs & NLP",
      "AWS ML",
      "Azure AI",
      "Google Cloud AI",
      "Core ML",
      "Computer Vision",
      "MQTT & IoT",
    ],
    highlight: "Applied automation with privacy guardrails",
    bgImage: "/images/technology/bg-5.jpg",
    accentHex: "#EC4899",
  },
  {
    id: "cloud-devops",
    num: "06",
    tabLabel: "Cloud & Ops",
    title: "Cloud, DevOps & 24/7 Infrastructure",
    tagline: "Elastic hosting, automated pipelines, and round-the-clock monitoring.",
    description:
      "Managed cloud migrations, containerized deployments, server hardening, and 24/7 infrastructure support backed by our SupportPRO ops team.",
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "GitOps CI/CD",
      "Linux Server",
      "SupportPRO NOC",
    ],
    highlight: "High availability & automated disaster recovery",
    bgImage: "/images/technology/bg-2.jpg",
    accentHex: "#38BDF8",
  },
  {
    id: "commerce-cms",
    num: "07",
    tabLabel: "E-Commerce & CMS",
    title: "E-Commerce, CMS & Accelerators",
    tagline: "Flexible storefronts, multi-vendor marketplaces, and content platforms.",
    description:
      "Custom commerce builds paired with leading open-source platforms and our proprietary iScripts and Icarus frameworks for faster launch.",
    technologies: [
      "iScripts Suite",
      "Icarus CMS",
      "Shopify",
      "Magento",
      "WooCommerce",
      "Drupal",
      "WordPress",
      "Stripe",
    ],
    highlight: "Multi-vendor splits, bookings & source control",
    bgImage: "/images/technology/bg-1.jpg",
    accentHex: "#FF5A00",
  },
];

export const PROPRIETARY_ACCELERATORS = [
  {
    badge: "PROPRIETARY ENGINE",
    name: "iScripts Platform Suite",
    description:
      "Ready-to-customize marketplace, store-builder, and SaaS cores distributed with full source access so founders launch proven business models in weeks rather than months.",
    href: "/products",
    cta: "View Product Platforms",
  },
  {
    badge: "MODULAR FOUNDATION",
    name: "Icarus Web & CMS Core",
    description:
      "Armia's structured API and content management foundation engineered to power multi-platform web portals and companion mobile apps from one unified backend.",
    href: "/services/web-application-development",
    cta: "Explore Web Engineering",
  },
];

export const TECH_PRINCIPLES: TechPrinciple[] = [
  {
    iconKey: "fit",
    title: "Stack Fit Over Hype",
    description:
      "We recommend languages and frameworks suited to your team, traffic profile, and long-term maintenance budget—not passing trends.",
  },
  {
    iconKey: "maintain",
    title: "Clean Maintainability",
    description:
      "Typed interfaces, documented APIs, and modular codebases ensure your internal developers or our pods can extend features safely.",
  },
  {
    iconKey: "security",
    title: "Security Built Into Every Layer",
    description:
      "Encrypted transport, parameterized queries, role-based access control, and server hardening come standard across every stack.",
  },
  {
    iconKey: "integration",
    title: "Seamless Integrations",
    description:
      "Connect new web, mobile, and AI layers cleanly to existing ERPs, CRMs, payment processors, and legacy databases.",
  },
];
