export type JobDepartment =
  | "All"
  | "Engineering & AI"
  | "Cloud & Linux"
  | "QA & Automation"
  | "Growth & BD";

export type JobRegion = "All" | "India" | "USA";

export interface JobOpening {
  id: string;
  title: string;
  department: Exclude<JobDepartment, "All">;
  region: Exclude<JobRegion, "All">;
  location: string;
  experience: string;
  qualification: string;
  compensation: string;
  postedDate: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export interface CulturePillar {
  num: string;
  title: string;
  description: string;
  iconKey: "team" | "learning" | "craft" | "play" | "celebrate";
}

export interface EmployeeBenefit {
  id: string;
  title: string;
  highlight: string;
  description: string;
  iconKey:
    | "calendar"
    | "heart"
    | "shield"
    | "graduation"
    | "trending"
    | "award"
    | "users"
    | "file"
    | "medshield";
}

export const CAREERS_HERO = {
  eyebrow: "GREAT PLACE TO WORK® CERTIFIED",
  headlineTop: "Invest in a rewarding",
  headlineAccent: "career at Armia.",
  summary:
    "Join our fast-growing engineering, cloud infrastructure, AI, QA, and business teams across Infopark Kochi (India) and Deerfield, Illinois (Chicagoland, USA). Work directly with modern stacks, experienced mentors, and global clients.",
  stats: [
    { value: "KOCHI & USA", label: "INFOPARK INDIA • DEERFIELD, IL" },
    { value: "GREAT PLACE", label: "CERTIFIED PEOPLE-FIRST WORKPLACE" },
    { value: "09 OPEN ROLES", label: "ENGINEERING • CLOUD • QA • GROWTH" },
  ],
};

export const JOB_REGIONS: { id: JobRegion; label: string }[] = [
  { id: "All", label: "All Locations" },
  { id: "India", label: "India • Kochi" },
  { id: "USA", label: "USA • Illinois" },
];

export const JOB_DEPARTMENTS: JobDepartment[] = [
  "All",
  "Engineering & AI",
  "Cloud & Linux",
  "QA & Automation",
  "Growth & BD",
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "linux-systems-engineer",
    title: "Linux Systems Engineer",
    department: "Cloud & Linux",
    region: "India",
    location: "Kochi, Infopark",
    experience: "2 to 4 Years",
    qualification: "Any Graduate",
    compensation: "As per industry standards",
    postedDate: "16 Nov 2026",
    employmentType: "Full-Time",
    summary:
      "Armia Systems Pvt Ltd @ Infopark Kochi is looking for a proactive and dedicated Linux Systems Engineer to join our 24/7 infrastructure management team.",
    responsibilities: [
      "Provide proactive Linux server maintenance, security audits, and patch management across RHEL, CentOS, AlmaLinux, Ubuntu, and Debian.",
      "Handle all cPanel/WHM services, scripts, log diagnostics, Apache and Nginx tuning, and PHP/MySQL/Exim troubleshooting.",
      "Work with virtualization technologies (KVM, VMware, Proxmox) and cloud platforms (AWS, GCP, DigitalOcean) for VM provisioning.",
      "Execute seamless website, server, and VPS migrations across hosting control panels along with spam mitigation and Apache/PHP compilations.",
      "Monitor server performance via Zabbix and Icinga while delivering retail and enterprise technical support across client channels.",
    ],
    skills: [
      "Core Linux & Hosting Concepts",
      "RHEL / AlmaLinux / Ubuntu / Debian",
      "cPanel & Hosting Control Panels",
      "Apache & Nginx",
      "MySQL / PHP / Exim",
      "KVM / VMware / Proxmox",
      "AWS / GCP / DigitalOcean",
      "Zabbix & Icinga",
      "Security Audits & Patching",
      "Written English Communication",
    ],
  },
  {
    id: "senior-linux-systems-engineer",
    title: "Senior Linux Systems Engineer",
    department: "Cloud & Linux",
    region: "India",
    location: "Kochi, Infopark (Cochin)",
    experience: "5+ Years",
    qualification: "Any Graduate or Post Graduate",
    compensation: "As per industry standards",
    postedDate: "16 Nov 2026",
    employmentType: "Full-Time",
    summary:
      "Armia Systems Pvt Ltd @ Infopark Kochi is looking for an experienced Senior Linux Systems Engineer to own NOC security monitoring, server hardening, and enterprise DevOps execution.",
    responsibilities: [
      "Provide proactive Linux server maintenance, kernel tweaking, and advanced security hardening.",
      "Monitor NOC for security and performance across retail and enterprise hosting customers.",
      "Plan and architect cloud servers anticipating customer resource utilization and workload growth.",
      "Execute complex DevOps workflows effectively for enterprise client infrastructure.",
      "Troubleshoot bare-metal Linux servers, Apache/Nginx webservers, mail servers, and hosting control panels.",
    ],
    skills: [
      "Bare-Metal Linux Servers",
      "Server Tweaking & Hardening",
      "Enterprise DevOps",
      "NOC Monitoring",
      "OpenVZ / Xen / KVM",
      "VMware / AWS / Google Cloud",
      "Hosting Control Panels",
      "Apache & Nginx",
      "Mail Servers",
      "Written English Communication",
    ],
  },
  {
    id: "junior-business-development-trainee",
    title: "Junior Business Development Trainee",
    department: "Growth & BD",
    region: "India",
    location: "Kochi, Infopark",
    experience: "6 Months",
    qualification: "MBA, BBA, BA or Equivalent",
    compensation: "₹15,000 – ₹20,000 / mo",
    postedDate: "26 Oct 2026",
    employmentType: "Trainee / Full-Time",
    summary:
      "Armia Systems Pvt Ltd @ Infopark Kochi invites Junior Business Development Trainees to support market research, lead qualification, client outreach, and HubSpot CRM operations.",
    responsibilities: [
      "Conduct market research to identify potential clients, industries, and trends across LinkedIn, F6S, Founderlist, Indiehackers, and Reddit.",
      "Compile and maintain accurate databases of prospective clients and update HubSpot CRM pipelines.",
      "Generate and qualify leads through cold calling, email campaigns, LinkedIn, and networking events.",
      "Schedule discovery meetings and follow up on inbound/outbound prospects by phone, email, and social channels.",
      "Adhere to structured BD workflows and prepare weekly and monthly business development reports.",
    ],
    skills: [
      "Excellent Written & Verbal English",
      "Market & Startup Research",
      "HubSpot CRM",
      "Cold Calling & Email Outreach",
      "Lead Qualification",
      "Online Business Fundamentals",
    ],
  },
  {
    id: "react-native-developer",
    title: "React Native Developer",
    department: "Engineering & AI",
    region: "India",
    location: "Kochi, Infopark",
    experience: "2 to 4 Years",
    qualification: "B.Tech / BCA / MCA / M.Sc CS",
    compensation: "As per industry standards",
    postedDate: "05 Oct 2026",
    employmentType: "Full-Time (Immediate Joiners Preferred)",
    summary:
      "Armia Systems Pvt Ltd @ Infopark Kochi is inviting experienced React Native engineers to craft innovative cross-platform mobile apps alongside technical and industry specialists.",
    responsibilities: [
      "Develop and maintain cross-platform iOS and Android applications using React Native.",
      "Translate UI/UX designs into high-quality, reusable JavaScript/TypeScript components and integrate REST/JSON APIs.",
      "Optimize app performance, debug crashes, integrate native iOS/Android modules, and implement Firebase push notifications.",
      "Publish and maintain production mobile releases on Google Play Store and Apple App Store (2+ shipped store apps expected).",
      "Participate actively in Agile sprint reviews, code reviews, and modern AI-assisted development workflows.",
    ],
    skills: [
      "React Native (2+ yrs) & React.js",
      "JavaScript ES6+ & TypeScript / Flow",
      "AI Coding Agents (Cursor / Codex / Claude)",
      "Redux / MobX",
      "Native iOS & Android Modules",
      "REST APIs & JSON",
      "Firebase Push Notifications",
      "App Store & Play Store Publishing",
      "Agile / Scrum",
    ],
  },
  {
    id: "digital-marketing-analyst",
    title: "Digital Marketing Analyst",
    department: "Growth & BD",
    region: "India",
    location: "Kochi, Infopark",
    experience: "3 to 4 Years",
    qualification: "MCA / BCA / B.Sc / BBA / MBA",
    compensation: "As per industry standards",
    postedDate: "08 Sep 2026",
    employmentType: "Full-Time",
    summary:
      "Drive B2B organic growth across U.S. markets through technical SEO, Answer Engine Optimization (AEO), branding, editorial content, and analytics-backed digital campaigns.",
    responsibilities: [
      "Grow inbound B2B traffic from U.S. markets for Armia brands through on-page & off-page SEO and Answer Engine Optimization (AEO).",
      "Research and write website content, technical blogs, newsletters, and guest articles tailored to startup and enterprise readers.",
      "Manage brand social media channels and execute data-driven marketing initiatives.",
      "Monitor and improve search engine rankings, answer engine visibility, and conversion metrics using analytics tools.",
      "Apply generative AI tools for channel research and explore video creation/editing workflows for brand growth.",
    ],
    skills: [
      "On-Page & Off-Page SEO",
      "Answer Engine Optimization (AEO)",
      "Google Analytics & Search Console",
      "Google Tag Manager",
      "International B2B Copywriting",
      "Generative AI Marketing Research",
      "Web / Mobile / Startup Ecosystem",
      "Video Generation & Editing",
    ],
  },
  {
    id: "senior-automation-test-engineer",
    title: "Senior Automation Test Engineer",
    department: "QA & Automation",
    region: "India",
    location: "Kochi, Infopark Phase 2",
    experience: "5+ Years",
    qualification: "Bachelor's / Master's in CS, IT, or Engineering",
    compensation: "As per industry standards",
    postedDate: "07 Sep 2026",
    employmentType: "Full-Time",
    summary:
      "Lead our shift from manual QA to an automation-first, CI/CD-integrated, AI-assisted quality engineering practice owning test design, automation architecture, and release quality gates.",
    responsibilities: [
      "Own end-to-end automation testing across unit, API, integration, UI, regression, smoke, and performance levels—defining what to automate vs. keep manual.",
      "Design and maintain scalable automation frameworks (Playwright, Selenium, Cypress) and API/DB contract tests (REST, JSON/XML, SQL).",
      "Integrate automated suites and release quality gates into CI/CD pipelines (Jenkins, GitHub Actions, GitLab CI, Azure DevOps, Docker).",
      "Evaluate and introduce practical AI-assisted testing: test generation, self-healing locators, and LLM-based failure root-cause analysis.",
      "Define and track QA metrics (automation coverage, defect escape rate, flaky test %) while mentoring QA engineers and setting coding standards.",
    ],
    skills: [
      "Playwright / Selenium / Cypress",
      "Java / Python / TypeScript / C#",
      "Postman & RestAssured API Testing",
      "Jenkins / GitHub Actions / GitLab CI",
      "AI-Assisted QA & LLM Workflows",
      "JMeter Performance Testing",
      "Appium Mobile Automation",
      "SQL / DB Validation",
      "Visual Regression & Parallel Runs",
      "QA Team Mentorship",
    ],
  },
  {
    id: "senior-business-development-executive",
    title: "Senior Business Development Executive",
    department: "Growth & BD",
    region: "India",
    location: "Cochin (Infopark Kochi)",
    experience: "3 to 5 Years",
    qualification: "Graduates / Post Graduates / MBA",
    compensation: "As per industry standards",
    postedDate: "14 Apr 2026",
    employmentType: "Full-Time",
    summary:
      "Armia Systems Pvt. Ltd. @ Kochi Infopark seeks a confident Senior BDE to own inbound and outbound sales pipelines—spanning digital product engineering, server support, and cloud hosting.",
    responsibilities: [
      "Conduct market research to spot target industries, emerging trends, and execute outbound campaigns via LinkedIn, email, events, and partner platforms.",
      "Manage and qualify inbound and outbound leads against business criteria, owning the full cycle from outreach through proposals, negotiations, and closing.",
      "Demonstrate strong fluency in web hosting, server support, server admin, and modern cloud infrastructure trends during client scoping calls.",
      "Maintain accurate CRM pipelines (HubSpot), prepare weekly/monthly sales forecasts for the Business Head, and mentor junior BDEs.",
    ],
    skills: [
      "B2B Software & Cloud Sales",
      "Server Support & Web Hosting Domain",
      "HubSpot CRM & Pipeline Reporting",
      "Inbound & Outbound Lead Generation",
      "Proposals & Deal Negotiation",
      "Client Presentations",
      "Mentoring Junior BDEs",
    ],
  },
  {
    id: "senior-aiml-lead-python",
    title: "Senior AI/ML Lead (Python)",
    department: "Engineering & AI",
    region: "India",
    location: "Kochi, Infopark",
    experience: "5+ Years",
    qualification: "BE / B.Tech / B.Sc / BCA / MCA / M.Sc (CS)",
    compensation: "As per industry standards",
    postedDate: "16 Mar 2026",
    employmentType: "Full-Time",
    summary:
      "Armia Systems Pvt Ltd @ Infopark Kochi is seeking an experienced Senior AI/ML Lead with strong Python expertise to architect ML pipelines, LLM integrations, and AI-powered MERN applications.",
    responsibilities: [
      "Lead the design, development, and production deployment of AI/ML models and Python machine learning pipelines.",
      "Integrate AI/ML capabilities with existing web platforms, REST backend services, and MERN-based applications.",
      "Mentor and guide junior developers and AI/ML engineers while conducting thorough code reviews, debugging, and performance optimization.",
      "Collaborate closely with project managers, backend engineers, data engineers, and QA teams to ship scalable, secure AI solutions.",
    ],
    skills: [
      "Python Engineering",
      "TensorFlow / PyTorch / Scikit-learn",
      "Generative AI & LLMs",
      "NLP & Computer Vision",
      "Pandas & NumPy",
      "MERN & REST API Integration",
      "AWS / Docker / CI/CD",
      "Agile / Scrum Leadership",
    ],
  },
  {
    id: "marketing-coordinator-usa",
    title: "Marketing Coordinator (USA)",
    department: "Growth & BD",
    region: "USA",
    location: "Deerfield, IL (USA)",
    experience: "1+ Year",
    qualification: "4-year college preferred (Min. 2-year college)",
    compensation: "DOE",
    postedDate: "15 Mar 2019",
    employmentType: "Part-Time (20 hrs/wk • Full-time option)",
    summary:
      "Armia Systems, Inc. (Deerfield, IL) seeks a Marketing Coordinator to sharpen brand messaging, lead generation, website copy, and Chicago startup community outreach.",
    responsibilities: [
      "Create and drive marketing initiatives, website copy, product messaging reviews, and social media strategy alongside web developers and designers.",
      "Support lead generation campaigns, refine print/event collateral (brochures, banners, apparel), and manage outreach/follow-up campaigns.",
      "Coordinate logistics for conferences, leadership forums, and Chicago startup ecosystem events.",
      "Start 20 hours/week at our Deerfield, Illinois office with a potential transition to a full-time role.",
    ],
    skills: [
      "Technical-to-Clear Copywriting",
      "B2B Brand & Product Messaging",
      "Social Media Strategy",
      "Event & Conference Outreach",
      "Internal & Vendor Communication",
      "Chicago Startup Ecosystem Familiarity",
    ],
  },
];

export const LIFE_AT_ARMIA = {
  eyebrow: "LIFE @ ARMIA",
  headline: "Five everyday factors behind our workplace culture.",
  intro:
    "Armia is a great place to work. We celebrate individual work ethic and attribute our shared success to five everyday factors.",
  photoCaption:
    "Infopark Kochi engineering squads collaborating closely with Chicago product leadership in a certified Great Place to Work® studio.",
  pillars: [
    {
      num: "01",
      title: "Team Armia",
      description:
        "The key to success at Armia is teamwork. Teams stay closer to customer needs, stay informed on emerging technology, and respond quickly—generating higher input, stronger decisions, and shared ownership.",
      iconKey: "team",
    },
    {
      num: "02",
      title: "Always Learning",
      description:
        "Our employees are continuously learning and researching new solutions using modern technologies, backed by internal technology seminars led by experienced practitioners and industry speakers.",
      iconKey: "learning",
    },
    {
      num: "03",
      title: "Working Hard",
      description:
        "We love the work we do and the people we collaborate with—sharing genuine pride alongside clients every time a finished software product launches reliably.",
      iconKey: "craft",
    },
    {
      num: "04",
      title: "Playing Hard",
      description:
        "We incorporate fun into everyday work while staying focused on results that drive growth—balancing focused sprints with regular outings, games, and team parties.",
      iconKey: "play",
    },
    {
      num: "05",
      title: "Celebrations Unlimited",
      description:
        "We make a big deal out of every success, celebrating milestones and individual efforts big and small so teams compete fearlessly without fear of failure.",
      iconKey: "celebrate",
    },
  ] satisfies CulturePillar[],
};

// All 9 India employee benefits from official armia.com/careers_benefits.php
export const EMPLOYEE_BENEFITS: EmployeeBenefit[] = [
  {
    id: "health-insurance",
    title: "Health Insurance",
    highlight: "GROUP MEDICLAIM",
    description:
      "Strong emphasis on workplace well-being—including a comprehensive group Mediclaim policy alongside dedicated sick leaves.",
    iconKey: "heart",
  },
  {
    id: "time-off",
    title: "Time Off & Vacation",
    highlight: "34 PAID LEAVES / YEAR",
    description:
      "Eligible from joining date for 34 paid leaves yearly, plus paid leaves for examinations, marriage, maternity, paternity, or family bereavement, and discretionary unpaid leave.",
    iconKey: "calendar",
  },
  {
    id: "training-incentive",
    title: "Training Incentive",
    highlight: "SPONSORED LEARNING",
    description:
      "Encouraged to keep sharpening technical skills—combining on-the-job growth with company-sponsored external training based on performance and experience.",
    iconKey: "graduation",
  },
  {
    id: "performance-reviews",
    title: "Performance Reviews & Fast Growth",
    highlight: "MERIT PROGRESSION",
    description:
      "Periodic performance reviews directly drive compensation increments and accelerate career advancement in shorter time spans.",
    iconKey: "trending",
  },
  {
    id: "employee-referral",
    title: "Employee Reference & Benefits",
    highlight: "REFERRAL BONUS",
    description:
      "Associates receive a monetary referral bonus whenever referred candidates join Armia and complete three months of service.",
    iconKey: "users",
  },
  {
    id: "provident-fund",
    title: "Provident Fund",
    highlight: "UP TO 12% MATCH",
    description:
      "Employer Provident Fund contribution matching the employee's contribution up to 12% of base salary.",
    iconKey: "shield",
  },
  {
    id: "esi",
    title: "ESI (Employee State Insurance)",
    highlight: "STATUTORY COVERAGE",
    description:
      "Comprehensive statutory Employee State Insurance (ESI) protection provided to eligible employees.",
    iconKey: "medshield",
  },
  {
    id: "reward-schemes",
    title: "Reward Schemes",
    highlight: "RECOGNITION AWARDS",
    description:
      "Spot Awards, Special Contribution Awards, and Outstanding Awards celebrating various levels of execution excellence.",
    iconKey: "award",
  },
  {
    id: "tds-assistance",
    title: "TDS & Filing Assistance",
    highlight: "TAX CLARITY",
    description:
      "Salary credited transparently after tax deduction at source (TDS), paired with practical filing assistance.",
    iconKey: "file",
  },
];

export const CAREERS_CTA = {
  eyebrow: "UPLOAD RESUME • KOCHI & CHICAGO",
  headline: "Don't see your exact role listed?",
  summary:
    "Forward your resume directly with your target position name for confidential review. Supports .doc, .docx, and .pdf resumes.",
  email: "jobs@armia.com",
};
