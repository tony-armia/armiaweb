export type ServiceSlug =
  | "dedicated-development"
  | "mobile-app-development"
  | "web-application-development"
  | "development-services"
  | "startup-consulting"
  | "web-hosting-support"
  | "ecommerce-design"
  | "iot-platform";

export interface ServiceSubOffering {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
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
  highlightsTitle?: string;
  highlights: string[];
  offerings: ServiceSubOffering[];
  stackTitle?: string;
  techStack: string[];
  engagementNote: string;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    slug: "dedicated-development",
    num: "01",
    title: "Dedicated Development Services",
    shortTitle: "Dedicated Dev",
    badge: "168 HRS/MO PER DEVELOPER • 40–50% SAVINGS",
    tagline:
      "Rockstar developers, UX/UI experts, personal project managers, and QA analysts dedicated exclusively to your project.",
    summary:
      "Full-time dedicated web and mobile developers working 168 hours/month ($3,700–$4,200/month typical)—delivering 40–50% savings over fixed-price and T&M models.",
    description:
      "Dedicated development services are one of our most popular offerings for mobile and web development, differing from traditional fixed-price or time-and-material engagements. We assign an exclusive team backed on an as-needed basis by UX/UI developers, QA analysts, System Architects, and DevOps engineers—guided by an unbilled in-house project manager.",
    image: "/images/services/dedicated-development.png",
    flushBottom: true,
    highlightsTitle: "KEY DEDICATED TEAM BENEFITS",
    highlights: [
      "168 dedicated hours/month per full-time developer",
      "$3,700–$4,200/month typical rate based on technology",
      "40–50% cost savings vs. fixed-cost and T&M projects",
      "Minimum 3-month commitment; add or remove developers anytime",
      "Time spent by your personal Project Manager is not billed",
      "Vacation/holiday hours credited and usable for any service",
    ],
    offerings: [
      {
        title: "Developers",
        description:
          "We assign a small team of 1 to many developers working exclusively on your project—delivering higher quality than split-focus teams. Supported as needed by UX/UI developers, QA analysts, System Architects, and DevOps engineers, with each full-time developer working 168 hours a month.",
      },
      {
        title: "Project Manager",
        description:
          "Your dedicated development team works alongside in-house project managers who act as customer champions inside the company. Weekly reports and client meetings are handled by your personal project manager, and their time is not billed to your project.",
      },
      {
        title: "Reporting and Meetings",
        description:
          "We encourage weekly meetings with project managers and the development team to view live progress and provide feedback. Project managers also provide detailed weekly reports covering completed work and what is planned for the following week.",
      },
      {
        title: "Pricing",
        description:
          "Delivers 40–50% savings over traditional fixed-cost and T&M contracts, with a typical rate between $3,700–$4,200 per month per full-time web/mobile developer. A 3-month minimum commitment applies, with full freedom to add/remove developers anytime and vacation/holiday credits.",
      },
    ],
    stackTitle: "TEAM ROLES & COMMITMENT",
    techStack: [
      "168 hrs/month",
      "Web & Mobile Developers",
      "UX/UI & QA Analysts",
      "System Architects",
      "DevOps Engineers",
      "Unbilled PM",
    ],
    engagementNote: "$3,700–$4,200/month • 3-month minimum commitment",
  },
  {
    slug: "mobile-app-development",
    num: "02",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    badge: "IOS • ANDROID • WINDOWS • HYBRID • PWA",
    tagline:
      "User-friendly mobile & tablet apps facilitating fast data processing alongside new or existing web applications.",
    summary:
      "Custom native iPhone/iPad, Android, Windows Mobile, and hybrid apps (PhoneGap, Ionic, React Native), plus HTML5 mobile websites and PWAs.",
    description:
      "Armia Systems offers mobile and tablet application solutions that keep enterprises connected with customers beyond the desktop. Leveraging deep industry and technical expertise, we engineer user-friendly consumer and business mobile apps designed to communicate seamlessly with existing or new web applications. (We usually do not undertake mobile games.)",
    image: "/images/services/mobile-app-development.png",
    flushBottom: true,
    highlightsTitle: "PLATFORMS & APPLICATION CATEGORIES",
    highlights: [
      "Consumer & business mobile/tablet apps (usually excluding mobile games)",
      "iOS (iPhone & iPad): Objective-C, C#, and Swift with parallel APIs",
      "Native Google Android SDK: GPS trackers, wearables, media, food delivery & enterprise",
      "Windows Mobile platform customized scalable applications",
      "Hybrid (PhoneGap, Ionic, React Native) with ~40% effort savings",
      "HTML5 mobile-optimized companion websites & Progressive Web Apps (PWA)",
    ],
    offerings: [
      {
        title: "iOS Mobile Application Development",
        description:
          "iOS apps supporting both Apple iPhones and iPads, written natively in Objective-C, C#, or Swift based on your architecture. Web applications and APIs are developed in parallel when required—spanning on-demand, e-commerce, routing, scheduler, audio/video, educational, and social apps.",
      },
      {
        title: "Android Mobile Application Development",
        description:
          "Proactive native Google Android application development utilizing the full Android SDK toolset to build dynamic applications—including GPS trackers, wearable device apps, organizers, media players, picture editors, schedulers, enterprise apps, food delivery, on-demand, e-commerce, and social apps.",
      },
      {
        title: "Windows Mobile Application Development",
        description:
          "Built on the compact Windows mobile operating system for enterprise scalability and customization flexibility—backed by Armia Systems engineers experienced in Windows-based mobile application development.",
      },
      {
        title: "Hybrid Mobile App Development",
        description:
          "Build once using PhoneGap, Ionic, or React Native and deploy to both Apple and Android platforms—typically yielding ~40% savings in development effort compared to separate native apps while React delivers near-native UX quality.",
      },
      {
        title: "Mobile Optimized Websites",
        description:
          "Companion HTML5 browser-based smartphone websites and Progressive Web Apps (PWA) designed alongside your web application or website as a lightweight alternative when native app stores aren't justified.",
      },
    ],
    stackTitle: "MOBILE PLATFORMS & FRAMEWORKS",
    techStack: [
      "Objective-C",
      "Swift",
      "C#",
      "Google Android SDK",
      "Windows Mobile",
      "PhoneGap",
      "Ionic",
      "React Native",
      "HTML5 / PWA",
    ],
    engagementNote: "Native, hybrid (~40% savings), or HTML5/PWA consultation",
  },
  {
    slug: "web-application-development",
    num: "03",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    badge: "SCALABLE WEB • ISCRIPTS • GLOBAL 24/365",
    tagline:
      "Custom Chicago & global web applications built from scratch or adapted from iScripts.com & AppReseller.com.",
    summary:
      "Affordable custom web applications featuring scalable architectures, mobile & social APIs, third-party integrations, e-commerce workflows, and admin control panels.",
    description:
      "Whether launching a new web application or extending functionality on an existing site, our Chicago engineering team delivers scalable web platforms with mobile and social app APIs, e-commerce capabilities, third-party API integrations, optional mobile apps, and admin reporting panels—so your business operates 24 hours a day, 365 days a year. We build from scratch or customize our business products at www.iScripts.com and www.AppReseller.com.",
    image: "/images/services/web-application-development.png",
    highlightsTitle: "SAMPLE WEB APPLICATIONS WE BUILD",
    highlights: [
      "Content Management Systems",
      "Software as a Service Platforms (SaaS)",
      "Membership Services",
      "Professional Corporate Websites",
      "Booking Engines",
      "E-commerce Websites",
      "Social Networking Applications",
      "Food Ordering Applications",
      "IoT Solutions",
      "AI and NLP Solutions",
      "Blockchain Security Applications",
      "Custom CRM Applications with Integrated Voice Capability",
      "Web-Based Database Management Tools",
      "Inventory Management Applications",
      "Online Registrations for Subscription-Based Services",
      "Intranets/Extranets",
    ],
    offerings: [
      {
        title: "Custom Web Applications & Architecture",
        description:
          "From straightforward form handling and CMS routines for small businesses to full enterprise applications—our custom web builds unify scalable platforms, interactive UI, database engineering, and 24/365 global market readiness.",
      },
      {
        title: "iScripts.com & AppReseller.com Customization",
        description:
          "Customize our proven online business products—multi-vendor shopping carts, drop ship carts, distributed e-commerce platforms, barter software, peer-to-peer marketplaces, web-to-print platforms, SaaS, and billing apps—or commission a clean custom build.",
      },
      {
        title: "APIs, E-Commerce & Third-Party Integrations",
        description:
          "Purpose-built APIs for companion mobile and social applications alongside integrated e-commerce checkouts and third-party API workflows connecting your critical business systems.",
      },
      {
        title: "Admin Control Panels & Advanced Systems",
        description:
          "Unified admin control panels for managing configurations and reporting, spanning specialized domains including CRM with integrated voice, AI & NLP, IoT, and blockchain security applications.",
      },
    ],
    stackTitle: "CAPABILITIES & PRODUCT SUITES",
    techStack: [
      "iScripts.com",
      "AppReseller.com",
      "SaaS Platforms",
      "Mobile & Social APIs",
      "AI & NLP",
      "IoT & Blockchain",
    ],
    engagementNote: "Custom from-scratch build or iScripts/AppReseller customization",
  },
  {
    slug: "development-services",
    num: "04",
    title: "Development Services",
    shortTitle: "Dev Services",
    badge: "CUSTOM SOFTWARE • OPEN SOURCE • PRODUCT BUILD",
    tagline:
      "End-to-end engineering across custom apps, e-commerce, software products, open-source customization, and mobile.",
    summary:
      "Complete development capabilities covering custom software solutions, high-converting e-commerce, new software products, open-source modifications, and mobile apps.",
    description:
      "From unique enterprise software requirements and new software product concepts to adapting proven open-source foundations instead of reinventing the wheel, Armia works alongside you from requirement discovery through implementation, launch, and ongoing maintenance.",
    image: "/images/services/development-services.png",
    highlightsTitle: "SIX CORE DEVELOPMENT SERVICES",
    highlights: [
      "Custom Application Development",
      "E-Commerce Development",
      "Software Product Development",
      "Website Design and E-Commerce",
      "Open Source Modification",
      "Mobile Application Development",
    ],
    offerings: [
      {
        title: "Custom Application Development",
        description:
          "Do you have a unique need to develop software solutions? We will work with you to enhance your requirements and to develop and maintain your custom software solution.",
      },
      {
        title: "E-Commerce Development",
        description:
          "We can create high converting ecommerce sites that sell physical products, downloadable items, subscriptions, multiple vendor, multiple seller, distributed ecommerce platforms, drop ship ecommerce etc.",
        href: "/products/marketplaces",
        ctaLabel: "Explore E-Commerce Solutions",
      },
      {
        title: "Software Product Development",
        description:
          "Have a software product idea? We will work with you to turn it into a viable product from idea to implementation and beyond.",
      },
      {
        title: "Website Design and E-Commerce",
        description:
          "We understand you want to create a website that sells. We will work with you to create websites that can be found by your ideal customers and help you turn them into customers.",
        href: "/services/ecommerce-design",
        ctaLabel: "View Ecommerce Web Design",
      },
      {
        title: "Open Source Modification",
        description:
          "In many cases it's better to modify an open source solution than it is to create a software solution from scratch. We can work with you to identify and customize open source solutions to meet your project goals.",
      },
      {
        title: "Mobile Application Development",
        description:
          "You might have the next killer app or you are trying to create a mobile app to go with your existing web app. Either way we can help turn that into a reality, fast and efficiently.",
        href: "/services/mobile-app-development",
        ctaLabel: "View Mobile Development",
      },
    ],
    stackTitle: "PRACTICE PILLARS",
    techStack: [
      "Custom Applications",
      "E-Commerce",
      "Software Products",
      "Website Design",
      "Open Source Mods",
      "Mobile Apps",
    ],
    engagementNote: "Fixed-price quote or dedicated development team",
  },
  {
    slug: "startup-consulting",
    num: "05",
    title: "Startup Consulting",
    shortTitle: "Startup Consulting",
    badge: "WE LISTEN • WE ADVISE • WE CREATE • WE DELIVER",
    tagline:
      "Giving back startup ecosystem experience to help founders plan, build, and grow successful products.",
    summary:
      "Dedicated support at every stage of startup maturity—built around four clear disciplines: We Listen, We Advise, We Create, and We Deliver.",
    description:
      "We believe in giving back what we have learned from the startup ecosystem. No matter the maturity of your startup, we have a dedicated solution—pairing your market and customer knowledge with our passionate product engineering team to support every aspect of building a successful business.",
    image: "/images/services/startup-consulting.png",
    highlightsTitle: "THE FOUR-PART CONSULTING PROCESS",
    highlights: [
      "We Listen — enhancing founder knowledge via client development & interviews",
      "We Advise — keeping costs down while shaping superior customer experiences",
      "We Create — combining the right cocktail of people & skills into real tools",
      "We Deliver — evidence-based iteration yielding consistent world-class quality",
    ],
    offerings: [
      {
        title: "We Listen",
        description:
          "You know best when it comes to your product, your market, and potential customers. That's why we listen to you without imposing our ideas first—taking your knowledge and adding our expertise through client development and customer interviews.",
      },
      {
        title: "We Advise",
        description:
          "By combining our experience with yours, we not only keep costs down but create superior customer experiences. From here, we can craft a clear plan or fully-fledged product.",
      },
      {
        title: "We Create",
        description:
          "At the heart of everything, we're creators passionate about building tools and products that improve people's lives. Whatever the challenge, we mix the perfect cocktail of people and skills to make it a reality.",
      },
      {
        title: "We Deliver",
        description:
          "Your customers want and deserve the best. We work on an evidence-based process—learning from what works and what doesn't—to deliver world-class solutions of consistent quality across processes and outputs.",
      },
    ],
    stackTitle: "CONSULTING FOCUS",
    techStack: [
      "Client Development",
      "Customer Interviews",
      "Cost Control",
      "Product Engineering",
      "Evidence-Based Delivery",
    ],
    engagementNote: "Startup MVP consulting, scoping & dedicated build pods",
  },
  {
    slug: "web-hosting-support",
    num: "06",
    title: "Web Hosting Support",
    shortTitle: "Hosting Support",
    badge: "POWERED BY SUPPORTPRO.COM • 24/7 OPS",
    tagline:
      "Transparent white-label technical support & server operations for small and large hosting companies.",
    summary:
      "World-class web hosting technical support under SupportPRO.com—handling your hosting clients transparently as your own team at competitive rates.",
    description:
      "Under www.SupportPRO.com, Armia Systems delivers transparent technical support designed primarily for small and large web hosting companies. Rather than draining internal time on customer tickets and server issues, SupportPRO cares for your clients so your customers never believe another company is involved—improving retention and letting your team focus on revenue growth.",
    image: "/images/services/web-hosting-support.png",
    highlightsTitle: "MAIN SERVICES OFFERED BY SUPPORTPRO",
    highlights: [
      "Dedicated Staff",
      "Live Chat Support",
      "Server Administration",
      "Ticket Support",
      "Server Monitoring/Reboot",
      "Programming Service",
      "Data Center Support",
      "Server Security Administration",
      "Server Migration/Backup Restoration",
      "Hourly Administration Jobs",
    ],
    offerings: [
      {
        title: "Complete White-Label Transparency",
        description:
          "Once you sign up for a technical support plan, trained and experienced engineers serve your customers seamlessly so end clients have no reason to believe another company handles support.",
      },
      {
        title: "Customer Retention Focus",
        description:
          "Acquiring new hosting clients is far harder than retaining existing ones. High-quality technical support keeps existing accounts satisfied and stops churn before it impacts revenue.",
      },
      {
        title: "Dedicated Staff, Live Chat & Tickets",
        description:
          "Free your staff to focus on business development while dedicated engineers resolve live chat inquiries and support ticket queues promptly under competitive pricing plans.",
      },
      {
        title: "Server Admin, Security & Data Centers",
        description:
          "Full infrastructure operations spanning Server Administration, Server Monitoring/Reboot, Security Administration, Migrations/Backup Restoration, Programming Service, Data Center Support, and Hourly Administration Jobs.",
      },
    ],
    stackTitle: "SUPPORTPRO DIVISION",
    techStack: [
      "www.SupportPRO.com",
      "Dedicated Staff",
      "Live Chat & Tickets",
      "Server Security",
      "Data Center Support",
      "Hourly Admin",
    ],
    engagementNote: "Transparent monthly support plans or hourly administration",
  },
  {
    slug: "ecommerce-design",
    num: "07",
    title: "Website Design and E-commerce",
    shortTitle: "Ecommerce Design",
    badge: "SHOPPING CART SOFTWARE • CUSTOM STOREFRONTS",
    tagline:
      "Affordable e-commerce websites & marketplaces with unlimited products, secure checkout & custom cart design.",
    summary:
      "Custom storefronts and marketplaces built from scratch or adapted using iScripts Multicart, iScripts VistaCart, Magento, WooCommerce, Shopify, and OpenCart.",
    description:
      "Whether launching a new online store or building a full marketplace, we deliver professional e-commerce design with unlimited products, categories, secure checkout, and support for selling products, subscriptions, or services. We customize leading open-source and commercial platforms alongside our own shopping cart products on www.iScripts.com.",
    image: "/images/services/ecommerce-design.png",
    highlightsTitle: "CUSTOM SHOPPING CART SOLUTIONS & PROGRAMS",
    highlights: [
      "Facebook Store Applications",
      "Mobile Commerce Applications",
      "Multi-Channel E-commerce Websites",
      "Multi-Vendor Marketplaces",
      "On-Demand Service Marketplaces",
      "Local Commerce Applications",
      "POS Integrations with E-commerce",
      "Inventory Management Across Different Online and Offline Storefronts",
      "Online Store Builder Applications",
      "Distributed E-commerce Platforms with Different Storefronts, Channels, and Suppliers",
    ],
    offerings: [
      {
        title: "Shopping Cart Software",
        description:
          "We select and customize the right engine for every project—including iScripts Multicart, Magento Enterprise, Magento Community Edition, WooCommerce, Shopify Websites and Apps, iScripts VistaCart, and OpenCart.",
      },
      {
        title: "Custom Shopping Cart Solutions",
        description:
          "In addition to bespoke web design and custom themes, we build custom commerce applications from scratch or tailor off-the-shelf open-source carts with exact business-specific workflows.",
      },
      {
        title: "iScripts Commerce Products",
        description:
          "Adapt turnkey products from www.iScripts.com—spanning multi-vendor shopping carts, drop ship carts, distributed e-commerce platforms, barter website software, and recurring billing applications.",
        href: "/products/marketplaces",
        ctaLabel: "Explore iScripts Storefronts",
      },
      {
        title: "Multi-Channel, POS & Inventory Sync",
        description:
          "Connect brick-and-mortar POS systems with unified inventory tracking across online and offline storefronts, regional/local commerce apps, mobile commerce, and multi-supplier networks.",
      },
    ],
    stackTitle: "SHOPPING CART PLATFORMS",
    techStack: [
      "iScripts Multicart",
      "Magento Enterprise",
      "Magento Community Edition",
      "WooCommerce",
      "Shopify Websites and Apps",
      "iScripts VistaCart",
      "OpenCart",
    ],
    engagementNote: "Custom web design, themes & open-source cart modifications",
  },
  {
    slug: "iot-platform",
    num: "08",
    title: "IoT Platform",
    shortTitle: "IoT Platform",
    badge: "SMART HOMES • SMART OFFICE • AI & VISION",
    tagline:
      "Inter-connected device ecosystems bridging Smart Homes, Smart Office, Artificial Intelligence & Vision.",
    summary:
      "IoT implementation expertise and partner co-development for Smart Homes, Smart Office, and commercial industry applications.",
    description:
      "The Internet of Things is moving the current wave of hardware and software innovation. We deliver technology for Smart Homes, Smart Office, and diverse industry applications—partnering with fast-moving companies channeling their growth into connected devices that communicate and feed vital inputs into computer-aided systems and Artificial Intelligence & Vision workflows.",
    image: "/images/services/iot-platform.png",
    highlightsTitle: "IOT EXPERTISE & INDUSTRY VISION",
    highlights: [
      "Smart Homes connected device platforms",
      "Smart Office automation & industry applications",
      "Co-development partnerships with fast-moving IoT companies",
      "Inter-connected devices feeding inputs to computer-aided systems & AI/Vision",
    ],
    offerings: [
      {
        title: "Smart Homes & Smart Office",
        description:
          "We build IoT technology designed for Smart Homes, Smart Office environments, and commercial applications across industries investing in connected devices.",
      },
      {
        title: "Fast-Moving IoT Partnerships",
        description:
          "We partner directly with fast-moving companies channeling their growth in IoT, bringing deep implementation expertise in shipping connected products and services.",
      },
      {
        title: "Inter-Connected Device Systems",
        description:
          "Inter-connected devices capable of communicating with each other and supplying vital real-time inputs to computer-aided systems solve critical real-world operational challenges.",
      },
      {
        title: "Artificial Intelligence & Vision",
        description:
          "As advances in Artificial Intelligence and Vision resolve key technical hurdles, we help a new wave of developers and innovators turn interconnected hardware and machines into the next big product.",
      },
    ],
    stackTitle: "IOT FOCUS AREAS",
    techStack: [
      "Smart Homes",
      "Smart Office",
      "Industry IoT",
      "Inter-Connected Devices",
      "Artificial Intelligence",
      "Computer Vision",
    ],
    engagementNote: "IoT product & service implementation partnerships",
  },
];
