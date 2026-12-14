export type PortfolioCategory =
  | "All"
  | "AI & Automation"
  | "Fintech & Commerce"
  | "SaaS & Platforms"
  | "Social & Consumer";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  category: Exclude<PortfolioCategory, "All">;
  image: string;
  heroImage?: string;
  galleryImages?: string[];
  galleryMode?: "desktop" | "mobile";
  rating?: number;
  reviewCount?: number;
  verticals: string[];
  expertise: string[];
  tags: string[];
  overview: string;
  description: string;
  featureSectionTitle?: "Website Features" | "Mobile App Features";
  features: string[];
  liveUrl?: string;
  androidUrl?: string;
  iosUrl?: string;
  prototypeUrl?: string;
  caseStudyHref: string | null;
}

export const PORTFOLIO_HERO = {
  eyebrow: "SELECTED CLIENT WORK • SINCE 2003",
  headlineTop: "Software engineered",
  headlineAccent: "for real-world scale.",
  summary:
    "Explore production web platforms, mobile ecosystems, AI workflows, and enterprise SaaS products delivered for startups and global brands across two decades.",
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "AI & Automation",
  "Fintech & Commerce",
  "SaaS & Platforms",
  "Social & Consumer",
];

export const PORTFOLIO_TECH_FILTERS = [
  "All Stacks",
  "AI",
  "NextJs",
  "NodeJS",
  "MERN",
  "React Native",
  "iOS",
  "Android",
  "AWS",
  "PHP(LAMP)",
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    "id": "01",
    "slug": "job10",
    "title": "Job10",
    "shortDesc": "AI-powered hiring platform",
    "category": "AI & Automation",
    "image": "/images/portfolio/job10.png",
    "verticals": [
      "AI hiring",
      "HR tech",
      "Recruitment",
      "Talent acquisition"
    ],
    "expertise": [
      "AI and machine learning",
      "Cloud deployment",
      "DevOps",
      "Full stack engineering"
    ],
    "tags": [
      "AI",
      "AI Agent",
      "AI vector database",
      "AWS",
      "Elasticsearch",
      "NextJs",
      "NLP-based AI models",
      "NodeJS"
    ],
    "overview": "Job10 is an AI-powered hiring platform that helps candidates find the best-matched jobs for their resumes in seconds. It simplifies the job search experience and allows users to get interviews scheduled in less than ten minutes. The platform is built to reduce effort on both sides, helping candidates discover opportunities instantly while giving recruiters quick access to the most relevant profiles. For Job10, the core USP is its AI-powered hiring workflow. The platform uses advanced AI to instantly match candidates with relevant job listings and schedule interviews with a recruiter within 10 minutes. It also conducts real-time, dynamic AI video interviews, significantly accelerating the screening and selection process while improving hiring efficiency.",
    "description": "Job10 uses advanced AI models to read resumes, interpret job descriptions, and calculate match scores that connect candidates to the roles that fit them best. The experience is simple for job seekers. upload a resume and immediately receive a list of recommended openings tailored to their background. Recruiters benefit from automated resume screening that removes the need for manual filtering. The platform ranks applicants by relevance and presents the strongest profiles at the top, making it easy to review and shortlist candidates quickly. The employer dashboard supports complete hiring workflows with candidate pipelines, interview scheduling, communication tools, and real-time tracking. Job10 is designed for speed and accuracy, and it ensures that both candidates and employers can move from search to interview with minimal effort.",
    "features": [
      "AI resume parsing and analysis",
      "Instant job matching",
      "Smart recommendations",
      "Relevant profile surfacing for recruiters",
      "Employer dashboard",
      "Candidate pipeline management",
      "Interview scheduling"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 3,
    "heroImage": "/images/portfolio/screens/job10/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/job10/screen-1.png",
      "/images/portfolio/screens/job10/screen-2.png",
      "/images/portfolio/screens/job10/screen-3.png",
      "/images/portfolio/screens/job10/screen-4.png"
    ],
    "featureSectionTitle": "Website Features",
    "liveUrl": "https://www.job10.ai/",
    "androidUrl": "https://www.job10.ai/",
    "iosUrl": "https://www.job10.ai/"
  },
  {
    "id": "02",
    "slug": "hotcoin",
    "title": "HOTCOIN",
    "shortDesc": "Universal digital token platform",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/hotcoin.png",
    "verticals": [
      "Blockchain",
      "Consumer Apps",
      "Crypto Token",
      "Digital Rewards",
      "Engagement and Loyalty",
      "Fintech"
    ],
    "expertise": [
      "API Development",
      "Cloud Infrastructure",
      "Reward Systems"
    ],
    "tags": [
      "AWS",
      "Cloud Firestore",
      "Firebase",
      "Google Cloud Services",
      "NextJs",
      "NodeJS",
      "REST APIs"
    ],
    "overview": "HOTCOIN is a free, universal digital token created by Sabeer Bhatia, the visionary co-founder of Hotmail. Designed to power the next generation of user engagement, HOTCOIN allows users to earn rewards across a wide network of partner apps, digital platforms, and third-party ecosystems. The platform empowers businesses to boost user retention and activity by seamlessly integrating HOTCOIN incentives. Users earn tokens for meaningful actions, such as signing up, downloading apps, watching content, sharing posts, completing tutorials, or inviting friends, on any HOTCOIN-enabled application. Built to be simple, interoperable, and future-focused, HOTCOIN is positioned to become the engagement currency that ties together diverse digital experiences under one unified rewards system.",
    "description": "HOTCOIN delivers a complete incentive infrastructure that integrates effortlessly into partner apps. The system validates user actions in real time and distributes tokens instantly, ensuring transparency and accuracy. Through a highly scalable backend and intuitive user wallet, HOTCOIN enhances engagement while providing a frictionless experience for both users and businesses. HOTCOIN offers a secure user wallet that tracks earned tokens, a robust referral engine that rewards users for inviting friends, APIs that enable partner apps to award tokens for activities such as watching videos, sharing content, completing tasks, or reaching engagement milestones, a partner dashboard for monitoring user interactions, campaign performance, and token distribution, and built-in fraud detection and validation layers that ensure reward integrity. By connecting multiple apps and services under one token ecosystem, HOTCOIN creates a rewarding digital journey where users earn value as they interact, explore, and share across platforms. For Hotcoin, we developed a complete blockchain based ecosystem. This includes creating the projects utility token on the Ethereum blockchain, setting up a Polygon based wallet, and minting the videos and images as NFTs. In addition, we listed the token on the P2P exchange for secure and seamless asset trading.",
    "features": [
      "Blockchain-enabled ecosystem",
      "Unified HOTCOIN wallet",
      "Multi-app reward support",
      "User action tracking",
      "Referral rewards",
      "Easy partner integration",
      "Transaction history",
      "Strong security and fraud prevention"
    ],
    "caseStudyHref": null,
    "rating": 4.7,
    "reviewCount": 3,
    "heroImage": "/images/portfolio/screens/hotcoin/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/hotcoin/screen-1.png",
      "/images/portfolio/screens/hotcoin/screen-2.png",
      "/images/portfolio/screens/hotcoin/screen-3.png"
    ],
    "featureSectionTitle": "Website Features",
    "liveUrl": "http://hotcoinapp.com/",
    "androidUrl": "http://hotcoinapp.com/",
    "iosUrl": "http://hotcoinapp.com/"
  },
  {
    "id": "03",
    "slug": "showreel",
    "title": "ShowReel",
    "shortDesc": "Entrepreneurship Networking Platform",
    "category": "AI & Automation",
    "image": "/images/portfolio/showreel.jpg",
    "verticals": [
      "Business Services",
      "Education"
    ],
    "expertise": [
      "Artificial Intelligence",
      "Mobile Development"
    ],
    "tags": [
      "AI Agent",
      "Android",
      "Elasticsearch",
      "Firebase",
      "iOS",
      "Kotlin",
      "LLM",
      "Swift"
    ],
    "overview": "Meet ShowReel, the brainchild of Sabeer Bhatia, the genius behind Hotmail. Its not just an app think of it as your friendly guide to the startup world. At ShowReel, learning is a journey, not a lecture. Dive into practical Entrepreneurship courses that go beyond textbooks. Sabeer Bhatia wants you to learn the ropes, not just theory. Its about tackling real-world challenges and getting your hands dirty with the art of building and sustaining a startup. But ShowReel is more than just classes its like a bustling town where you meet fellow dreamers, experienced mentors, and cool resources. No suits herejust a space where you can build your profile, make friends, and attend virtual or in-person events. Its not just a platform its your ticket to a lively startup community. Imagine creating a polished pitch without the stress. ShowReels video pitch tool lets you pick a template, add your flair, and even guides you with a teleprompter. No need to be a pro its all about making your pitch shine. Networking is accessible at ShowReel. Craft a profile that reflects your skills, connect with people who get your vibe, and join discussions or challenges. Its like a friendly hangout spot for all things startup. ShowReel doesnt just give you courses its a treasure chest of resources. From handy guides to live webinars, its your go-to place for startup wisdom. And heres the fun partchallenges, leaderboards, and rewards. Its like a game where you earn badges and even get recognized. Plus, there are incubation centers offering seed funds. Your startup journey gets the support it deserves. So, if youre dreaming big, testing the waters, or just curious about startups, join us at ShowReel. Its not just an app its your partner in crime for building, connecting, and learning in the startup world.",
    "description": "ShowReel, founded by Hotmails Sabeer Bhatia, is a visionary project offering a unique blend of education and community in the startup space. Designed for aspiring founders, it provides practical Entrepreneurship courses emphasizing hands-on skills for real-world challenges. ShowReel goes beyond an educational platform its a dynamic community hub connecting users with like-minded entrepreneurs, mentors, and resources. The platforms standout feature is its user-friendly video pitch creation tool, making presentations a breeze for all levels of experience. With a focus on networking, ShowReel enables users to build profiles, connect with industry professionals, and engage in discussions or challenges. Its not just about courses ShowReel is a resource-rich environment, incorporating guides and live webinars for comprehensive learning. Adding a touch of gamification, the platform introduces challenges, leaderboards, and rewards, turning the learning experience into an engaging game. To support entrepreneurial journeys, ShowReel also connects users with incubation centers offering seed funds. In essence, ShowReel is a compact yet comprehensive project, embodying Sabeer Bhatias vision of fostering collaboration, learning, and community in the startup ecosystem. Welcome to ShowReel, where startup dreams take center stage.",
    "features": [
      "User-friendly startup community interface",
      "Practical entrepreneurship course catalog",
      "Founder's Corner insights and peer learning",
      "Teleprompter-guided video pitch creation tool",
      "Startup community showcase & discussions",
      "Founder profile creation and networking",
      "Guides, webinars & resource center"
    ],
    "caseStudyHref": null,
    "rating": 3.8,
    "reviewCount": 9,
    "heroImage": "/images/portfolio/screens/showreel/hero.jpg",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/showreel/screen-1.jpg",
      "/images/portfolio/screens/showreel/screen-2.png",
      "/images/portfolio/screens/showreel/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features",
    "liveUrl": "https://www.showreelapp.com/",
    "androidUrl": "https://play.google.com/store/apps/details?id=com.armia.tiptop&pli=1",
    "iosUrl": "https://apps.apple.com/us/app/showreel-learn-connect-grow/id1536190964"
  },
  {
    "id": "04",
    "slug": "rags2riches",
    "title": "Rags2Riches",
    "shortDesc": "Innovation hub For Investors and Inventors",
    "category": "SaaS & Platforms",
    "image": "/images/portfolio/rags2riches.png",
    "verticals": [
      "Business Services"
    ],
    "expertise": [
      "Mobile Development"
    ],
    "tags": [
      "Android",
      "iOS",
      "Kotlin",
      "MERN"
    ],
    "overview": "Rags2Riches is an innovative platform that connects inventors, investors, and enthusiasts worldwide. It empowers inventors to showcase groundbreaking ideas while fostering interaction and engagement within a vibrant community. Normal users play a critical role by upvoting, sharing, and highlighting standout inventions, amplifying visibility and recognition for innovative projects. Investors gain access to a curated selection of inventions tailored to their interests and investment goals, creating meaningful funding opportunities. By nurturing this dynamic ecosystem, Rags2Riches accelerates the journey from concept to commercialization. The platform provides a stage for inventors while fueling the enthusiasm, support, and resources necessary to bring revolutionary ideas to life.",
    "description": "The project focused on developing a dynamic and interactive platform connecting inventors, investors, and users in a seamless digital ecosystem. Users can create accounts, explore uploaded startup idea videos, and engage with content through upvotes, interest indicators, and sharing. Registered inventors can upload their startup ideas or videos to participate in competition-style contests, enabling the community to discover, promote, and support standout innovations. Investors can express interest by sharing their contact details directly with inventors, facilitating potential funding partnerships and strategic collaborations. The platform includes a robust admin dashboard for comprehensive user management, moderation, and engagement oversight. This ensures efficient administration, a well-regulated environment, and a smooth user experience across the app.",
    "features": [
      "User account creation",
      "Startup idea and video uploads",
      "Video viewing with upvotes and sharing",
      "Expression of investor interest with contact sharing",
      "Competition-style idea contests",
      "Admin dashboard for user management and moderation",
      "Community engagement and interaction tools"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/rags2riches/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/rags2riches/screen-1.png",
      "/images/portfolio/screens/rags2riches/screen-2.png"
    ],
    "featureSectionTitle": "Mobile App Features",
    "liveUrl": "https://www.rags2riches.tv",
    "prototypeUrl": "https://www.figma.com/proto/RDIx0zoooOdvGnfdJL6Y3e/Rags2Riches?node-id=420-14927&node-type=canvas&t=eTlhr8jq6oRnESCa-0&scaling=min-zoom&content-scaling=fixed&page-id=262%3A1520"
  },
  {
    "id": "05",
    "slug": "nova-credit",
    "title": "Nova Credit",
    "shortDesc": "Peer to peer Lending Platform",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/nova-credit.png",
    "verticals": [
      "Finance & Insurance"
    ],
    "expertise": [
      "Discovery Service"
    ],
    "tags": [
      "AI",
      "MERN"
    ],
    "overview": "Nova Credit is a secure and transparent peer-to-peer lending platform specifically for the Slovak financial market. Its primary goal is to connect investors with pre-vetted borrowers, offering a new avenue for both alternative investment and efficient, short-term financing. The platform prioritizes security and transparency, using robust digital infrastructure, a group-based ROI model, and strict compliance with Slovak financial regulations, including rigorous KYC/AML protocols. A dedicated Admin Panel ensures complete operational control. By automating processes like loan allocations and providing secure data handling, Nova Credit aims to create a reliable and user-centric experience for all participants.",
    "description": "Nova Credit is a pioneering peer-to-peer lending marketplace designed to operate within the specific financial landscape of Slovakia. Its core mission is to create a secure and transparent ecosystem that efficiently bridges the gap between investors and borrowers. The platform will attract individual and institutional investors by offering competitive, risk-adjusted returns on short-term loans. Simultaneously, it will provide pre-vetted Slovak borrowers with quick and flexible access to capital. A key feature of Nova Credit is its robust digital infrastructure, which includes stringent KYC/AML compliance to ensure full regulatory adherence and build user trust. The platforms group-based ROI model and automated loan allocation system streamline the investment process. All sensitive user and financial data are securely encrypted and immutably logged, and a powerful Admin Panel provides comprehensive tools for user and loan management, ensuring both security and operational efficiency.",
    "features": [
      "Investor onboarding and pre-vetted borrower applications",
      "Automated loan allocation & group-based ROI model",
      "Strict Slovak KYC/AML regulatory compliance checks",
      "Encrypted financial transactions & immutable audit logs",
      "Operational Admin Panel for user & loan management"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/nova-credit/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/nova-credit/screen-1.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "06",
    "slug": "descartes",
    "title": "Descartes",
    "shortDesc": "AI-enabled surgical workflow platform",
    "category": "AI & Automation",
    "image": "/images/portfolio/descartes.png",
    "verticals": [
      "Healthcare"
    ],
    "expertise": [
      "Discovery Service"
    ],
    "tags": [
      "AI"
    ],
    "overview": "Descartes is a medical workflow platform that helps hospitals and surgical teams follow established procedure plans during surgery. It combines procedure management, workflow configuration, live monitoring, and predictive analytics in one web-based system. It is designed for operating rooms, cardiac catheterization and interventional labs, intensive care units, and similar medical environments. Surgeons can follow a structured, hands-free workflow with voice commands, and the platform uses procedural and historical data to provide predictive insights before, during, and after a procedure.",
    "description": "In surgery, missed steps and limited real-time visibility can put patient safety at risk. Descartes needed a working prototype to show how a structured, voice-driven system could address this. We built a Proof of Concept POC of the platform. Hospitals can set up approved workflows with defined phases, critical steps, and alerts. During a procedure, the Live Monitor tracks progress in real time, and the team cannot move ahead until each required step is completed or deliberately removed. Surgeons control it with the Hey Descartes voice command, so they dont need to stop and use a screen. It saves every action, timing, and voice note to a permanent procedure record. To help teams look ahead, we added Periscope, which shows predicted remaining time and possible complications as the procedure moves forward. After surgery, Insights amp AI compares results across procedures, surgeons, and workflows, so hospitals can see where delays and complications come from. The prototypes predictive results demonstrate the intended user experience.",
    "features": [
      "AI-Powered Medical Workflow Management",
      "Configurable Clinical Workflows",
      "Live Procedure Monitoring",
      "Voice-Enabled Controls",
      "Real-Time Alerts and Reminders",
      "Workflow Compliance Tracking",
      "Digital Procedure Records",
      "Periscope Intra-Operative Predictive Insights"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/descartes/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/descartes/screen-1.png",
      "/images/portfolio/screens/descartes/screen-2.png",
      "/images/portfolio/screens/descartes/screen-3.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "07",
    "slug": "freemedia",
    "title": "Freemedia",
    "shortDesc": "Short Form Video Creating Platform",
    "category": "Social & Consumer",
    "image": "/images/portfolio/freemedia.png",
    "verticals": [
      "Media & Entertainment",
      "Social Networking"
    ],
    "expertise": [
      "Mobile Development"
    ],
    "tags": [
      "Android",
      "iOS",
      "React Native"
    ],
    "overview": "Free Media is a web and mobile application designed to be a dynamic platform for short-form video creation and sharing. It aims to redefine the landscape of digital content by empowering users to record, edit with effects, and share their creativity. The platform fosters a vibrant community where users can interact through likes, comments, and reposts. A separate admin console provides administrators with the tools needed to manage the entire platform. The project includes development for iOS and Android app stores, as well as a live web application, with a focus on meeting stakeholder expectations and deadlines.",
    "description": "Free Media is a comprehensive web and mobile application designed to revolutionize the creation and sharing of short-form video content. The platform provides a dynamic ecosystem for users to showcase their talents and connect with a global community. Users can unleash their creativity through intuitive video recording tools, seamlessly adding effects to their creations before posting. The social aspect is central to the platform, enabling users to engage with content from others through features such as liking, commenting, and reposting. For platform administrators, a dedicated admin console offers robust tools for user management and content moderation, ensuring a safe and positive environment. The project scope includes full development and deployment to both iOS and Android app stores, as well as a live web application, to ensure a wide reach and a successful launch.",
    "features": [
      "The \"Free Media\" platform allows users to record and post short-form videos with effects",
      "and to interact with other users' videos through likes",
      "comments",
      "and reposts"
    ],
    "caseStudyHref": "/work/freemedia",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/freemedia/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/freemedia/screen-1.png",
      "/images/portfolio/screens/freemedia/screen-2.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "08",
    "slug": "ddgrab",
    "title": "DDGRAB",
    "shortDesc": "Digital Commerce Rewards Platform",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/ddgrab.png",
    "verticals": [
      "Ecommerce",
      "Engagement and Loyalty",
      "Retail"
    ],
    "expertise": [
      "API Development",
      "Cloud deployment",
      "Cloud Services",
      "Web Development"
    ],
    "tags": [
      "MERN",
      "MongoDB",
      "NextJs",
      "NodeJS"
    ],
    "overview": "Meet DDGRAB, a next-generation e-commerce platform that redefines online shopping through an innovative blend of digital commerce, loyalty rewards, and customer engagement. Designed to deliver greater value with every purchase, DDGRAB combines a feature-rich online marketplace with its unique Smart Purchase Plan, enabling customers to shop from a wide range of products while earning, managing, and redeeming digital coupons through a seamless shopping experience. Beyond traditional e-commerce, the platform introduces interactive challenges, referral programs, personalized rewards, and promoter-driven engagement to create a vibrant ecosystem that benefits both customers and business partners. Supported by secure payment processing, intelligent coupon management, and a powerful administration platform, DDGRAB delivers a connected digital commerce experience that drives customer loyalty, business growth, and long-term engagement.",
    "description": "DDGRAB delivers a complete digital commerce ecosystem comprising a customer shopping platform, promoter management portal, and centralized administration system. The platform streamlines every aspect of the commerce journey, from product discovery and digital coupon management to secure payments, order fulfillment, and customer support. It empowers promoters with commission tracking, business performance monitoring, wallet management, and customer acquisition tools, while providing administrators with powerful capabilities to oversee products, campaigns, users, payments, reporting, and platform operations. Combining e-commerce, loyalty programs, referral management, and operational automation, DDGRAB provides a secure, scalable, and engaging platform that drives customer satisfaction, business growth, and long-term user engagement.",
    "features": [
      "Smart Purchase Plans",
      "Digital rewards management",
      "Customer & promoter portals",
      "Referral management",
      "Commission tracking",
      "Digital wallet",
      "Order management",
      "Campaign management"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/ddgrab/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/ddgrab/screen-1.png",
      "/images/portfolio/screens/ddgrab/screen-2.png",
      "/images/portfolio/screens/ddgrab/screen-3.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "09",
    "slug": "baristi-bureau",
    "title": "Baristi Bureau",
    "shortDesc": "Coffee discovery and ordering platform.",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/baristi-bureau.png",
    "verticals": [
      "Food and Beverage"
    ],
    "expertise": [
      "Web Development"
    ],
    "tags": [
      "Android",
      "iOS",
      "React Native"
    ],
    "overview": "Baristi Bureau is a mobile app designed to revolutionize the coffee experience by connecting users with the best coffee shops and drinks nearby. It aims to solve the challenge specialty coffee shops face in reaching new customers while offering users a seamless way to find, rate, and order high-quality coffee. The app features a user-friendly interface for exploring nearby cafes, an order-ahead system for convenience, and a unique rating system for individual drinks. Users earn coffee credits for every order and interaction, which can be redeemed for future purchases. This platform caters to both coffee lovers and cafe owners, ensuring a diverse and engaging community.",
    "description": "Baristi Bureau is a mobile application focused on enhancing the coffee consumption experience. Our platform allows users to effortlessly discover and order coffee from local cafes, with a key emphasis on individual drink ratings rather than just cafe reviews. This unique approach helps users find the best-rated drinks in their vicinity, encouraging them to explore new options. The apps features include a seamless order-ahead system, multiple payment options, and a rewards program where users earn coffee credits for every purchase and interaction. These credits can be redeemed for future orders, fostering sustained user engagement. Cafe owners can easily register their businesses to gain visibility and manage orders through the platform, creating a dynamic and mutually beneficial ecosystem for the coffee community. The core mission is to provide convenience for users while offering a robust marketing tool for specialty coffee shops.",
    "features": [
      "The Barista Bureau mobile app allows users to search",
      "explore",
      "and order coffee from nearby cafes",
      "rate individual drinks",
      "earn and redeem reward points called \"coffee credits",
      "\" and find drinks based on their proximity and average rating"
    ],
    "caseStudyHref": null,
    "heroImage": "/images/portfolio/screens/baristi-bureau/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/baristi-bureau/screen-1.png",
      "/images/portfolio/screens/baristi-bureau/screen-2.png",
      "/images/portfolio/screens/baristi-bureau/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features",
    "androidUrl": "https://play.google.com/store/apps/details?id=com.baristi",
    "iosUrl": "https://apps.apple.com/us/app/baristi-app/id6736727941"
  },
  {
    "id": "10",
    "slug": "tiny-bits-of-love",
    "title": "Tiny Bits of Love",
    "shortDesc": "Interactive Relationship Building Platform",
    "category": "Social & Consumer",
    "image": "/images/portfolio/tiny-bits-of-love.png",
    "verticals": [
      "Social Networking"
    ],
    "expertise": [
      "API Development",
      "Cloud deployment",
      "Cloud Services",
      "Mobile Development",
      "Web Development"
    ],
    "tags": [
      "AWS",
      "Firebase",
      "MongoDB",
      "React Native"
    ],
    "overview": "Tiny Bits of Love is a relationship-focused mobile application designed to help users build stronger, more meaningful connections through shared digital experiences. The app enables friends, couples, and loved ones to celebrate everyday moments, strengthen emotional bonds, and create lasting memories within a personalized and interactive environment. Through its unique Shared Tree concept, relationships grow over time as users exchange affirmations, celebrate milestones, complete engaging activities, and stay connected through thoughtful interactions. The platform further enhances the experience with personalized avatars, customizable themes, achievements, reminders, premium memberships, and an integrated in-app marketplace. Built to make meaningful connections more engaging and rewarding, Tiny Bits of Love transforms everyday interactions into lasting memories, creating a digital space where relationships can flourish and grow.",
    "description": "Tiny Bits of Love delivers an engaging mobile application that transforms everyday relationship building into an interactive digital experience. The solution combines personalized relationship journeys, Shared Trees, affirmations, milestone tracking, gamified engagement, and social interactions within a unified platform designed to strengthen meaningful connections. Enhanced with profile customization, premium memberships, virtual rewards, an integrated marketplace, and a comprehensive administration portal, the application provides a scalable ecosystem that inspires users to celebrate relationships, create lasting memories, and stay connected through every stage of their journey.",
    "features": [
      "Shared relationship trees",
      "Personalized affirmations",
      "Milestone tracking",
      "Profile customization",
      "Virtual rewards",
      "In-app marketplace",
      "Premium memberships",
      "Smart reminders"
    ],
    "caseStudyHref": "/work/tinybits",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/tiny-bits-of-love/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/tiny-bits-of-love/screen-1.png",
      "/images/portfolio/screens/tiny-bits-of-love/screen-2.png",
      "/images/portfolio/screens/tiny-bits-of-love/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features",
    "androidUrl": "https://play.google.com/store/apps/details?id=com.tinybits",
    "iosUrl": "https://apps.apple.com/us/app/tiny-bits-of-love/id6757837595"
  },
  {
    "id": "11",
    "slug": "wholesome-howl",
    "title": "Wholesome Howl",
    "shortDesc": "Personalized dog care, one daily habit at a time",
    "category": "Social & Consumer",
    "image": "/images/portfolio/wholesome-howl.png",
    "verticals": [
      "Consumer Apps"
    ],
    "expertise": [
      "Discovery Service",
      "Mobile Development"
    ],
    "tags": [
      "Android",
      "iOS"
    ],
    "overview": "Caring for a dog means more than keeping the food bowl full and fitting in a walk. Wholesome Howl helps pet parents bring everyday care together around five wellness pillars Nourishment, Play, Comfort, Companionship, and Purpose. The app turns these pillars into a daily routine suited to a dogs life stage. From puppy playtime to gentle activities for senior dogs, it gives pet parents a clear plan to follow and an encouraging way to build consistent care habits.",
    "description": "Wholesome Howl delivers a personalized dog wellness platform that brings daily care planning, activity tracking, and educational resources into one intuitive mobile experience. The system matches each dogs life stage with a structured wellness plan built around five core pillars Nourishment, Play, Comfort, Companionship, and Purpose. Interactive checklists and progress indicators help pet parents follow daily routines and keep track of completed care activities. The platform offers dog profile management, guest access, and premium features including customizable activity schedules, push reminders, a wellness learning hub, weekly recaps, and achievement badges. A dedicated administration dashboard provides read-only visibility into registered user activity, subscription status, and revenue, supporting platform oversight while preserving user control over their data and care plans. By connecting everyday care activities within one organized experience, Wholesome Howl helps pet parents build consistent habits and adapt their routines as their dogs grow.",
    "features": [
      "Dog profile creation",
      "life-stage-based wellness plans",
      "five-pillar daily care checklists",
      "daily progress tracking",
      "guest access",
      "premium activity customization",
      "scheduled push reminders",
      "streaks and achievement badges"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/wholesome-howl/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/wholesome-howl/screen-1.png",
      "/images/portfolio/screens/wholesome-howl/screen-2.png",
      "/images/portfolio/screens/wholesome-howl/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "12",
    "slug": "ucollabit",
    "title": "uCollabit",
    "shortDesc": "Social Collaborating app",
    "category": "Social & Consumer",
    "image": "/images/portfolio/ucollabit.png",
    "verticals": [
      "Social Networking"
    ],
    "expertise": [
      "Discovery Service"
    ],
    "tags": [
      "AI",
      "MERN",
      "NodeJS"
    ],
    "overview": "uCollabit is a mobile-first creative networking and collaboration platform built for artists, designers, musicians, filmmakers, writers, and creative studios. It enables users to connect, form groups, and work on projects through AI-driven matchmaking based on shared interests and creative titles. The platform blends social interaction with targeted collaboration tools, making it easy to discover like-minded creators, showcase work, and initiate partnerships.",
    "description": "uCollabit provides a structured yet flexible space for creatives to network and collaborate. Users register with quick social logins, set a creative title, choose relevant hashtags, and complete their profiles with bios, media, and optional intro videos. The platforms dual-feed approach separates Collaborate posts calls for partners with defined intent categories like Volunteer, Feedback, Network, Money, Ideas from Community posts inspiration and updates. Group creation includes AI-assisted recommendations for members based on the groups name, interests, and title relevance. Features include a rich profile view, Creative DNA career timeline, group networking with horizontal scroll navigation, direct messaging with media sharing, and AI-supported collab suggestions. An admin web console manages users, reports, campaigns, and platform activity, ensuring a safe and engaging environment.",
    "features": [
      "AI-driven connection recommendations",
      "interest-based group creation",
      "dual-feed for collaboration and community posts",
      "creative DNA career timeline",
      "profile showcasing with media and intro video",
      "direct messaging with media sharing",
      "AI-supported collab suggestions",
      "and horizontal scroll group navigation"
    ],
    "caseStudyHref": "/work/ucollabit",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/ucollabit/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/ucollabit/screen-1.png",
      "/images/portfolio/screens/ucollabit/screen-2.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "13",
    "slug": "askonnect",
    "title": "ASKonnect",
    "shortDesc": "AI-Powered Family and Lifestyle Management App",
    "category": "AI & Automation",
    "image": "/images/portfolio/askonnect.png",
    "verticals": [
      "Social Networking"
    ],
    "expertise": [
      "API Development",
      "Artificial Intelligence",
      "Cloud Services",
      "Mobile Development",
      "Web Development"
    ],
    "tags": [
      "MongoDB",
      "NextJs",
      "NodeJS"
    ],
    "overview": "Introducing ASKonnect, an AI-powered lifestyle management mobile application designed to simplify everyday living by bringing together intelligent assistance, secure digital storage, personal memories, and life organization into one seamless ecosystem. At the heart of the application is Konnie, an intelligent AI companion that learns from user interactions, understands personal routines, and delivers contextual reminders, personalized recommendations, and proactive insights tailored to each individuals lifestyle. Through dedicated digital Pods, users can create personalized spaces for their children, pets, and remembered loved ones, allowing them to securely preserve memories, organize important documents, track milestones, and manage lifes essential information with ease. Combining AI-driven personalization, intelligent journaling, secure cloud storage, and a privacy-first architecture, ASKonnect transforms everyday organization into a connected and meaningful digital experience. More than just a productivity app, it serves as a trusted companion that helps users stay organised, preserve what matters most, and navigate life with greater confidence and simplicity.",
    "description": "ASKonnect delivers a comprehensive mobile application that combines artificial intelligence with personal life management to create a secure and connected digital experience. The application features an AI-powered virtual assistant that provides personalized conversations, contextual reminders, and intelligent recommendations based on each users lifestyle and interactions. A unique Pod-based architecture enables users to create dedicated Pods for children, pets, and remembered loved ones, allowing memories, important documents, milestones, and personal records to be managed within organised digital spaces. The solution also incorporates integrated diary management, secure cloud storage, collaborative pod administration, subscription-based storage expansion, and a GDPR-compliant infrastructure that ensures privacy and security. Together, these capabilities provide users with an intuitive mobile experience for organizing, preserving, and managing every aspect of their personal lives.",
    "features": [
      "AI-powered assistant",
      "Personalized digital Pods",
      "Secure cloud storage",
      "Digital diary and memory management",
      "Smart reminders and personalized recommendations",
      "Family and pet profile management",
      "Document and media organization",
      "Important date and milestone tracking"
    ],
    "caseStudyHref": "/work/askonnect",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/askonnect/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/askonnect/screen-1.png",
      "/images/portfolio/screens/askonnect/screen-2.png",
      "/images/portfolio/screens/askonnect/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "14",
    "slug": "shoe-ranger",
    "title": "Shoe Ranger",
    "shortDesc": "AI Shoe Brand Gender Recognition Tool",
    "category": "AI & Automation",
    "image": "/images/portfolio/shoe-ranger.png",
    "verticals": [
      "Sports and Fitness"
    ],
    "expertise": [
      "Discovery Service",
      "Web Development"
    ],
    "tags": [
      "AI",
      "MERN"
    ],
    "overview": "Shoe Ranger is a powerful web-based AI tool designed to automatically identify the brand and gender classification of running shoes from large sets of event images. Tailored for high-volume photo scenarios like marathons, Shoe Ranger uses advanced image recognition to classify footwear, filter duplicate images, and generate detailed insights with minimal human intervention. The platform allows admins and their employees to upload thousands of images, analyze results, and correct predictions when necessarycreating a feedback loop that continually enhances the systems accuracy. With a user-friendly interface, scalable deployment, and powerful AI-backed processing, Shoe Ranger reduces manual workload and provides precise data for informed decision-making. Whether its optimizing marketing strategies, understanding athlete preferences, or organizing event data, Shoe Ranger empowers users with smart, data-driven insights into footwear trends. Built to meet tight deadlines and deliver seamless performance, its the ultimate shoe recognition engine for large-scale image analysis.",
    "description": "Shoe Ranger is a smart AI-driven platform that identifies the brand and gender classification of running shoes from event photos. Designed for use cases like marathons, it filters duplicates, classifies shoes, and uses human-in-the-loop training to enhance accuracy. The tool helps reduce manual analysis and offers detailed insights into shoe trends. Admins get a dedicated console, while employees enjoy a simple, intuitive interface. Built to scale and evolve, Shoe Ranger transforms thousands of images into valuable, actionable data.",
    "features": [
      "AI-powered shoe recognition",
      "duplicate filtering",
      "human-in-the-loop training",
      "admin insights",
      "employee dashboard",
      "scalable cloud setup",
      "real-time analytics",
      "secure uploads"
    ],
    "caseStudyHref": null,
    "rating": 4.3,
    "reviewCount": 3,
    "heroImage": "/images/portfolio/screens/shoe-ranger/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/shoe-ranger/screen-1.png",
      "/images/portfolio/screens/shoe-ranger/screen-2.png"
    ],
    "featureSectionTitle": "Website Features",
    "prototypeUrl": "https://www.figma.com/proto/6VHAQrq15KyFOetBzHCtGq/Shoe-Ranger---Client?page-id=44%3A37&node-id=112-4800&viewport=162%2C189%2C0.08&t=KcJfEo9J6By4W7Np-1&scaling=scale-down-width&content-scaling=fixed"
  },
  {
    "id": "15",
    "slug": "groundline",
    "title": "GroundLine",
    "shortDesc": "Connecting business objectives with the intelligence behind decisions",
    "category": "SaaS & Platforms",
    "image": "/images/portfolio/groundline.png",
    "verticals": [
      "Business Services"
    ],
    "expertise": [
      "Discovery Service",
      "Full stack engineering",
      "User Experience",
      "Web Development"
    ],
    "tags": [
      "AI"
    ],
    "overview": "GroundLine is a requirements-first intelligence operations platform designed to help organizations align intelligence work with business objectives and decision needs.They offer intelligence operations teams a structured environment to articulate requirements, manage collections, evaluate evidence, and identify information gaps. They both programme driven and ad-hoc requirements, enables intelligence producers and managers to see the link between intelligence products and the business requirement. At its heart GroundLine makes intelligence relationships, coverage and gaps visible and auditable.",
    "description": "GroundLine unifies business goals, intelligence requirements, collection plans, sources, and capabilities with evidence and analysis in a single, integrated workspace. Teams can convert decision requirements into requirements and link these to the intelligence efforts and data that fulfill them.With GroundLine, intelligence is ingested and reviewed, evidence is linked, sources and source provenance are tracked, and analytical products are documented. A requirement-gap visibility feature shows which requirements lack adequate intelligence support, collection, or source and capability coverage. Tools for requirement-traceability permit authorized users to follow the chains of requirement-to-data to assess the state of intelligence support.Workflow support for both deliberate and reactive, i.e. RFI, intelligence demands, plus multi-tenant management and role based access for team organisation, complete the platform. The base implementation will establish the core workflows for initial business analysis and platform evolution.",
    "features": [
      "Business objective management",
      "Intelligence requirement management",
      "Collection planning",
      "Source and capability records",
      "Intelligence intake and review",
      "Evidence linking",
      "Provenance tracking",
      "Documented analysis",
      "Intelligence gap visibility",
      "Relationship exploration",
      "RFI workflows",
      "Tenant administration",
      "And role-based access controls"
    ],
    "caseStudyHref": null,
    "heroImage": "/images/portfolio/screens/groundline/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/groundline/screen-1.png",
      "/images/portfolio/screens/groundline/screen-2.png",
      "/images/portfolio/screens/groundline/screen-3.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "16",
    "slug": "fossch",
    "title": "FOSSCH",
    "shortDesc": "A private family network for connection, memories, and shared heritage",
    "category": "Social & Consumer",
    "image": "/images/portfolio/fossch.png",
    "verticals": [
      "Social Networking"
    ],
    "expertise": [
      "Discovery Service"
    ],
    "tags": [
      "PHP(LAMP)"
    ],
    "overview": "FOSSCH Family Online Secure Social Community Hub gives families a dedicated digital space to stay connected and preserve their shared history. It brings everyday updates, conversations, family memories, and ancestral connections together within a private community. Designed for families across generations and locations, the platform allows members to share meaningful moments, organize important files, and explore their roots. Each family has its own personalized website, creating a familiar space where its stories and traditions can continue to grow.",
    "description": "FOSSCH delivers a complete family networking platform that connects private social sharing, messaging, and heritage preservation within one web application. Each family receives a dedicated subdomain with personalized branding and controlled membership access. Members can share updates through a family news feed, engage through reactions and threaded comments, and communicate through group and individual messaging. The platform offers a centralized family library for organizing photos, videos, audio, and documents, alongside an interactive family tree builder that allows members to collaboratively map relationships across generations. Name search and genealogy search capabilities extend the experience through external data integrations, helping users explore name origins and discover historical family records. Dedicated family administration tools support membership approvals, role management, content moderation, and subscription billing through Stripe. Tiered subscriptions and additional storage options accommodate different family sizes and growing archives. By bringing communication, shared memories, and family history into one private environment, FOSSCH helps families maintain their connections and preserve their legacy for future generations.",
    "features": [
      "Personalized family websites and subdomains",
      "private family news feeds",
      "multimedia posts",
      "reactions and threaded comments",
      "member invitations and approvals",
      "group and individual messaging",
      "a shared media and document library",
      "interactive family tree building"
    ],
    "caseStudyHref": null,
    "heroImage": "/images/portfolio/screens/fossch/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/fossch/screen-1.png",
      "/images/portfolio/screens/fossch/screen-2.png",
      "/images/portfolio/screens/fossch/screen-3.png",
      "/images/portfolio/screens/fossch/screen-4.png",
      "/images/portfolio/screens/fossch/screen-5.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "17",
    "slug": "flexshft",
    "title": "FLEXSHFT",
    "shortDesc": "Flexible Workforce Management Platform",
    "category": "SaaS & Platforms",
    "image": "/images/portfolio/flexshft.png",
    "verticals": [
      "Business Services",
      "Recruitment"
    ],
    "expertise": [
      "API Development",
      "Cloud deployment",
      "Cloud Services",
      "Mobile Development",
      "Web Development"
    ],
    "tags": [
      "AWS",
      "Express.js",
      "MongoDB",
      "NextJs",
      "NodeJS",
      "React Native"
    ],
    "overview": "Say hello to FLEXSHFT, a workforce marketplace that combines a mobile application and web platform to simplify hiring, empower flexible professionals, and transform the future of temporary staffing. Designed for the hospitality, leisure, and events industry, FLEXSHFT seamlessly connects businesses with skilled, on-demand workers through a fast, secure, and user-friendly digital experience. The platform enables businesses to create and manage shifts, discover qualified talent, and streamline workforce operations, while giving professionals the flexibility to find opportunities that match their skills, availability, and career goals. Powered by smart shift matching, real-time communication, secure payments, and transparent workforce management, FLEXSHFT simplifies every stage of the staffing journey, from posting and discovering shifts to workforce coordination and payment processing. By bringing businesses and professionals together within one connected ecosystem, FLEXSHFT delivers a faster, smarter, and more efficient approach to temporary staffing.",
    "description": "FLEXSHFT delivers a comprehensive workforce management solution comprising a worker mobile application, business web portal, and administration platform, creating a seamless experience for both businesses and flexible professionals. The solution enables businesses to create and manage shifts, discover qualified workers, monitor workforce performance, and streamline hiring through a centralised dashboard. Workers can browse available shifts, apply for opportunities, manage schedules, track earnings, and build their professional reputation through verified profiles and performance ratings. The platform also incorporates intelligent shift matching, real-time notifications, secure payment processing, in-app messaging, subscription plans, and comprehensive administrative tools for user, business, and platform management. By combining automation, transparency, and operational efficiency, FLEXSHFT delivers a scalable workforce ecosystem that simplifies temporary staffing for businesses while creating flexible earning opportunities for professionals.",
    "features": [
      "Business onboarding",
      "Worker onboarding",
      "Shift posting",
      "Flexible staffing",
      "Permanent recruitment",
      "Availability management",
      "Workforce coordination",
      "Secure payments"
    ],
    "caseStudyHref": "/work/flexshft",
    "rating": 5,
    "reviewCount": 3,
    "heroImage": "/images/portfolio/screens/flexshft/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/flexshft/screen-1.png",
      "/images/portfolio/screens/flexshft/screen-2.png",
      "/images/portfolio/screens/flexshft/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "18",
    "slug": "marq",
    "title": "MarQ",
    "shortDesc": "Event Cash Management Solution",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/marq.png",
    "verticals": [
      "Business Services"
    ],
    "expertise": [
      "Mobile Development"
    ],
    "tags": [
      "Android",
      "iOS",
      "React Native"
    ],
    "overview": "The MarQ App is an innovative solution designed to revolutionize cash management and streamline major event operations. By addressing the inefficiencies of manual cash handling, the app provides a seamless platform that benefits customers, vendors, and event managers alike. MarQ simplifies the purchase and use of tokens for transactions, enabling attendees to enjoy events without the hassle of physical cash. Vendors are empowered with tools to configure menus, manage orders, and generate QR codes for efficient token-based transactions. Event managers benefit from a powerful portal that allows them to create events, onboard vendors, and manage event details effortlessly. Administrators are equipped with a robust dashboard to oversee user management and facilitate smooth operations. MarQ ensures precise financial tracking, optimized vendor interactions, and a superior experience for all stakeholders involved. Through a comprehensive development process focusing on global graphic design, feature identification, database structuring, business layer implementation, and administration panel creation, the MarQ App delivers an integrated platform that fulfills its mission to transform event management. By combining advanced technology with user-centric features, MarQ enhances operational efficiency, boosts financial transparency, and sets a new standard for event experiences.",
    "description": "The MarQ App is an advanced platform designed to simplify cash management and optimize event operations. It eliminates the complexities of manual cash handling by introducing a token-based system, enabling attendees to purchase and use tokens for transactions at vendor stalls. Vendors can seamlessly configure menus, manage orders, and generate QR codes for efficient payment processing. Event managers can create and oversee events, onboard vendors, and manage details through a dedicated portal, while administrators gain access to a powerful dashboard for user and system management. The apps comprehensive solution integrates event management, token transactions, financial reporting, and vendor tools into one user-friendly platform. Through precise financial tracking and streamlined workflows, MarQ enhances the overall event experience for customers, vendors, and organizers. Designed with cutting-edge technology and a focus on usability, MarQ delivers operational efficiency, transparency, and convenience for managing events of any scale.",
    "features": [
      "The MarQ App offers features like token purchasing",
      "vendor menu management",
      "QR code payments",
      "event creation tools",
      "and real-time financial tracking for seamless event operations"
    ],
    "caseStudyHref": null,
    "heroImage": "/images/portfolio/screens/marq/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/marq/screen-1.png",
      "/images/portfolio/screens/marq/screen-2.png",
      "/images/portfolio/screens/marq/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "19",
    "slug": "militarypcs",
    "title": "MilitaryPCS",
    "shortDesc": "A connected relocation platform for the military community",
    "category": "AI & Automation",
    "image": "/images/portfolio/militarypcs.png",
    "verticals": [
      "Real Estate"
    ],
    "expertise": [
      "Discovery Service"
    ],
    "tags": [
      "AI"
    ],
    "overview": "MilitaryPCS is a military-focused relocation platform designed to support families before, during, and after a Permanent Change of Station PCS move. Built around the principle of military serving military, it connects military families with verified professionals, local businesses, housing opportunities, and practical planning resources. Initially focused on military installations across the continental United States, MilitaryPCS brings relocation support into one trusted ecosystem. Families can research their next duty station, explore nearby communities, and connect with people who understand the challenges of military life.",
    "description": "MilitaryPCS delivers a unified relocation platform that brings housing discovery, PCS planning, property management, and professional connections into one web-based experience. An interactive map helps families explore military installations and nearby homes, while a guided PCS planner organizes tasks, reminders, and progress across each stage of the move. The platform offers property listings for sale and rent, owner-managed and realtor-assisted listing options, a verified professional directory, and local business discovery. Mortgage and affordability calculators support housing research, while community insights help families explore schools, neighborhoods, and services around their next installation. An integrated AI Battle Buddy provides conversational assistance across housing searches, relocation resources, and platform tools. Dedicated dashboards allow professionals and businesses to manage their profiles, service offerings, connections, and appointments. Administrative tools support verification reviews, listing moderation, subscriptions, content management, and platform oversight. By connecting these services within one military-focused ecosystem, MilitaryPCS helps families coordinate their move and build connections in their next community.",
    "features": [
      "Interactive military base maps",
      "housing search and filters",
      "property listings",
      "owner-managed and realtor-assisted property tools",
      "guided PCS checklists",
      "reminders and progress tracking",
      "verified professional and business directories",
      "community insights"
    ],
    "caseStudyHref": null,
    "rating": 4,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/militarypcs/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/militarypcs/screen-1.png",
      "/images/portfolio/screens/militarypcs/screen-2.png",
      "/images/portfolio/screens/militarypcs/screen-3.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "20",
    "slug": "we-care-about-culture",
    "title": "We care about culture",
    "shortDesc": "Global Online Culture Platform",
    "category": "AI & Automation",
    "image": "/images/portfolio/we-care-about-culture.png",
    "verticals": [
      "Social Networking"
    ],
    "expertise": [
      "Artificial Intelligence"
    ],
    "tags": [
      "AI Agent",
      "LLM",
      "MERN"
    ],
    "overview": "The WeCareAboutCulture WCAC project is designed to develop an advanced online platform that enhances global cultural understanding and intercultural exchange. This platform integrates multiple technical features to connect users from diverse backgrounds. Key functionalities include the Culture Generator, which utilizes algorithmic randomization to generate cultural templates, and tailored content searches powered by advanced search algorithms. The heart of the platform is the user, and we empower them to create and share content in various formats. We offer options for content monetization, making it a platform where their creativity can also be a source of income. Monetization oversight is managed by administrators in the initial phase. Additionally, the platform offers affiliate travel booking services, incorporating a loyalty point system to further incentivize our users. Non-registered users have limited access, while full services require account registration. WCAC is committed to providing accurate and comprehensive cultural data. We achieve this through our ChatGPT integration, which ensures the reliability of the cultural profiles. The platform also includes features for user interaction, such as profile access, post sharing, and subscription services. Through partnerships with like-minded organizations, WCAC aims to be the leading hub for cultural exploration and intercultural exchange.",
    "description": "The WeCareAboutCulture WCAC project is an advanced online platform fostering global cultural understanding and exchange. Key features include a Culture Generator for randomized cultural exploration, tailored content searches, and user-generated content publishing. Verified users can monetize content with administrator oversight. The platform integrates affiliate travel bookings with loyalty incentives, allowing direct monetary support. ChatGPT integration ensures accurate cultural data sourcing. Users engage through profile interaction, post-sharing, and subscriptions. WCAC aims to lead cultural exploration through strategic partnerships, providing diverse global users a comprehensive and enriching experience.",
    "features": [
      "The WCAC websit͏e features include a Cultu͏re Ge͏nera͏tor for exploring diverse cultures",
      "tailored content se͏a͏rches͏",
      "͏ user͏-gene͏rated cont͏ent publication",
      "͏profile int͏e͏raction",
      "an͏d monetizati͏on opti͏ons ͏for͏ verified͏ users.͏"
    ],
    "caseStudyHref": null,
    "rating": 4.2,
    "reviewCount": 6,
    "heroImage": "/images/portfolio/screens/we-care-about-culture/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/we-care-about-culture/screen-1.png"
    ],
    "featureSectionTitle": "Website Features",
    "prototypeUrl": "https://xd.adobe.com/view/f46bd35e-2862-4aa6-81af-4f6ce284cd3e-a138/"
  },
  {
    "id": "21",
    "slug": "blooming-eq",
    "title": "Blooming EQ",
    "shortDesc": "A school well-being platform for students and teachers",
    "category": "AI & Automation",
    "image": "/images/portfolio/blooming-eq.png",
    "verticals": [
      "Education"
    ],
    "expertise": [
      "Discovery Service",
      "Mobile Development"
    ],
    "tags": [
      "AI",
      "Android",
      "iOS"
    ],
    "overview": "School days can be demanding for students and teachers alike. Blooming EQ gives both a space to pause, check in with themselves, and access emotional support during the day. Created for school environments, the platform brings together optional emotional check-ins, a supportive AI coach, and short classroom activities. Students can reflect on how they feel without being graded or scored, while teachers receive participation updates and alerts when someone may need attention. Individual emotional responses and private conversations remain outside teachers and school administrators views.",
    "description": "Blooming EQ brings student support, teacher well-being, and school administration into one connected platform. Its calm interface and guided interactions are designed to make emotional check-ins feel approachable and easy to fit into a school day. Students sign in using school-issued credentials, choose a preferred name and coach avatar, and complete a short, optional daily check-in. Based on their selections, the platform offers an activity from Blooming EQs approved resource library, such as a breathing exercise, grounding prompt, or brief reflection. Students can also skip the check-in and go straight to the AI coach. The coach provides non-clinical support using approved, age-appropriate content. Its role is clearly defined offer supportive guidance without diagnosing conditions, providing therapy, or giving medical advice. Teachers have a dedicated experience that shows daily participation, overall classroom emotional trends, and students who may need follow-up. They can also access five-minute classroom activities and use their own private check-in and coaching tools. School administrators manage student and teacher accounts, assignments, and alerts through a web panel. A separate platform administration area supports school onboarding and account oversight. When predefined attention indicators are triggered, designated staff receive an alert so they can follow their schools existing support procedures.",
    "features": [
      "Optional daily emotional check-ins",
      "AI coaching using approved content",
      "personalized coach avatars",
      "guided breathing and grounding activities",
      "teacher participation dashboards",
      "aggregated classroom well-being insights",
      "student attention alerts",
      "five-minute classroom activities"
    ],
    "caseStudyHref": null,
    "heroImage": "/images/portfolio/screens/blooming-eq/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/blooming-eq/screen-1.png",
      "/images/portfolio/screens/blooming-eq/screen-2.png",
      "/images/portfolio/screens/blooming-eq/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "22",
    "slug": "green-dma",
    "title": "Green DMA",
    "shortDesc": "Market Analytics",
    "category": "SaaS & Platforms",
    "image": "/images/portfolio/green-dma.png",
    "verticals": [
      "Business Services"
    ],
    "expertise": [
      "Web Development"
    ],
    "tags": [
      "MongoDB",
      "NodeJS"
    ],
    "overview": "Green D Market Analytics specializes in delivering actionable insights and comprehensive data tailored to the renewable chemicals industry. By focusing on environment-friendly chemical solutions, the company highlights innovations across the chemical supply chain, empowering businesses with knowledge for sustainable growth. Their mission is to address the critical gap in data availability for renewable chemicals, helping companies, investors, and government organizations make informed decisions. Through a state-of-the-art data dashboard, Green D Market Analytics provides real-time information on supply, demand, production, trade, and market trends, driving innovation and long-term investment opportunities in renewable chemistry for a greener future.",
    "description": "Green D Market Analytics is creating a cutting-edge Data Dashboard Platform that delivers critical insights into the renewable chemicals industry. With a focus on addressing the significant lack of data for environment-friendly chemicals, the platform provides comprehensive information on supply, demand, production processes, trade, and market dynamics. This solution empowers companies, investors, and government organizations with the tools needed to make informed long-term investment decisions. By showcasing innovations, tracking demand-supply trends, and analyzing challenges in the chemical supply chain, the platform fosters sustainable growth in the renewable chemistry sector. The ultimate goal is to support businesses in identifying opportunities, overcoming supply chain challenges, and staying ahead in a competitive market. Green D Market Analytics mission is to create a more transparent and sustainable future for the chemicals industry, ensuring stakeholders can make impactful decisions backed by reliable and real-time data.",
    "features": [
      "The Green D Market Analytics platform offers real-time data on supply",
      "demand",
      "production",
      "trade",
      "and innovations in renewable chemicals to drive informed decision-making"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/green-dma/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/green-dma/screen-1.png",
      "/images/portfolio/screens/green-dma/screen-2.png"
    ],
    "featureSectionTitle": "Website Features",
    "prototypeUrl": "https://www.figma.com/design/xhsBlFmIZmXQGdFbdWeUsl/GreenDMA-CLIENT?node-id=741-286&t=AIjsgfmg4eQhyiE7-0"
  },
  {
    "id": "23",
    "slug": "the-mall",
    "title": "The Mall",
    "shortDesc": "A fashion marketplace built around your style",
    "category": "Fintech & Commerce",
    "image": "/images/portfolio/the-mall.png",
    "verticals": [
      "Ecommerce",
      "Fashion & Lifestyle",
      "MarketPlaces",
      "Retail"
    ],
    "expertise": [
      "Discovery Service",
      "Mobile Development",
      "User Experience",
      "Web Development"
    ],
    "tags": [
      "AI"
    ],
    "overview": "The Mall is a fashion marketplace that brings boutique discovery, personalized shopping, and social interaction into one connected experience. It helps shoppers find products that reflect their style while giving brands the tools to reach relevant audiences and manage their online business. Designed to connect shoppers with boutiques across Canada, The Mall combines the inspiration of a social feed with the convenience of a multi-brand shopping platform. Users can discover collections, build outfits, share favorites, and purchase from multiple boutiques through a single checkout.",
    "description": "The Mall delivers a complete fashion commerce platform that connects a personalized shopper mobile app with a dedicated retailer web portal. Its AI-powered discovery experience uses style preferences, sizing information, and shopping interactions to tailor product recommendations, helping shoppers explore relevant brands and collections. The platform offers shoppable photo and video content, boutique storefronts, a digital closet, an interactive outfit builder, and a unified multi-vendor checkout. Social features allow shoppers to follow friends, exchange product recommendations, and send gifts from wishlists, while an order calendar brings delivery updates and gifting reminders into one place. For retailers, The Mall provides inventory management, order fulfillment, content publishing, customer communication, and sales analytics. Stripe Connect supports retailer payouts, while administrative tools enable content moderation, promotional campaigns, boutique curation, and financial oversight. By bringing discovery, community, and commerce together, The Mall creates a connected shopping journey for customers and a centralized business workspace for brands.",
    "features": [
      "AI-powered product recommendations",
      "personalized style onboarding",
      "boutique discovery",
      "shoppable photos and videos",
      "product search and filters",
      "unified multi-vendor checkout",
      "digital wardrobes",
      "interactive outfit building"
    ],
    "caseStudyHref": null,
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/the-mall/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/the-mall/screen-1.png",
      "/images/portfolio/screens/the-mall/screen-2.png",
      "/images/portfolio/screens/the-mall/screen-3.png",
      "/images/portfolio/screens/the-mall/screen-4.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  },
  {
    "id": "24",
    "slug": "believers-church-medical-college-hospital",
    "title": "Believers Church Medical College Hospital",
    "shortDesc": "Integrated Digital Healthcare Platform",
    "category": "SaaS & Platforms",
    "image": "/images/portfolio/believers-church-medical-college-hospital.png",
    "verticals": [
      "Healthcare"
    ],
    "expertise": [
      "Artificial Intelligence",
      "Cloud Services",
      "Web Development"
    ],
    "tags": [
      "AI Agent",
      "NextJs",
      "React Native"
    ],
    "overview": "Believers Church Medical College Hospital is a leading healthcare institution dedicated to delivering compassionate, high-quality medical care through advanced clinical expertise and patient-centred services. To strengthen its digital presence, BCMCH developed a modern web platform that provides patients, caregivers, and visitors with seamless access to healthcare services and essential hospital information. The platform streamlines the patient journey by enabling users to find doctors, explore specialties, book appointments, access health packages, make donations, and connect with dedicated International Patient Services, offering comprehensive guidance and support for patients travelling from across the globe. Beyond patient care, the website serves as a central hub for research, medical education, careers, hospital news, events, and community initiatives. Powered by multilingual capabilities, an AI-enabled Health Buddy, and a robust content management system, the platform delivers a secure, scalable, and future-ready digital experience while enabling administrators to efficiently manage doctors, departments, content, and patient enquiries.",
    "description": "Believers Church Medical College Hospital is a comprehensive healthcare web platform developed to enhance patient engagement and streamline hospital operations through a unified digital experience. The platform enables users to easily discover doctors, explore specialties and medical services, book appointments, access health packages, connect with international patient services, and make secure online donations. It also provides valuable health resources through medical blogs, research publications, patient stories, events, and educational content, creating a reliable source of healthcare information for patients and visitors alike. An AI-powered Health Buddy assists users in navigating the website and accessing relevant services, while multilingual support ensures greater accessibility for both domestic and international audiences. The solution is supported by a powerful administration portal that allows hospital staff to manage doctors, departments, careers, research, donations, events, health packages, enquiries, and all website content through an intuitive interface without requiring developer assistance. Designed with scalability, security, and performance at its core, BCMCH delivers a future-ready digital platform that strengthens patient care, improves operational efficiency, and supports the hospitals long-term vision of delivering world-class healthcare services.",
    "features": [
      "AI Assistant",
      "Doctor discovery",
      "Appointment booking",
      "Department & specialty management",
      "International patient services",
      "Health package registration",
      "Online donations",
      "Telemedicine support"
    ],
    "caseStudyHref": "/work/bcmch",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/believers-church-medical-college-hospital/hero.png",
    "galleryMode": "desktop",
    "galleryImages": [
      "/images/portfolio/screens/believers-church-medical-college-hospital/screen-1.png",
      "/images/portfolio/screens/believers-church-medical-college-hospital/screen-2.png"
    ],
    "featureSectionTitle": "Website Features"
  },
  {
    "id": "25",
    "slug": "mazeflower",
    "title": "MazeFlower",
    "shortDesc": "Music Streaming, Social Commerce Ecosystem",
    "category": "Social & Consumer",
    "image": "/images/portfolio/mazeflower.png",
    "verticals": [
      "Ecommerce",
      "Media & Entertainment",
      "Social Networking"
    ],
    "expertise": [
      "API Development",
      "Cloud Services",
      "Discovery Service",
      "Full stack engineering",
      "Mobile Development"
    ],
    "tags": [
      "Android",
      "AWS",
      "Express.js",
      "iOS",
      "MERN",
      "MongoDB",
      "NextJs",
      "NodeJS",
      "React Native",
      "REST APIs"
    ],
    "overview": "Introducing MazeFlower, a next-generation music ecosystem where streaming, social engagement, and digital commerce exist as one seamless experience. Crafted to bring artists and fans closer than ever before, MazeFlower extends beyond music streaming by creating a space where music is discovered, stories are shared, communities are built, and creativity evolves into meaningful opportunities. Artists can release and manage their music, gain valuable audience insights, curate immersive listening experiences through Mixtapes and Anthologies, connect directly with fans, and collaborate with trusted merchandise partners to extend their creative identity beyond the music. Fans can discover new artists, build personalised collections, engage with the creators they admire, and purchase exclusive merchandise inspired by the songs they love all within a single, unified platform. Powered by dedicated applications for artists, vendors, and administrators, MazeFlower delivers a secure, scalable, and thoughtfully designed ecosystem that reimagines how music is experienced, shared, and celebrated.",
    "description": "MazeFlower delivers a unified music ecosystem that seamlessly blends music streaming, creator engagement, community interaction, and digital commerce into a single connected platform. The solution empowers artists to publish and manage releases, understand audience behaviour through advanced insights, collaborate with merchandise partners, and build meaningful relationships with their fans. Listeners can discover music, curate personalised listening experiences, interact with artists, and purchase exclusive merchandise inspired by the music they love. Supported by dedicated applications for listeners, artists, merchandise vendors, and administrators, MazeFlower provides a secure, scalable, and intelligent ecosystem designed to elevate every stage of the music journey.",
    "features": [
      "Music streaming",
      "Creator tools",
      "Personalized listening experiences",
      "Fan engagement",
      "Merchandise collaborations",
      "Vendor management",
      "Analytics and insights",
      "Integrated commerce"
    ],
    "caseStudyHref": "/work/mazeflower",
    "rating": 5,
    "reviewCount": 1,
    "heroImage": "/images/portfolio/screens/mazeflower/hero.png",
    "galleryMode": "mobile",
    "galleryImages": [
      "/images/portfolio/screens/mazeflower/screen-1.png",
      "/images/portfolio/screens/mazeflower/screen-2.png",
      "/images/portfolio/screens/mazeflower/screen-3.png"
    ],
    "featureSectionTitle": "Mobile App Features"
  }
];
