export type ServiceSlug =
  | "mobile-app-development"
  | "web-application-development"
  | "dedicated-development"
  | "development-services"
  | "ecommerce-design"
  | "ai-cloud-engineering"
  | "startup-consulting"
  | "iot-platform"
  | "web-hosting-support";

export interface ServiceSubOffering {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  num: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  flushBottom?: boolean;
  highlights: string[];
  offerings: ServiceSubOffering[];
  techStack: string[];
  engagementNote: string;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    slug: "mobile-app-development",
    num: "01",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    badge: "IOS • ANDROID • CROSS-PLATFORM",
    tagline: "Native and hybrid mobile applications engineered for connected enterprises.",
    summary:
      "Custom iOS, Android, and cross-platform tablet/mobile applications integrated seamlessly with new or existing web backends and cloud APIs.",
    description:
      "As mobile keeps customers connected around the clock, enterprises must extend beyond the desktop. Armia designs and engineers user-friendly, high-throughput consumer and enterprise mobile applications—including on-demand, e-commerce, routing, scheduling, audio/video, educational, and social apps—built to synchronize cleanly with your web and API ecosystem.",
    image: "/images/services/mobile-app-development.png",
    flushBottom: true,
    highlights: [
      "Native iOS (Swift / Objective-C) for iPhone & iPad",
      "Native Android (Kotlin / Java) & enterprise tablet apps",
      "Cross-platform React Native & Flutter architectures",
      "Parallel REST/GraphQL API & cloud backend engineering",
    ],
    offerings: [
      {
        title: "iOS Application Development",
        description:
          "Native iPhone and iPad apps engineered in Swift and Objective-C alongside dedicated backend APIs for consumer and enterprise workflows.",
      },
      {
        title: "Android Application Development",
        description:
          "High-performance Android applications tuned across device form factors with offline sync, push telemetry, and secure local storage.",
      },
      {
        title: "Hybrid & React Native Engineering",
        description:
          "Shared-codebase mobile velocity when time-to-market matters, without compromising native gesture responsiveness.",
      },
      {
        title: "API & Companion App Integration",
        description:
          "Seamless integration with existing enterprise ERPs, payment gateways, and SaaS platforms via low-latency mobile APIs.",
      },
    ],
    techStack: ["Swift", "Kotlin", "React Native", "Flutter", "Firebase", "REST / GraphQL"],
    engagementNote: "Fixed-scope delivery or dedicated mobile engineering pod",
  },
  {
    slug: "web-application-development",
    num: "02",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    badge: "FULL-STACK WEB • SAAS • APIS",
    tagline: "High-concurrency web platforms, SaaS portals, and custom PHP/Node/React systems.",
    summary:
      "Scalable enterprise web applications, multi-tenant SaaS portals, and custom API architectures built on modern full-stack technologies.",
    description:
      "From greenfield SaaS platforms to mission-critical enterprise re-architectures, we engineer fast, maintainable web applications tailored to complex business logic. Our teams combine deep PHP/MySQL and open-source mastery with modern Next.js, React, TypeScript, and Node.js architectures.",
    image: "/images/services/web-application-development.png",
    highlights: [
      "Full-stack Next.js, React, TypeScript & Node.js platforms",
      "Enterprise PHP / Laravel / LAMP web systems & modernization",
      "Multi-tenant SaaS portals, RBAC & subscription billing",
      "High-throughput API gateways & third-party integrations",
    ],
    offerings: [
      {
        title: "Custom Web Portals & SaaS",
        description:
          "End-to-end engineering of customer portals, internal operations dashboards, and multi-tenant B2B SaaS products.",
      },
      {
        title: "PHP & Open-Source Mastery",
        description:
          "Over two decades of production PHP/MySQL engineering across custom frameworks, Laravel, and scalable LAMP deployments.",
      },
      {
        title: "Modern Frontend Architecture",
        description:
          "Responsive, accessible interfaces built with React and Next.js for sub-second navigation and SEO performance.",
      },
      {
        title: "API & Microservices Orchestration",
        description:
          "Clean REST and GraphQL contracts connecting web frontends, mobile clients, ERPs, and payment processors.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PHP / MySQL", "PostgreSQL"],
    engagementNote: "Architecture audit, full-cycle build, or ongoing team extension",
  },
  {
    slug: "dedicated-development",
    num: "03",
    title: "Dedicated Development Teams",
    shortTitle: "Dedicated Teams",
    badge: "168 HRS/MO PODS • ZERO PM OVERHEAD",
    tagline: "Exclusive engineering pods backed by UX/UI, QA, architects, and a dedicated PM.",
    summary:
      "Full-time, project-exclusive developers working 168 hours/month—supported by UX/UI designers, QA analysts, DevOps, and a non-billed Project Manager.",
    description:
      "Our Dedicated Development service gives you an exclusive engineering team focused 100% on your roadmap rather than splitting attention across multiple clients. Supported on-demand by System Architects, UX/UI specialists, QA analysts, and DevOps engineers—and championed by an in-house Project Manager at zero extra billing.",
    image: "/images/services/dedicated-development.png",
    flushBottom: true,
    highlights: [
      "168 dedicated engineering hours per developer each month",
      "Exclusive project focus for higher code quality & velocity",
      "In-house Project Manager included at zero extra billing",
      "Weekly progress demos, sprint reports & transparent tracking",
    ],
    offerings: [
      {
        title: "Exclusive Full-Time Engineers",
        description:
          "Scale from one senior specialist to a multi-disciplinary squad working solely on your product backlog.",
      },
      {
        title: "Complimentary Project Management",
        description:
          "Dedicated in-house PMs act as your customer champion, handling weekly reporting and sprint ceremonies without extra PM billing.",
      },
      {
        title: "On-Demand Cross-Functional Support",
        description:
          "Tap into Armia's UX/UI experts, QA automation engineers, System Architects, and DevOps specialists as milestones demand.",
      },
      {
        title: "Transparent Weekly Cadence",
        description:
          "Direct Slack/Teams collaboration, weekly live progress reviews, and predictable monthly capacity.",
      },
    ],
    techStack: ["Dedicated Pods", "Agile Sprints", "QA Automation", "DevOps", "US + India Overlap"],
    engagementNote: "Monthly dedicated pod • 1 to 15+ full-time engineers",
  },
  {
    slug: "development-services",
    num: "04",
    title: "Software Product & Custom Engineering",
    shortTitle: "Product Engineering",
    badge: "IDEA TO LAUNCH • OPEN SOURCE MODS",
    tagline: "Full-lifecycle software product engineering and open-source customization.",
    summary:
      "Turn raw product concepts into viable, scalable software—or customize proven open-source platforms to launch faster at lower cost.",
    description:
      "Whether building a proprietary software product from scratch or adapting an existing open-source foundation to your exact workflows, Armia guides teams from requirements discovery through architecture, implementation, QA hardening, and production launch.",
    image: "/images/services/development-services.png",
    highlights: [
      "Concept-to-launch software product engineering",
      "Strategic open-source platform evaluation & customization",
      "Legacy monolith decoupling & database optimization",
      "Automated testing, CI/CD pipelines & release governance",
    ],
    offerings: [
      {
        title: "Software Product Development",
        description:
          "Transform product hypotheses into production-ready web, cloud, and mobile software built for long-term maintainability.",
      },
      {
        title: "Open-Source Modification",
        description:
          "Avoid reinventing commodity infrastructure—we evaluate, customize, and harden open-source foundations to fit your exact goals.",
      },
      {
        title: "Legacy Modernization",
        description:
          "Refactor aging codebases into clean, modular services and modern UIs without disrupting live customer operations.",
      },
      {
        title: "Quality Assurance & Security Hardening",
        description:
          "Comprehensive functional, load, and security testing ensuring production readiness before every release.",
      },
    ],
    techStack: ["TypeScript", "Python", "PHP", "Docker", "CI/CD", "Automated QA"],
    engagementNote: "Fixed-price milestone quotes or time-and-materials",
  },
  {
    slug: "ecommerce-design",
    num: "05",
    title: "E-Commerce & Marketplace Design",
    shortTitle: "E-Commerce",
    badge: "MULTI-VENDOR • DROPSHIP • CHECKOUT",
    tagline: "High-converting online stores, multi-vendor marketplaces, and custom checkouts.",
    summary:
      "Custom e-commerce storefronts and multi-seller marketplaces supporting physical goods, digital downloads, subscriptions, and dropship workflows.",
    description:
      "We engineer e-commerce experiences built to convert—supporting unlimited products and categories, secure global checkouts, multi-vendor commission splits, and subscription billing. Leverage our own iScripts MultiCart core or leading platforms like Shopify, Magento, and WooCommerce.",
    image: "/images/services/ecommerce-design.png",
    highlights: [
      "Multi-vendor, multi-seller & distributed e-commerce builds",
      "Dropshipping, digital downloads & recurring subscriptions",
      "iScripts MultiCart, Shopify, WooCommerce & Magento expertise",
      "Conversion-focused UX, SEO structure & payment security",
    ],
    offerings: [
      {
        title: "Multi-Vendor Marketplace Builds",
        description:
          "Custom vendor portals, split payouts, dynamic commissions, and unified catalogs powered by iScripts MultiCart or bespoke stacks.",
      },
      {
        title: "Custom Storefront Design & UX",
        description:
          "Responsive, fast-loading product discovery and frictionless checkout flows engineered to maximize order conversion.",
      },
      {
        title: "Platform Flexibility",
        description:
          "Deep implementation experience across iScripts MultiCart, Magento Enterprise/Community, WooCommerce, and Shopify.",
      },
      {
        title: "ERP, Shipping & Tax Integrations",
        description:
          "Real-time carrier rates, automated tax calculation, inventory synchronization, and CRM webhooks.",
      },
    ],
    techStack: ["iScripts MultiCart", "Shopify", "Magento", "WooCommerce", "Stripe", "Next.js"],
    engagementNote: "Custom build or rapid iScripts marketplace customization",
  },
  {
    slug: "ai-cloud-engineering",
    num: "06",
    title: "AI, Data & Cloud Engineering",
    shortTitle: "AI & Cloud",
    badge: "RAG • AGENTIC AI • AWS / GCP",
    tagline: "Production LLM pipelines, autonomous agents, and elastic multi-region cloud.",
    summary:
      "Enterprise AI integration, domain-adapted RAG systems, autonomous multi-agent workflows, and Zero-Trust Kubernetes cloud infrastructure.",
    description:
      "We embed production-grade artificial intelligence and resilient cloud engineering into operational systems—combining enterprise RAG pipelines and agentic orchestration with automated Terraform Infrastructure-as-Code and multi-region AWS, Azure, and GCP deployments.",
    image: "/images/services/ai-cloud-engineering.png",
    highlights: [
      "Enterprise RAG pipelines & private knowledge retrieval",
      "Autonomous multi-agent workflows & tool orchestration",
      "Multi-region Kubernetes on AWS, Azure & Google Cloud",
      "Zero-Trust security, SOC-2 readiness & CI/CD GitOps",
    ],
    offerings: [
      {
        title: "Enterprise RAG & Custom AI Agents",
        description:
          "Connect foundation models securely to proprietary databases and documents with citation guardrails and zero data retention.",
      },
      {
        title: "Agentic Workflow Automation",
        description:
          "Multi-step autonomous agents that triage support, generate technical specifications, and automate operational back-office flows.",
      },
      {
        title: "Cloud Migration & Kubernetes",
        description:
          "Containerized topologies with automated failover, horizontal scaling, and 40%+ cloud cost optimization.",
      },
      {
        title: "DevOps & Infrastructure as Code",
        description:
          "Reproducible Terraform stacks, automated canary deployments, and observability telemetry.",
      },
    ],
    techStack: ["OpenAI / LLMs", "Python", "AWS / GCP", "Kubernetes", "Terraform", "Vector DBs"],
    engagementNote: "AI readiness sprint or full cloud transformation",
  },
  {
    slug: "startup-consulting",
    num: "07",
    title: "Startup Consulting & Venture Advisory",
    shortTitle: "Startup Consulting",
    badge: "LISTEN • ADVISE • CREATE • DELIVER",
    tagline: "Evidence-based product strategy, MVP scoping, and cost-efficient launch execution.",
    summary:
      "Dedicated advisory for founders at every stage—combining your domain insight with 20+ years of software venture engineering.",
    description:
      "Building a successful product takes more than writing code. Regardless of your startup's maturity, Armia partners closely with founders through our four-step discipline: We Listen, We Advise, We Create, and We Deliver—aligning customer discovery, unit economics, and technical architecture to keep burn low and product quality high.",
    image: "/images/services/startup-consulting.png",
    highlights: [
      "We Listen — product, market & customer discovery alignment",
      "We Advise — TCO reduction & superior customer experience",
      "We Create — rapid prototyping & multidisciplinary MVP build",
      "We Deliver — evidence-based iteration & consistent quality",
    ],
    offerings: [
      {
        title: "01 / We Listen",
        description:
          "We respect that you know your market best—enhancing your domain insight through structured client development and user discovery.",
      },
      {
        title: "02 / We Advise",
        description:
          "Combine our two decades of engineering lessons with your vision to avoid costly architectural detours and sharpen UX.",
      },
      {
        title: "03 / We Create",
        description:
          "Assemble the right blend of architects, product designers, and engineers to turn validated plans into working software.",
      },
      {
        title: "04 / We Deliver",
        description:
          "Execute an evidence-based delivery process that measures what works and ships consistent, launch-ready quality.",
      },
    ],
    techStack: ["MVP Roadmaps", "Architecture Audits", "TCO Modeling", "AI Idea Validator"],
    engagementNote: "Advisory workshops, technical due diligence & MVP pods",
  },
  {
    slug: "iot-platform",
    num: "08",
    title: "IoT & Connected Device Platforms",
    shortTitle: "IoT Platform",
    badge: "SMART HOME • SMART OFFICE • AI VISION",
    tagline: "Interconnected hardware ecosystems, telemetry clouds, and vision-enabled IoT.",
    summary:
      "End-to-end IoT software platforms for Smart Homes, Smart Offices, and industrial sensor networks paired with AI and computer vision.",
    description:
      "We help fast-moving hardware and industrial innovators build the cloud intelligence, device communication protocols, and mobile control apps behind Smart Home, Smart Office, and commercial IoT ecosystems—bridging real-time sensor inputs with AI and vision analytics.",
    image: "/images/services/iot-platform.png",
    highlights: [
      "Smart Home, Smart Office & commercial IoT architectures",
      "Real-time device-to-cloud telemetry & fleet control",
      "AI & Computer Vision integration on edge and cloud",
      "Companion iOS/Android control apps & admin consoles",
    ],
    offerings: [
      {
        title: "Smart Home & Office Ecosystems",
        description:
          "Unified device provisioning, automation rules, and intuitive mobile dashboards for residential and commercial spaces.",
      },
      {
        title: "Device Telemetry & Cloud Ingestion",
        description:
          "Reliable MQTT/WebSocket ingestion pipelines processing continuous sensor streams at scale.",
      },
      {
        title: "AI & Computer Vision Intelligence",
        description:
          "Pair connected cameras and sensors with machine learning models to automate anomaly detection and real-world decisions.",
      },
      {
        title: "Partner Co-Engineering",
        description:
          "Collaborate directly with firmware and hardware teams on APIs, OTA updates, and user portals.",
      },
    ],
    techStack: ["MQTT", "AWS IoT", "Computer Vision", "Edge AI", "WebSockets", "Mobile Apps"],
    engagementNote: "Custom IoT cloud platform & companion mobile apps",
  },
  {
    slug: "web-hosting-support",
    num: "09",
    title: "Web Hosting & 24/7 Infrastructure Support",
    shortTitle: "Hosting Support",
    badge: "POWERED BY SUPPORTPRO • 24/7 OPS",
    tagline: "Transparent white-label technical support, server admin, and data center ops.",
    summary:
      "World-class 24/7 server administration, live chat, ticket support, security hardening, and migrations delivered transparently under SupportPRO.",
    description:
      "Delivered through Armia's specialized SupportPRO division, we take care of your hosting customers as seamlessly as your own in-house team. Free your internal leaders to focus on growth and customer acquisition while our trained engineers deliver 24/7 ticket/chat support, server monitoring, security hardening, and data center operations.",
    image: "/images/services/web-hosting-support.png",
    highlights: [
      "100% transparent white-label live chat & ticket support",
      "24/7 server monitoring, reboot & incident remediation",
      "Server security administration, patching & hardening",
      "Zero-downtime server migrations, backups & data center ops",
    ],
    offerings: [
      {
        title: "Dedicated Staff, Live Chat & Ticket Support",
        description:
          "Trained technical support engineers resolving L1–L3 hosting tickets and live chats transparently under your brand.",
      },
      {
        title: "Server Administration & Monitoring",
        description:
          "Proactive 24/7 server health monitoring, automated reboots, performance tuning, and OS maintenance.",
      },
      {
        title: "Server Security & Hardening",
        description:
          "Firewall governance, vulnerability patching, malware mitigation, and proactive intrusion defense.",
      },
      {
        title: "Data Center Support & Migrations",
        description:
          "Hands-on programming support, zero-downtime server migrations, and verified backup recovery drills.",
      },
    ],
    techStack: ["SupportPRO", "cPanel / WHM", "Linux / Cloud", "24/7 NOC", "Security Ops"],
    engagementNote: "Dedicated support plans or per-server SLA coverage",
  },
];
