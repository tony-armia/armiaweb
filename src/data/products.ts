export type ProductCategorySlug =
  | "marketplaces"
  | "mobility"
  | "logistics"
  | "developer"
  | "fintech"
  | "social"
  | "saas"
  | "iaas"
  | "cms";

export interface AiAccelerator {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  url: string;
  ctaLabel: string;
}

export interface ProductCategory {
  slug: ProductCategorySlug;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: "ISCRIPTS" | "ARMIA CORE" | "ARMIA AI" | "OPEN SOURCE";
  category: ProductCategorySlug;
  tagline: string;
  description: string;
  deploymentModel: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  liveCtaLabel?: string;
}

export const AI_ACCELERATORS: AiAccelerator[] = [
  {
    id: "startup-idea-validator",
    badge: "CUSTOM GPT AGENT",
    name: "Startup Idea Validator",
    tagline: "Algorithmic stress-testing, TAM & unit economics validation before coding.",
    url: "https://chatgpt.com/g/g-6a01641dd5448191bc1e3e6a04433e1f-startup-idea-validator",
    ctaLabel: "Launch Validator",
  },
  {
    id: "startup-blueprint-maker",
    badge: "AGENT.AI ARCHITECT",
    name: "Startup Blueprint Maker",
    tagline: "Autonomous ERD, API contracts, sprint backlogs & cloud manifest generator.",
    url: "https://agent.ai/profile/StartupAgent",
    ctaLabel: "Run Blueprint Maker",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "marketplaces",
    num: "01",
    title: "Marketplace Solutions",
    shortTitle: "Marketplaces",
    tagline: "Multi-vendor e-commerce, food delivery & on-demand service engines.",
    description:
      "Instantly launch scalable multi-vendor marketplaces, food ordering networks, print-on-demand stores, and on-demand service platforms with 100% customizable source code.",
    image: "/images/products/marketplace.jpg",
    badge: "E-COMMERCE & MULTI-VENDOR",
  },
  {
    slug: "mobility",
    num: "02",
    title: "Mobility Solutions",
    shortTitle: "Mobility",
    tagline: "Mobile-first apps, no-code app studio & conversational AI chat.",
    description:
      "Engage customers with pre-fabricated, customizable iOS and Android apps, white-label mobile messaging, and custom AI support agents built for mobile-first growth.",
    image: "/images/products/mobility-apps.jpg",
    badge: "MOBILE-FIRST PRODUCTS",
  },
  {
    slug: "logistics",
    num: "03",
    title: "Logistics Solutions",
    shortTitle: "Logistics",
    tagline: "Last-mile delivery ERP, 3PL portals & carrier bidding networks.",
    description:
      "Purpose-built logistics software for first-mile, 3PL, and freight operators—featuring live GPS telemetry, driver apps, rate quotes, and self-service customer portals.",
    image: "/images/products/logistics.jpg",
    badge: "3PL & LAST-MILE ERP",
  },
  {
    slug: "developer",
    num: "04",
    title: "Developer Solutions",
    shortTitle: "Developer",
    tagline: "Native video & chat SDKs, ad servers & LAMP/MEAN frameworks.",
    description:
      "Accelerate engineering with lightweight MVC and MEAN frameworks, native iOS/Android video editing SDKs, Firebase chat libraries, and publisher ad management.",
    image: "/images/products/developer.jpg",
    badge: "SDKS & FRAMEWORKS",
  },
  {
    slug: "fintech",
    num: "05",
    title: "Fintech Solutions",
    shortTitle: "Fintech",
    tagline: "Peer-to-peer lending, digital wallets & financial infrastructure.",
    description:
      "Digital financial platforms engineered for secure, cost-effective lending, borrower underwriting, investor portfolio management, and automated origination workflows.",
    image: "/images/products/fintech.jpg",
    badge: "LENDING & LEDGERS",
  },
  {
    slug: "social",
    num: "06",
    title: "Social Media Solutions",
    shortTitle: "Social Media",
    tagline: "AI sentiment routing, social networks & peer-to-peer commerce.",
    description:
      "Harness social selling, AI-powered sentiment monitoring, group bulk buying, and private community networks with full data ownership and white-label control.",
    image: "/images/products/social.jpg",
    badge: "SOCIAL & AI SENTIMENT",
  },
  {
    slug: "saas",
    num: "07",
    title: "Whitelabel SaaS Platforms",
    shortTitle: "Whitelabel SaaS",
    tagline: "Turnkey subscription OTT streaming & multi-tenant cloud apps.",
    description:
      "Launch recurring-revenue cloud businesses with Netflix-grade video streaming, multi-tenant e-commerce builders, and turnkey subscription architectures.",
    image: "/images/products/whitelabel-saas.jpg",
    badge: "SUBSCRIPTION SAAS",
  },
  {
    slug: "iaas",
    num: "08",
    title: "IaaS Platforms",
    shortTitle: "IaaS Platforms",
    tagline: "Cloud monitoring, automated web hosting & server infrastructure.",
    description:
      "Foundational cloud observability safeguarding 300+ businesses across 28 countries alongside automated hosting, domain provisioning, and billing engines.",
    image: "/images/service_cloud_devops.png",
    badge: "CLOUD & HOSTING",
  },
  {
    slug: "cms",
    num: "09",
    title: "Content Management Products",
    shortTitle: "CMS & Booking",
    tagline: "Reservation software, custom billing, help desks & backups.",
    description:
      "Streamline daily operations with ready-made booking and reservation engines, automated billing tools, support desk workflows, and server backup solutions.",
    image: "/images/Service1.png",
    badge: "OPERATIONS & BOOKING",
  },
];

export const PRODUCTS_BY_CATEGORY: ProductItem[] = [
  // ── 01. MARKETPLACE SOLUTIONS ──
  {
    id: "iscripts-multicart",
    name: "iScripts MultiCart & Enterprise",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Multi-vendor shopping cart & B2B/dropship marketplace core.",
    description:
      "Feature-rich multi-vendor shopping cart uniting distributors, manufacturers, sellers, resellers, and fulfillment agencies under one unified admin portal with companion mobile apps.",
    deploymentModel: "100% Source Code • Web + Mobile Apps",
    highlights: [
      "Unique vendor storefronts & independent admin dashboards",
      "Dynamic commission tiers, split payouts & dropship workflows",
      "Built-in affiliate program, inventory sync & newsletters",
    ],
    techStack: ["PHP / MySQL", "React Native", "Stripe Connect", "REST APIs"],
  },
  {
    id: "iscripts-netmenus",
    name: "iScripts NetMenus Enterprise",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Turnkey multi-restaurant food ordering & delivery marketplace.",
    description:
      "Location-based multi-restaurant food ordering platform routing diners to the nearest restaurant branch with full menu, zone, commission, and delivery tracking controls.",
    deploymentModel: "Turnkey Web + iOS/Android Apps",
    highlights: [
      "Location-aware ordering routed to nearest branch",
      "Partner portal for menus, modifiers & prep times",
      "Live courier dispatch & delivery fee rules",
    ],
    techStack: ["Geolocation", "Web Portal", "iOS & Android", "Payment Gateways"],
  },
  {
    id: "iscripts-uberforx",
    name: "iScripts UberforX",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "On-demand service marketplace with customer & provider apps.",
    description:
      "Launch an on-demand services marketplace with 100% customizable source code, customer slot booking apps, dedicated vendor fulfillment apps, and automated billing.",
    deploymentModel: "Customizable Source + iOS/Android Apps",
    highlights: [
      "Customer booking app & dedicated vendor app",
      "Real-time slot scheduling & geo-matching",
      "Automated provider billing & commission engine",
    ],
    techStack: ["iOS & Android", "Node.js / PHP", "Real-Time Dispatch"],
  },
  {
    id: "iscripts-gostores",
    name: "iScripts GoStores",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Instant multi-tenant SaaS online store builder.",
    description:
      "Deliver full-fledged e-commerce websites to your merchants and let them publish to their own custom domain in under a minute.",
    deploymentModel: "Multi-Tenant SaaS Platform",
    highlights: [
      "One-minute storefront provisioning",
      "Custom domain mapping & SSL per merchant",
      "Recurring SaaS subscription & billing management",
    ],
    techStack: ["Multi-Tenant Cloud", "Custom Domains", "SaaS Billing"],
  },
  {
    id: "iscripts-printlogic",
    name: "iScripts PrintLogic",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Web-to-print custom product designer & prepress automation.",
    description:
      "Empowers customers to personalize apparel, caps, and merchandise online while automatically generating print-ready production files.",
    deploymentModel: "Turnkey Web Platform • Source License",
    highlights: [
      "Interactive product personalizer & template library",
      "Automatic print-ready production file export",
      "Integrated payment & carrier shipping rates",
    ],
    techStack: ["HTML5 Canvas", "Prepress PDF", "E-Commerce Core"],
  },
  {
    id: "iscripts-eswap",
    name: "iScripts eSwap",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Barter exchange & virtual currency marketplace.",
    description:
      "Complete peer-to-peer barter software where customers swap items directly or transact using platform virtual currency, paired with a companion mobile app.",
    deploymentModel: "Web + Companion Mobile App",
    highlights: [
      "Direct item-for-item barter & counter-offer engine",
      "Built-in virtual currency wallet & escrow",
      "Customizable iOS & Android companion app",
    ],
    techStack: ["Virtual Ledger", "Mobile Companion", "Escrow Engine"],
  },
  {
    id: "iscripts-dailydeals",
    name: "iScripts DailyDeals",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Turnkey group-buying & flash deal marketplace.",
    description:
      "Launch a full-fledged daily deals and group-buying site in minutes with automated digital vouchers, tipping thresholds, and merchant analytics.",
    deploymentModel: "Turnkey Source License",
    highlights: [
      "Time-boxed flash deals & group-buying thresholds",
      "Automated digital voucher & QR redemption",
      "Merchant self-service & referral rewards",
    ],
    techStack: ["PHP / MySQL", "Voucher Engine", "Payment Gateways"],
  },

  // ── 02. MOBILITY SOLUTIONS ──
  {
    id: "agentster",
    name: "AgentSter",
    brand: "ARMIA AI",
    category: "mobility",
    tagline: "Custom AI support agents trained on your documents & web content.",
    description:
      "Build and embed custom AI-powered agents trained directly on proprietary documents, knowledge bases, and website content to automate customer support.",
    deploymentModel: "SaaS & White-Label Widget",
    highlights: [
      "Automated ingestion of docs & website URLs",
      "Citation-backed RAG responses with guardrails",
      "Seamless web & mobile support embedding",
    ],
    techStack: ["RAG Pipelines", "LLM Orchestration", "Vector Search"],
  },
  {
    id: "iscripts-bubblechat",
    name: "iScripts BubbleChat",
    brand: "ISCRIPTS",
    category: "mobility",
    tagline: "White-label iOS & Android mobile chat & calling app.",
    description:
      "Streamlined Android and iOS chat solution with 1-on-1 & group messaging, file sharing, broadcasting, dark mode, voice/video calls, and payment integrations.",
    deploymentModel: "White-Label iOS & Android",
    highlights: [
      "1-on-1, group chats, emojis & broadcast channels",
      "Optional voice/video calls & location sharing",
      "Rapid branding & app store deployment",
    ],
    techStack: ["iOS & Android", "Real-Time Messaging", "WebRTC"],
  },
  {
    id: "mobapps",
    name: "MobApps",
    brand: "ARMIA CORE",
    category: "mobility",
    tagline: "No-code mobile app builder for iOS & Android.",
    description:
      "Allows businesses and non-technical teams to design template-driven mobile apps, add media and UGC options, and submit directly to the App Store and Google Play.",
    deploymentModel: "SaaS App Builder",
    highlights: [
      "Visual template-driven app creation without coding",
      "Ideal for rapid MVP & marketability testing",
      "App Store & Google Play publishing readiness",
    ],
    techStack: ["iOS & Android", "No-Code Studio", "Mobile Templates"],
  },
  {
    id: "kickapps",
    name: "KickApps",
    brand: "ARMIA CORE",
    category: "mobility",
    tagline: "Catalog of pre-fabricated business mobile applications.",
    description:
      "Curated catalog of pre-fabricated vertical mobile apps ready to be customized to match your brand initiatives and business workflows.",
    deploymentModel: "Custom Branded Mobile Catalog",
    highlights: [
      "Ready-made vertical app foundations",
      "Interactive feature previews & rapid branding",
      "Full Armia engineering upgrade path",
    ],
    techStack: ["React Native", "iOS & Android", "Custom UI"],
  },

  // ── 03. LOGISTICS SOLUTIONS ──
  {
    id: "locologic",
    name: "LocoLogic",
    brand: "ARMIA CORE",
    category: "logistics",
    tagline: "Enterprise last-mile delivery & 3PL fleet ERP software.",
    description:
      "Comprehensive logistics ERP for 3PL operators, retailers, liquid/bulk carriers, and freight services—featuring route optimization, live GPS telemetry, and white-labeled driver apps.",
    deploymentModel: "Enterprise SaaS / White-Label ERP",
    highlights: [
      "Supports own drivers, 3PL fleets & crowdsourced drivers",
      "Dynamic route optimization & real-time GPS telemetry",
      "Automated customer notifications & proof of delivery",
    ],
    techStack: ["GPS Telemetry", "Route Optimization", "Driver Apps", "Cloud ERP"],
  },
  {
    id: "iscripts-logistics-portal",
    name: "iScripts Logistics Customer Portal",
    brand: "ISCRIPTS",
    category: "logistics",
    tagline: "Self-service 3PL pickup, quote & package forwarding portal.",
    description:
      "Self-service portal for last-mile delivery companies allowing end customers to check delivery status, generate rate-table quotes, schedule pickups, and manage package forwarding.",
    deploymentModel: "White-Label Web Portal • API Ready",
    highlights: [
      "Instant pickup & delivery quotes from rate tables",
      "Package receiving, safe storage & forwarding",
      "Integrates with LocoLogic or Bringg workflows",
    ],
    techStack: ["Rate Engine", "3PL APIs", "Customer Self-Service"],
  },
  {
    id: "iscripts-logistic-partners",
    name: "iScripts Logistic Partners",
    brand: "ISCRIPTS",
    category: "logistics",
    tagline: "Delivery bidding platform connecting shippers & trucking carriers.",
    description:
      "Connects consumers and enterprises with verified trucking companies and drivers—featuring live consignment bidding, counter-offers, and real-time shipment tracking.",
    deploymentModel: "Web + Shipper & Driver Mobile Apps",
    highlights: [
      "Live driver bidding & counter-offer negotiation",
      "Trucking company registration & driver assignment",
      "Real-time GPS tracking from pickup to drop-off",
    ],
    techStack: ["Bidding Engine", "Driver Mobile App", "Live GPS"],
  },

  // ── 04. DEVELOPER SOLUTIONS ──
  {
    id: "editprime",
    name: "EditPrime Video Editor Framework",
    brand: "ARMIA CORE",
    category: "developer",
    tagline: "Native Android & iOS mobile video editing SDK.",
    description:
      "Simplifies building mobile video editing apps for Android and iOS with trim, merge, filters, transitions, audio mixing, overlays, text tools, and HD export.",
    deploymentModel: "Native iOS & Android SDK License",
    highlights: [
      "Timeline trim, split, merge & transitions",
      "Filters, audio mixing & text/sticker overlays",
      "Hardware-accelerated mobile export pipeline",
    ],
    techStack: ["iOS Swift / Metal", "Android Kotlin", "GPU Shaders"],
  },
  {
    id: "armia-chatsdk",
    name: "Armia ChatSDK",
    brand: "OPEN SOURCE",
    category: "developer",
    tagline: "React & React Native real-time messaging SDK on Firebase.",
    description:
      "Drop-in React and React Native chat library supporting 1-to-1 and group chat, audio/video messages, and photo/file exchange backed by Firebase.",
    deploymentModel: "Free Open SDK • React & React Native",
    highlights: [
      "1-on-1 & group messaging UI components",
      "Audio notes, video clips & file exchange",
      "Firebase real-time backend with concise docs",
    ],
    techStack: ["React", "React Native", "Firebase", "TypeScript"],
  },
  {
    id: "icarus-framework",
    name: "ICARUS Framework",
    brand: "OPEN SOURCE",
    category: "developer",
    tagline: "Open-source LAMP stack MVC & CRUD API framework.",
    description:
      "Thin, flexible LAMP MVC framework built for SaaS applications needing rapid CRUD APIs for web, mobile, and social companion apps.",
    deploymentModel: "Open Source LAMP Stack",
    highlights: [
      "Automated CRUD API generation for mobile/social apps",
      "Built-in URL router, DB layer, logger & debugger",
      "Multi-language & responsive UI helpers",
    ],
    techStack: ["Linux", "Apache", "MySQL", "PHP MVC"],
  },
  {
    id: "magpie-framework",
    name: "Magpie Framework",
    brand: "OPEN SOURCE",
    category: "developer",
    tagline: "Open-source MEAN stack full-stack JavaScript framework.",
    description:
      "End-to-end JavaScript framework on MongoDB, Express, Angular, and Node.js featuring a ready-made CMS with roles, privileges, and dynamic dashboard configuration.",
    deploymentModel: "Open Source MEAN Stack",
    highlights: [
      "Unified JavaScript across client & server",
      "Built-in CMS with granular roles & privileges",
      "Architected for cloud-native horizontal scaling",
    ],
    techStack: ["MongoDB", "Express", "Angular", "Node.js"],
  },
  {
    id: "adsor",
    name: "Adsor",
    brand: "ARMIA CORE",
    category: "developer",
    tagline: "Self-serve ad management platform for publishers.",
    description:
      "Enables websites, blogs, newsletters, apps, and media outlets to sell and manage direct ad spaces while maximizing revenue without full reliance on ad networks.",
    deploymentModel: "White-Label Publisher Ad Suite",
    highlights: [
      "Self-serve advertiser slot booking & creative portal",
      "Supports web, newsletter, blog & app placements",
      "Real-time impression, click & revenue tracking",
    ],
    techStack: ["Ad Server Engine", "Analytics", "Direct Billing"],
  },

  // ── 05. FINTECH SOLUTIONS ──
  {
    id: "iscripts-socialwallet",
    name: "iScripts SocialWallet",
    brand: "ISCRIPTS",
    category: "fintech",
    tagline: "Peer-to-peer lending & loan origination platform.",
    description:
      "Launch an online peer-to-peer money lending marketplace where borrowers apply for loans and investors participate—complete with origination fee controls and iOS/Android apps.",
    deploymentModel: "Web + iOS/Android Apps • Customizable Source",
    highlights: [
      "Borrower loan application & investor funding portal",
      "Configurable origination fees & lending workflows",
      "Companion mobile apps for iOS and Android",
    ],
    techStack: ["Fintech Ledger", "iOS & Android", "Payment Processing"],
  },

  // ── 06. SOCIAL MEDIA SOLUTIONS ──
  {
    id: "iscripts-social-defender",
    name: "iScripts Social Defender",
    brand: "ISCRIPTS",
    category: "social",
    tagline: "AI sentiment monitoring & multi-channel social routing.",
    description:
      "Social monitoring and publishing platform that detects user sentiment using AI and routes comments across social channels to customer service teams. White-label ready for agencies.",
    deploymentModel: "White-Label Agency SaaS",
    highlights: [
      "AI-powered user sentiment detection",
      "Automated routing to customer support teams",
      "Multi-client agency white-label management",
    ],
    techStack: ["NLP Sentiment AI", "Social APIs", "Multi-Tenant Web"],
  },
  {
    id: "iscripts-socialware",
    name: "iScripts Socialware",
    brand: "ISCRIPTS",
    category: "social",
    tagline: "Graphic-intensive social networking portal software.",
    description:
      "Feature-rich social networking platform designed to build engaged communities, member directories, feeds, and private interest networks with full data ownership.",
    deploymentModel: "100% Source License",
    highlights: [
      "Rich member profiles, feeds & contact networks",
      "Full data ownership without third-party lock-in",
      "Granular moderation & community controls",
    ],
    techStack: ["PHP / MySQL", "Community Graph", "Media Feeds"],
  },
  {
    id: "iscripts-moboffer",
    name: "iScripts MobOffer",
    brand: "ISCRIPTS",
    category: "social",
    tagline: "Social incentives & bulk-purchasing commerce platform.",
    description:
      "Combines social viral sharing incentives with group bulk purchasing so consumers unlock the lowest product prices together.",
    deploymentModel: "Turnkey Web Platform • Source License",
    highlights: [
      "Volume-tiered pricing unlocked by group demand",
      "Social sharing incentives & referral tracking",
      "Merchant campaign & settlement controls",
    ],
    techStack: ["Social Commerce", "Dynamic Pricing", "Payment Gateways"],
  },
  {
    id: "ravox-commerce",
    name: "Ravox Social Commerce",
    brand: "ARMIA CORE",
    category: "social",
    tagline: "Peer-to-peer distributed social storefront platform.",
    description:
      "Allows merchants and sellers to create standalone e-commerce stores or link existing catalogs into social channels on a pay-for-performance model.",
    deploymentModel: "SaaS & White-Label Commerce",
    highlights: [
      "Standalone & social-linked vendor storefronts",
      "Pay-for-performance sales attribution",
      "Centralized inventory & order synchronization",
    ],
    techStack: ["Distributed Commerce", "Social APIs", "Performance Billing"],
  },

  // ── 07. WHITELABEL SAAS PLATFORMS ──
  {
    id: "iscripts-visualcaster",
    name: "iScripts VisualCaster",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Netflix-style on-demand OTT video streaming platform.",
    description:
      "Create a branded on-demand video streaming platform in minutes—with favorites, location-tailored catalogs, offline downloads, and subscription or pay-per-view monetization.",
    deploymentModel: "White-Label OTT Platform • Source Included",
    highlights: [
      "Subscription (SVOD), free, or lead-gen streaming modes",
      "Offline viewing downloads & geo-tailored catalogs",
      "Creator promotion & user-generated video monetization",
    ],
    techStack: ["Adaptive Streaming", "CDN Delivery", "SVOD Billing"],
  },
  {
    id: "iscripts-gostores-saas",
    name: "iScripts GoStores SaaS",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Multi-tenant e-commerce store builder for SaaS operators.",
    description:
      "Turnkey cloud SaaS platform enabling entrepreneurs to sell instant online storefronts published to each customer's own domain.",
    deploymentModel: "Multi-Tenant SaaS • Source Included",
    highlights: [
      "Automated merchant onboarding & domain publishing",
      "Tiered subscription billing & template themes",
      "Isolated multi-tenant storefront architecture",
    ],
    techStack: ["Multi-Tenant Cloud", "Custom Domains", "SaaS Billing"],
  },

  // ── 08. IAAS PLATFORMS ──
  {
    id: "cloudmanager",
    name: "CloudManager",
    brand: "ARMIA CORE",
    category: "iaas",
    tagline: "Application, server & cloud monitoring across 28 countries.",
    description:
      "Advanced monitoring technology paired with Armia's expert engineers—delivering 24/7 application, server, and cloud observability safeguarding 300+ businesses in 28 countries.",
    deploymentModel: "Managed SaaS & 24/7 SRE Monitoring",
    highlights: [
      "Safeguarding 300+ businesses across 28 countries",
      "Full-stack application, server & cloud telemetry",
      "Backed by seasoned Armia infrastructure engineers",
    ],
    techStack: ["AWS / Azure / GCP", "Kubernetes", "24/7 SRE Telemetry"],
  },
  {
    id: "iscripts-autohoster",
    name: "iScripts AutoHoster",
    brand: "ISCRIPTS",
    category: "iaas",
    tagline: "All-in-one web hosting automation, domain & billing suite.",
    description:
      "Complete web hosting platform for resellers and providers—with domain registration, drag-and-drop site builder, multi-server support, recurring billing, affiliate program, and help desk.",
    deploymentModel: "Multi-Server License • Source Included",
    highlights: [
      "Automated domain registration & server provisioning",
      "Built-in site builder, help desk & affiliate program",
      "Unlimited hosting plans & value-added service upsells",
    ],
    techStack: ["WHM / cPanel APIs", "Domain Registrars", "Automated Billing"],
  },

  // ── 09. CONTENT MANAGEMENT PRODUCTS ──
  {
    id: "iscripts-reservelogic",
    name: "iScripts ReserveLogic",
    brand: "ISCRIPTS",
    category: "cms",
    tagline: "Online reservation, booking & custom billing software.",
    description:
      "Ready-made reservation and booking engine tailored for hospitality, rentals, and service businesses with custom billing rules and real-time availability calendars.",
    deploymentModel: "Turnkey Web Platform • Source License",
    highlights: [
      "Real-time availability calendar & instant bookings",
      "Custom billing methods & seasonal pricing rules",
      "Zero-commission direct guest checkout",
    ],
    techStack: ["Booking Engine", "Calendar Sync", "Custom Billing"],
  },
  {
    id: "armia-ops-suite",
    name: "Support Desk & Server Backup Suite",
    brand: "ARMIA CORE",
    category: "cms",
    tagline: "Integrated help desk ticketing & automated server backup tools.",
    description:
      "Streamline business operations with ready-made customer support desk ticketing, custom billing workflows, and automated server backup utilities.",
    deploymentModel: "Turnkey Operations Suite",
    highlights: [
      "Multi-channel support desk & SLA ticket routing",
      "Automated recurring & custom invoice billing",
      "Scheduled encrypted server backup workflows",
    ],
    techStack: ["Help Desk Core", "Billing Engine", "Backup Automation"],
  },
];
