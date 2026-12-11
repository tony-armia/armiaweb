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
    tagline: "Multi-vendor e-commerce, food ordering, print, barter, deals & carrier bidding.",
    description:
      "Instantly launch scalable multi-vendor marketplaces, location-aware food delivery networks, web-to-print shops, barter exchanges, group deals, and carrier bidding platforms.",
    image: "/images/products/marketplace.jpg",
    badge: "E-COMMERCE & MULTI-VENDOR",
  },
  {
    slug: "mobility",
    num: "02",
    title: "Mobility Solutions",
    shortTitle: "Mobility",
    tagline: "AI chat agents, indoor wayfinding, audit workflows, chat & no-code app studios.",
    description:
      "Engage customers with custom AI agents, campus wayfinding apps, enterprise audit platforms, white-label mobile chat, and no-code iOS and Android builders.",
    image: "/images/products/mobility-apps.jpg",
    badge: "MOBILE-FIRST PRODUCTS",
  },
  {
    slug: "logistics",
    num: "03",
    title: "Logistics Solutions",
    shortTitle: "Logistics",
    tagline: "Last-mile delivery ERP, 3PL portals, enterprise fulfillment & on-demand dispatch.",
    description:
      "Purpose-built software for first-mile, 3PL, food delivery, multi-channel fulfillment, and on-demand service marketplaces—featuring live GPS, driver apps, and rate quotes.",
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
    tagline: "Turnkey streaming, lending, reservations, billing, help desk, directories & commerce.",
    description:
      "Launch recurring-revenue cloud businesses with turnkey platforms spanning OTT video streaming, P2P lending, reservations, billing, help desks, site builders, and online storefronts.",
    image: "/images/products/whitelabel-saas.jpg",
    badge: "SUBSCRIPTION SAAS",
  },
  {
    slug: "iaas",
    num: "08",
    title: "IaaS Platforms",
    shortTitle: "IaaS Platforms",
    tagline: "Web hosting automation, instant store provisioning & 24/7 cloud monitoring.",
    description:
      "Foundational cloud observability safeguarding 300+ businesses across 28 countries alongside automated hosting, domain provisioning, and instant merchant store builders.",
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
  // ── 01. MARKETPLACE SOLUTIONS (6 — matches armia.com/productdetail.php?type=ecom) ──
  {
    id: "iscripts-logistic-partners",
    name: "Logistic Partners",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "On-demand delivery bidding marketplace connecting shippers & carriers.",
    description:
      "All-in-one delivery solution connecting consumers and enterprises with verified trucking companies—featuring consignment dashboards, driver bidding, counter-offers, and live GPS tracking.",
    deploymentModel: "Web + User & Driver Mobile Apps",
    highlights: [
      "Verified driver bidding & counter-offer negotiation",
      "Trucking company web portal for hiring & dispatch",
      "Real-time shipment location tracking from pickup to drop-off",
    ],
    techStack: ["Web Portal", "User & Driver Apps", "Live GPS Tracking"],
  },
  {
    id: "iscripts-multicart",
    name: "iScripts MultiCart",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Feature-rich multi-vendor shopping cart & storefront marketplace.",
    description:
      "Feature-rich multi-vendor shopping cart solution handling multiple sellers and generating numerous independent storefronts—powering online and mobile marketplaces.",
    deploymentModel: "100% Source Code • Web + Mobile Apps",
    highlights: [
      "Unique vendor storefronts & seller dashboards",
      "Unified multi-seller catalog, checkout & commission controls",
      "Powering online and mobile multi-vendor marketplaces",
    ],
    techStack: ["PHP / MySQL", "Mobile Marketplaces", "Payment Gateways"],
  },
  {
    id: "iscripts-eswap",
    name: "iScripts eSwap",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Barter exchange & virtual currency marketplace.",
    description:
      "Complete peer-to-peer barter exchange software where customers swap items directly or buy and sell using platform virtual currency, paired with a customizable companion mobile app.",
    deploymentModel: "Web + Companion Mobile App",
    highlights: [
      "Direct item-for-item barter exchange workflows",
      "Built-in virtual currency buy & sell system",
      "Customizable iOS & Android companion app",
    ],
    techStack: ["Virtual Ledger", "Mobile Companion", "Web Marketplace"],
  },
  {
    id: "iscripts-printlogic",
    name: "iScripts PrintLogic",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Online custom print designer & prepress file automation.",
    description:
      "All-in-one software empowering print shops and merchandise brands to let customers personalize t-shirts, caps, and products online with automatic print-ready file generation.",
    deploymentModel: "Turnkey Web Platform • Source License",
    highlights: [
      "Custom product designer with logos & templates",
      "Automatic generation of print-ready production files",
      "Flexible payment options & seamless shipping integration",
    ],
    techStack: ["Design Studio", "Print-Ready Export", "Shipping & Payments"],
  },
  {
    id: "iscripts-netmenus",
    name: "iScripts NetMenus",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Turnkey multi-restaurant food ordering & delivery marketplace.",
    description:
      "Location-based multi-restaurant food ordering platform routing customers to the nearest restaurant branch while giving administrators complete control over menus, zones, and deliveries.",
    deploymentModel: "Turnkey Web + Delivery Platform",
    highlights: [
      "Location-based ordering routed to nearest branch",
      "Full admin control over restaurant partners & payouts",
      "Built for local delivery networks at GrubHub/DoorDash scale",
    ],
    techStack: ["Geolocation", "Web Ordering", "Delivery Management"],
  },
  {
    id: "iscripts-dailydeals",
    name: "iScripts DailyDeals",
    brand: "ISCRIPTS",
    category: "marketplaces",
    tagline: "Turnkey group-buying & daily deals software.",
    description:
      "Turnkey group-buying software allowing you to launch a full-fledged daily deals website in minutes with automated deal management and voucher redemptions.",
    deploymentModel: "Turnkey Source License",
    highlights: [
      "Launch a complete daily deals site in minutes",
      "Group-buying thresholds & digital voucher workflows",
      "Customizable source code for niche deal verticals",
    ],
    techStack: ["PHP / MySQL", "Voucher Engine", "Payment Gateways"],
  },

  // ── 02. MOBILITY SOLUTIONS (6 — matches armia.com/productdetail.php?type=mob) ──
  {
    id: "agentster",
    name: "AgentSter",
    brand: "ARMIA AI",
    category: "mobility",
    tagline: "No-code custom AI support agents trained on your docs & site.",
    description:
      "Web platform enabling businesses to build custom AI-powered agents and chatbots trained directly on proprietary documents and website content to automate support and capture leads.",
    deploymentModel: "SaaS & No-Code AI Widget",
    highlights: [
      "Trained directly on internal documents & website URLs",
      "Automates customer support & lead capture cleanly",
      "Zero coding required for rapid deployment",
    ],
    techStack: ["RAG Pipelines", "LLM Agents", "Web Embed"],
  },
  {
    id: "iscripts-wayfinder-apps",
    name: "iScripts Wayfinder Apps",
    brand: "ISCRIPTS",
    category: "mobility",
    tagline: "Indoor smart-building mapping, beacons & geofenced tour apps.",
    description:
      "Flexible platform for creating customizable campus and building wayfinding apps using GPS, beacons, geofence triggers, optimal path routing, augmented reality, and e-commerce add-ons.",
    deploymentModel: "Mobile Apps + Backend Map Portal",
    highlights: [
      "Speed, accessibility & distance-aware optimal pathfinding",
      "GPS, indoor beacon positioning & geofence location triggers",
      "Supports custom augmented reality & e-commerce extensions",
    ],
    techStack: ["Indoor Beacons", "Geofencing", "AR / Mobile Maps"],
  },
  {
    id: "auditprime",
    name: "AuditPrime",
    brand: "ARMIA CORE",
    category: "mobility",
    tagline: "End-to-end audit lifecycle & issue tracking platform.",
    description:
      "Comprehensive audit management platform that streamlines every stage of the audit lifecycle—from planning and field execution to issue tracking and final resolution.",
    deploymentModel: "Enterprise Web & Field Mobile Platform",
    highlights: [
      "Structured audit planning, checklists & field execution",
      "Centralized issue logging & remediation tracking",
      "Full audit trail visibility through resolution",
    ],
    techStack: ["Audit Workflows", "Issue Tracking", "Cloud Reporting"],
  },
  {
    id: "iscripts-bubblechat",
    name: "iScripts BubbleChat",
    brand: "ISCRIPTS",
    category: "mobility",
    tagline: "White-label iOS & Android mobile chat & calling app.",
    description:
      "Streamlined Android and iOS chat solution with 1-on-1 and group chats, file sharing, broadcasting, dark mode, voice/video calls, location sharing, and payment integrations.",
    deploymentModel: "White-Label iOS & Android",
    highlights: [
      "1-on-1, group messaging, file sharing & broadcasts",
      "Optional voice/video calls, location sharing & dark mode",
      "Rapid customization & single-day deployment readiness",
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
      "App maker allowing users to design apps without coding using customizable templates or from scratch, add graphics and user-generated content, and submit to App Store and Google Play.",
    deploymentModel: "SaaS App Builder",
    highlights: [
      "Template-driven & custom mobile creation without code",
      "Supports photos, custom graphics & user-generated content",
      "Ideal for MVP prototyping & direct app store submission",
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
      "Curated catalog of pre-fabricated vertical mobile apps with interactive feature previews and demos—ready to customize for your brand initiatives.",
    deploymentModel: "Custom Branded Mobile Catalog",
    highlights: [
      "Ready-made vertical app foundations",
      "Interactive feature previews, demos & video walkthroughs",
      "Full Armia customization to match brand workflows",
    ],
    techStack: ["React Native", "iOS & Android", "Custom UI"],
  },

  // ── 03. LOGISTICS SOLUTIONS (5 — matches armia.com/productdetail.php?type=lp) ──
  {
    id: "locologic",
    name: "LocoLogic",
    brand: "ARMIA CORE",
    category: "logistics",
    tagline: "Enterprise last-mile delivery & 3PL fleet ERP software.",
    description:
      "Scalable logistics ERP for 3PL operators, retailers, liquid/bulk carriers, and freight services—supporting own drivers, 3PL fleets, and crowdsourced drivers with white-labeled GPS apps.",
    deploymentModel: "Enterprise SaaS / White-Label ERP",
    highlights: [
      "Supports own drivers, 3PL fleets & crowdsourced drivers",
      "Live GPS navigation, route optimization & dispatch",
      "Designed for parcel, liquid, bulk & freight carriers",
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
      "Self-service 3PL portal for companies using LocoLogic or Bringg—letting customers schedule pickups, generate rate-table quotes, check delivery status, and manage package forwarding.",
    deploymentModel: "White-Label Web Portal • API Ready",
    highlights: [
      "Instant pickup & delivery quotes from rate tables",
      "Package receiving, safe storage & portal forwarding",
      "Integrates seamlessly with LocoLogic or Bringg workflows",
    ],
    techStack: ["Rate Engine", "3PL APIs", "Customer Self-Service"],
  },
  {
    id: "iscripts-netmenus-enterprise",
    name: "iScripts NetMenus Enterprise",
    brand: "ISCRIPTS",
    category: "logistics",
    tagline: "Multi-restaurant food delivery & dispatch marketplace.",
    description:
      "Turnkey multi-restaurant food ordering and delivery network featuring location-based branch routing, restaurant partner controls, and end-to-end delivery management.",
    deploymentModel: "Turnkey Web + Delivery Platform",
    highlights: [
      "Location-based ordering routed to nearest branch",
      "Centralized control over restaurant zones & orders",
      "Scalable delivery logistics comparable to major aggregators",
    ],
    techStack: ["Geolocation", "Web Portal", "Delivery Dispatch"],
  },
  {
    id: "iscripts-multicart-enterprise",
    name: "iScripts MultiCart Enterprise",
    brand: "ISCRIPTS",
    category: "logistics",
    tagline: "B2B supplier, dropship & multi-channel fulfillment platform.",
    description:
      "Premium e-commerce fulfillment engine uniting distributors, manufacturers, vendors, resellers, and fulfillment agencies under one database—ideal for dropshipping and Doba/SaleHoo models.",
    deploymentModel: "100% Source Code • Multi-Channel ERP",
    highlights: [
      "Unites suppliers, resellers & fulfillment agencies in one DB",
      "Custom reseller storefronts with per-product commissions",
      "Built-in affiliate program, blogs, inventory & marketing tools",
    ],
    techStack: ["Multi-Channel ERP", "Inventory Sync", "Commission Engine"],
  },
  {
    id: "iscripts-uberforx",
    name: "iScripts UberforX",
    brand: "ISCRIPTS",
    category: "logistics",
    tagline: "On-demand service marketplace with customer & vendor apps.",
    description:
      "Customizable on-demand service marketplace with web and iOS booking apps, a dedicated vendor app for managing appointments, and automated service-provider billing.",
    deploymentModel: "100% Customizable Source + Mobile Apps",
    highlights: [
      "Customer web & iOS slot booking experience",
      "Dedicated mobile vendor app for managing dispatches",
      "Automated provider billing & commission workflows",
    ],
    techStack: ["iOS & Android", "Node.js / PHP", "Real-Time Dispatch"],
  },

  // ── 04. DEVELOPER SOLUTIONS (5 — matches armia.com/productdetail.php?type=ds) ──
  {
    id: "editprime",
    name: "Mobile Video Editor Framework",
    brand: "ARMIA CORE",
    category: "developer",
    tagline: "Native Android & iOS mobile video editing SDK.",
    description:
      "Mobile video editor SDK empowering iOS and Android apps with timeline trimming, merging, filters, transitions, audio mixing, text/sticker overlays, and HD export.",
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
    tagline: "React Native real-time messaging SDK backed by Firebase.",
    description:
      "Free React Native chat library supporting 1-to-1 and group chat, audio/video messages, and photo/file exchange backed by Firebase with clear integration documentation.",
    deploymentModel: "Free Open SDK • React Native & Firebase",
    highlights: [
      "1-on-1 & group messaging UI components",
      "Audio notes, video clips & file exchange",
      "Firebase real-time backend saving months of build time",
    ],
    techStack: ["React Native", "Firebase", "TypeScript"],
  },
  {
    id: "icarus-framework",
    name: "ICARUS Framework",
    brand: "OPEN SOURCE",
    category: "developer",
    tagline: "Open-source LAMP stack MVC & CRUD API framework.",
    description:
      "Flexible open-source MVC framework for the LAMP stack building rapid CRUD APIs for web, mobile, and social companion apps with built-in PageContext, logger, DB layer & router.",
    deploymentModel: "Open Source LAMP Stack",
    highlights: [
      "Automated CRUD API generation for mobile/social apps",
      "Built-in URL router, DB layer, logger & debugger",
      "Multi-language support with UI helpers embedded",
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
      "Full-stack JavaScript framework on MongoDB, Express, Angular, and Node.js featuring a ready-made CMS with roles, privileges, and dynamic dashboard configuration.",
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
      "Enables websites, blogs, newsletters, apps, and media outlets to sell and manage direct ad spaces while maximizing revenue without relying solely on ad networks.",
    deploymentModel: "White-Label Publisher Ad Suite",
    highlights: [
      "Self-serve advertiser slot booking & creative portal",
      "Supports web, newsletter, blog & app placements",
      "Direct advertising revenue management",
    ],
    techStack: ["Ad Server Engine", "Analytics", "Direct Billing"],
  },

  // ── 05. FINTECH SOLUTIONS (1 — matches armia.com/productdetail.php?type=fintech) ──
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

  // ── 06. SOCIAL MEDIA SOLUTIONS (4 — matches armia.com/productdetail.php?type=socialmedia) ──
  {
    id: "iscripts-socialware",
    name: "iScripts Socialware",
    brand: "ISCRIPTS",
    category: "social",
    tagline: "Graphic-intensive social networking portal software.",
    description:
      "Feature-rich, graphic-intensive social networking platform designed to build engaged communities, member directories, feeds, and widespread contact networks.",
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
      "Combines social viral sharing incentives with group bulk purchasing so consumers unlock the lowest product prices together on one unique platform.",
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
    name: "Ravox Facebook Commerce",
    brand: "ARMIA CORE",
    category: "social",
    tagline: "Peer-to-peer distributed social storefront platform.",
    description:
      "Peer-to-peer distributed social commerce platform allowing sellers and merchants to create standalone e-commerce stores or link existing stores directly to Facebook on a pay-for-performance model.",
    deploymentModel: "SaaS & White-Label Commerce",
    highlights: [
      "Standalone & Facebook-linked vendor storefronts",
      "Pay-for-performance sales attribution",
      "Centralized inventory & order synchronization",
    ],
    techStack: ["Distributed Commerce", "Social APIs", "Performance Billing"],
  },
  {
    id: "iscripts-social-defender",
    name: "iScripts Social Defender",
    brand: "ISCRIPTS",
    category: "social",
    tagline: "AI sentiment monitoring & multi-channel social routing.",
    description:
      "Social monitoring and publishing platform that detects user sentiment using AI and routes comments across social channels to customer service teams. Available white-label for agencies.",
    deploymentModel: "White-Label Agency SaaS",
    highlights: [
      "AI-powered user sentiment detection",
      "Automated routing to customer support teams",
      "Multi-client agency white-label management",
    ],
    techStack: ["NLP Sentiment AI", "Social APIs", "Multi-Tenant Web"],
  },

  // ── 07. WHITELABEL SAAS PLATFORMS (10 — matches armia.com/productdetail.php?type=saas_platforms) ──
  {
    id: "iscripts-visualcaster",
    name: "iScripts VisualCaster",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Netflix-style on-demand OTT video streaming platform.",
    description:
      "Create a branded on-demand video streaming platform in minutes—with favorites, location-tailored catalogs, offline downloads, and free, ad, or subscription monetization.",
    deploymentModel: "White-Label OTT Platform • Source Included",
    highlights: [
      "Subscription (SVOD), free, or lead-gen streaming modes",
      "Offline viewing downloads & geo-tailored catalogs",
      "Creator promotion & user-generated video monetization",
    ],
    techStack: ["Adaptive Streaming", "CDN Delivery", "SVOD Billing"],
  },
  {
    id: "iscripts-socialwallet-saas",
    name: "iScripts SocialWallet",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Online peer-to-peer money lending marketplace software.",
    description:
      "Build a LendingClub-style peer-to-peer lending marketplace where borrowers apply for loans, investors fund them, and operators configure origination fees across web and iOS/Android.",
    deploymentModel: "SaaS + iOS/Android Apps • Customizable Source",
    highlights: [
      "Borrower loan applications & investor participation portal",
      "Configurable origination fees & lending controls",
      "Includes web portal alongside iOS & Android apps",
    ],
    techStack: ["Fintech Ledger", "iOS & Android", "Payment Processing"],
  },
  {
    id: "iscripts-groupdeals",
    name: "iScripts Groupdeals",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Affinity-based group deals platform for organizations & communities.",
    description:
      "Platform for launching curated deals apps for affinity groups—including companies, schools, organizations, and local regions—with location-based deal alerts and redemptions.",
    deploymentModel: "White-Label SaaS Platform",
    highlights: [
      "Tailored for schools, companies & regional affinity groups",
      "Location-based deal alerts boosting redemption rates",
      "Configurable group & merchant campaign management",
    ],
    techStack: ["Geolocation Alerts", "Deals Engine", "Multi-Group Web"],
  },
  {
    id: "iscripts-reservelogic-saas",
    name: "iScripts ReserveLogic",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Hospitality & hotel online reservation engine with 3 operating modes.",
    description:
      "Versatile reservation software for independent properties, chains, hotels, B&Bs, and travel agents—with search filters, Google Maps, Expedia affiliate listings, and dynamic pricing.",
    deploymentModel: "Turnkey Web Platform • Source License",
    highlights: [
      "Three operating modes for independent or chain properties",
      "Google Maps integration, user ratings & Expedia affiliate support",
      "Room inventory, dynamic pricing & multi-gateway checkout",
    ],
    techStack: ["PHP / MySQL", "Booking Engine", "Google Maps & Expedia"],
  },
  {
    id: "iscripts-easycreate",
    name: "iScripts EasyCreate",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Hosted online website building SaaS platform.",
    description:
      "Self-hosted online website building tool enabling hosting providers, agencies, and entrepreneurs to deliver customizable website creation services directly to clients.",
    deploymentModel: "Self-Hosted SaaS • Customizable Source",
    highlights: [
      "Provide branded online site-building services to clients",
      "Hosted directly on your own server infrastructure",
      "100% customizable templates & provisioning flows",
    ],
    techStack: ["Site Builder", "Multi-Tenant Web", "Server Hosted"],
  },
  {
    id: "iscripts-easybiller",
    name: "iScripts EasyBiller",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Automated billing & invoicing software with integrated helpdesk.",
    description:
      "Automated business billing software pairing recurring invoice management with an integrated customer helpdesk for a unified operations platform.",
    deploymentModel: "Turnkey SaaS Operations Platform",
    highlights: [
      "Automated recurring billing & invoice generation",
      "Integrated customer helpdesk for streamlined support",
      "Unified account & subscription lifecycle management",
    ],
    techStack: ["Billing Automation", "Helpdesk Core", "Payment Gateways"],
  },
  {
    id: "iscripts-supportdesk",
    name: "iScripts SupportDesk",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Web-based SupportPRO helpdesk, live chat & remote support suite.",
    description:
      "SupportPRO web-based helpdesk combining ticket workflows with an integrated knowledgebase, real-time live chat, and remote desktop sharing for responsive client support.",
    deploymentModel: "Web SaaS Helpdesk Platform",
    highlights: [
      "Integrated self-service knowledgebase & ticket tracking",
      "Built-in real-time live chat with customers",
      "Remote desktop sharing for hands-on troubleshooting",
    ],
    techStack: ["Helpdesk Engine", "Live Chat", "Remote Desktop"],
  },
  {
    id: "iscripts-easyindex",
    name: "iScripts EasyIndex",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Turnkey professional business directory platform.",
    description:
      "Purpose-built directory software for launching standalone business directories or adding structured, searchable partner listings directly inside an existing website.",
    deploymentModel: "Standalone or Embedded Web Script",
    highlights: [
      "Standalone directory portal or existing-site integration",
      "Structured business categories, listings & search",
      "Monetizable featured placements & directory tiers",
    ],
    techStack: ["PHP / MySQL", "Directory Search", "CMS Integration"],
  },
  {
    id: "iscripts-cybermatch",
    name: "iScripts CyberMatch",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Turnkey online dating website & branded mobile app platform.",
    description:
      "Full-fledged online dating platform allowing entrepreneurs to launch a branded matchmaking site in minutes, complete with a companion mobile app for iOS and Android.",
    deploymentModel: "Web + Companion Mobile App • Source Included",
    highlights: [
      "Launch a full-featured matchmaking website in minutes",
      "Includes branded companion mobile app",
      "Subscriptions, matching filters & messaging workflows",
    ],
    techStack: ["Matching Engine", "Mobile Companion", "Subscription Billing"],
  },
  {
    id: "iscripts-vistacart",
    name: "iScripts VistaCart",
    brand: "ISCRIPTS",
    category: "saas",
    tagline: "Online shopping cart for physical & digital retail storefronts.",
    description:
      "Unique online shopping cart solution enabling retail stores to establish clean storefronts quickly and sell both physical inventory and downloadable digital products.",
    deploymentModel: "Turnkey Storefront Script",
    highlights: [
      "Supports both physical shipping & digital downloads",
      "Rapid storefront setup for retail merchants",
      "Integrated payment gateways & inventory controls",
    ],
    techStack: ["E-Commerce Core", "Digital Delivery", "Payment Gateways"],
  },

  // ── 08. IAAS PLATFORMS (3 — matches armia.com/productdetail.php?type=iaas_platforms) ──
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
  {
    id: "iscripts-gostores",
    name: "iScripts GoStores",
    brand: "ISCRIPTS",
    category: "iaas",
    tagline: "Instant multi-tenant SaaS online store builder.",
    description:
      "Online store builder software letting you instantly deliver full-fledged e-commerce websites to customers and publish each store to their own custom domain in a minute.",
    deploymentModel: "Multi-Tenant SaaS • Source Included",
    highlights: [
      "One-minute merchant storefront provisioning",
      "Instant custom domain publishing & SSL per customer",
      "Full e-commerce catalog, checkout & SaaS subscription controls",
    ],
    techStack: ["Multi-Tenant Cloud", "Custom Domains", "SaaS Billing"],
  },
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

  // ── 09. CONTENT MANAGEMENT PRODUCTS (matches armia.com/products.php summary) ──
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
