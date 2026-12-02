export type JobDepartment =
  | "All"
  | "Engineering & AI"
  | "Cloud & Linux"
  | "QA & Automation"
  | "Growth & BD";

export interface JobOpening {
  id: string;
  title: string;
  department: Exclude<JobDepartment, "All">;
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
    | "file";
}

export const CAREERS_HERO = {
  eyebrow: "GREAT PLACE TO WORK® CERTIFIED",
  headlineTop: "Invest in a career,",
  headlineAccent: "built with purpose.",
  summary:
    "Join our fast-growing engineering, cloud infrastructure, AI, and product teams at Infopark Kochi alongside our U.S. leadership in Chicago. Work directly with modern stacks, senior mentors, and global clients.",
  stats: [
    { value: "INFOPARK KOCHI", label: "PRIMARY ENGINEERING CAMPUS • INDIA" },
    { value: "GREAT PLACE", label: "CERTIFIED PEOPLE-FIRST WORKPLACE" },
    { value: "08 OPEN ROLES", label: "ENGINEERING • CLOUD • QA • GROWTH" },
  ],
};

export const JOB_DEPARTMENTS: JobDepartment[] = [
  "All",
  "Engineering & AI",
  "Cloud & Linux",
  "QA & Automation",
  "Growth & BD",
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "senior-aiml-lead-python",
    title: "Senior AI/ML Lead (Python)",
    department: "Engineering & AI",
    location: "Infopark, Kochi",
    experience: "5+ Years",
    qualification: "BE / B.Tech / B.Sc / BCA / MCA / M.Sc (CS)",
    compensation: "Industry Standard",
    postedDate: "16 Mar 2026",
    employmentType: "Full-Time",
    summary:
      "Lead the architecture, model engineering, and production deployment of intelligent applications, LLMs, and ML pipelines integrated into web and MERN systems.",
    responsibilities: [
      "Lead the design, development, and production deployment of AI/ML models.",
      "Build and maintain Python machine learning pipelines and data-driven services.",
      "Integrate AI/ML capabilities into MERN web applications and REST backend APIs.",
      "Mentor junior developers and AI/ML engineers while driving code reviews and optimization.",
      "Collaborate across product managers, backend, data, and QA teams for scalable delivery.",
    ],
    skills: [
      "Python",
      "PyTorch / TensorFlow",
      "LLMs & GenAI",
      "NLP / Computer Vision",
      "Pandas & NumPy",
      "REST APIs & MERN",
      "AWS & Docker CI/CD",
    ],
  },
  {
    id: "react-native-developer",
    title: "React Native Developer",
    department: "Engineering & AI",
    location: "Infopark, Kochi",
    experience: "2–4 Years",
    qualification: "B.Tech / BCA / MCA / M.Sc (CS)",
    compensation: "Industry Standard",
    postedDate: "05 Oct 2026",
    employmentType: "Full-Time",
    summary:
      "Build high-performance cross-platform iOS and Android apps, translate UI/UX systems into reusable components, and ship polished releases to both stores.",
    responsibilities: [
      "Develop and maintain cross-platform mobile applications with React Native.",
      "Translate UI/UX designs into clean, reusable TypeScript and JavaScript modules.",
      "Integrate RESTful APIs, native iOS/Android modules, and Firebase push notifications.",
      "Optimize app responsiveness, debug crash reports, and publish builds to App Store & Google Play.",
    ],
    skills: [
      "React Native",
      "TypeScript / ES6+",
      "Redux / MobX",
      "Native iOS & Android",
      "Firebase Push",
      "App Store & Play Release",
      "AI Coding Workflows",
    ],
  },
  {
    id: "senior-automation-test-engineer",
    title: "Senior Automation Test Engineer",
    department: "QA & Automation",
    location: "Infopark Phase 2, Kochi",
    experience: "5+ Years",
    qualification: "Bachelor's / Master's in CS, IT, or Engineering",
    compensation: "Industry Standard",
    postedDate: "07 Sep 2026",
    employmentType: "Full-Time",
    summary:
      "Spearhead our shift to an automation-first, CI/CD-integrated, AI-assisted quality engineering practice covering UI, API, performance, and release quality gates.",
    responsibilities: [
      "Architect and maintain scalable test automation frameworks across UI, API, integration, and regression.",
      "Integrate automated test suites and blocking quality gates into GitHub Actions, Jenkins, or GitLab CI.",
      "Introduce practical AI-assisted testing, self-healing locators, and automated root-cause analysis.",
      "Track automation coverage, defect escape rate, and flaky-test metrics while mentoring QA engineers.",
    ],
    skills: [
      "Playwright / Cypress / Selenium",
      "TypeScript / Python / Java",
      "Postman & RestAssured",
      "CI/CD Quality Gates",
      "JMeter & Appium",
      "SQL Validation",
      "AI-Assisted QA",
    ],
  },
  {
    id: "senior-linux-systems-engineer",
    title: "Senior Linux Systems Engineer",
    department: "Cloud & Linux",
    location: "Infopark, Kochi",
    experience: "5+ Years",
    qualification: "Any Graduate or Post Graduate",
    compensation: "Industry Standard",
    postedDate: "16 Nov 2026",
    employmentType: "Full-Time",
    summary:
      "Own NOC monitoring, server hardening, DevOps automation, and multi-cloud infrastructure planning for retail and enterprise hosting environments.",
    responsibilities: [
      "Provide proactive Linux server maintenance, kernel tuning, security hardening, and NOC monitoring.",
      "Architect and provision cloud workloads across AWS, Google Cloud, VMware, and KVM virtualization.",
      "Execute enterprise DevOps workflows and complex Apache, Nginx, and mail server troubleshooting.",
      "Deliver L3/enterprise server support with strong written English communication.",
    ],
    skills: [
      "Bare-Metal & Cloud Linux",
      "AWS / GCP / VMware / KVM",
      "cPanel & Control Panels",
      "Apache & Nginx",
      "Mail Servers & Security",
      "DevOps & NOC Ops",
    ],
  },
  {
    id: "linux-systems-engineer",
    title: "Linux Systems Engineer",
    department: "Cloud & Linux",
    location: "Infopark, Kochi",
    experience: "2–4 Years",
    qualification: "Any Graduate",
    compensation: "Industry Standard",
    postedDate: "16 Nov 2026",
    employmentType: "Full-Time",
    summary:
      "Join our 24/7 infrastructure management team handling cPanel debugging, zero-downtime server migrations, virtualization provisioning, and Zabbix/Icinga monitoring.",
    responsibilities: [
      "Administer RHEL, AlmaLinux, CentOS, Ubuntu, and Debian servers with proactive patching and security audits.",
      "Handle cPanel services, Apache/Nginx tuning, PHP/MySQL/Exim debugging, and spam mitigation.",
      "Perform seamless website, VPS, and server migrations alongside KVM, Proxmox, and AWS provisioning.",
      "Monitor server health via Zabbix and Icinga while supporting global retail and enterprise clients.",
    ],
    skills: [
      "RHEL / AlmaLinux / Ubuntu",
      "cPanel & WHM",
      "Apache / Nginx / PHP",
      "MySQL & Exim",
      "KVM / Proxmox / DigitalOcean",
      "Zabbix & Icinga",
    ],
  },
  {
    id: "senior-business-development-executive",
    title: "Senior Business Development Executive",
    department: "Growth & BD",
    location: "Infopark, Kochi",
    experience: "3–5 Years",
    qualification: "Graduate / Post Graduate / MBA",
    compensation: "Industry Standard",
    postedDate: "14 Apr 2026",
    employmentType: "Full-Time",
    summary:
      "Own end-to-end B2B pipeline execution—from outbound research and inbound qualification to client demos and deal closure for digital product engineering.",
    responsibilities: [
      "Execute outbound lead generation via LinkedIn, email outreach, and targeted market research.",
      "Qualify inbound and outbound prospects, run solution presentations, and manage negotiations to close.",
      "Maintain accurate deal pipelines and weekly/monthly revenue forecasts in HubSpot CRM.",
      "Mentor junior business development associates and coordinate proposals with engineering leads.",
    ],
    skills: [
      "B2B Software & Cloud Sales",
      "HubSpot CRM",
      "Inbound & Outbound Pipeline",
      "Client Presentations",
      "Hosting & SaaS Domain",
      "Negotiation",
    ],
  },
  {
    id: "digital-marketing-analyst",
    title: "Digital Marketing Analyst",
    department: "Growth & BD",
    location: "Infopark, Kochi",
    experience: "3–4 Years",
    qualification: "MCA / BCA / B.Sc / BBA / MBA",
    compensation: "Industry Standard",
    postedDate: "08 Sep 2026",
    employmentType: "Full-Time",
    summary:
      "Drive B2B organic growth across U.S. markets through technical SEO, Answer Engine Optimization (AEO), editorial content, and analytics-backed campaigns.",
    responsibilities: [
      "Grow inbound B2B traffic from U.S. markets through on-page/off-page SEO and AEO.",
      "Research and craft website copy, technical blogs, newsletters, and guest articles.",
      "Track search visibility, conversion funnels, and campaign ROI using GA4, Search Console, and GTM.",
      "Leverage generative AI tools for channel research and brand content amplification.",
    ],
    skills: [
      "Technical SEO & AEO",
      "GA4 & Search Console",
      "Google Tag Manager",
      "B2B Content Writing",
      "Social & Brand Growth",
      "GenAI Research",
    ],
  },
  {
    id: "junior-business-development-trainee",
    title: "Junior Business Development Trainee",
    department: "Growth & BD",
    location: "Infopark, Kochi",
    experience: "6 Months",
    qualification: "MBA / BBA / BA or Equivalent",
    compensation: "₹15,000 – ₹20,000 / mo",
    postedDate: "26 Oct 2026",
    employmentType: "Trainee / Full-Time",
    summary:
      "Kickstart a B2B tech sales career supporting market research, lead qualification, HubSpot CRM hygiene, and global founder outreach.",
    responsibilities: [
      "Conduct structured market research across LinkedIn, startup directories, and industry communities.",
      "Build and maintain verified prospect databases inside HubSpot CRM.",
      "Support outbound email/LinkedIn outreach, schedule discovery meetings, and prepare weekly BD reports.",
    ],
    skills: [
      "Written & Verbal English",
      "Market Research",
      "HubSpot CRM Basics",
      "Lead Qualification",
      "Tech & Startup Curiosity",
    ],
  },
];

export const LIFE_AT_ARMIA = {
  eyebrow: "LIFE @ ARMIA",
  headline: "Built on five everyday principles.",
  intro:
    "Great engineering happens in an environment where people feel supported, challenged to keep learning, and recognized for every milestone they deliver.",
  photoCaption:
    "Infopark Kochi engineering squads collaborating closely with Chicago product leadership in a certified Great Place to Work® studio.",
  pillars: [
    {
      num: "01",
      title: "Team Armia",
      description:
        "Tight-knit squads stay close to customer goals, respond quickly, and involve every engineer in architectural decisions.",
      iconKey: "team",
    },
    {
      num: "02",
      title: "Always Learning",
      description:
        "Continuous exploration of modern frameworks paired with internal tech seminars led by senior practitioners.",
      iconKey: "learning",
    },
    {
      num: "03",
      title: "Working Hard",
      description:
        "High ownership and shared craftsmanship—taking pride when clients launch dependable software into production.",
      iconKey: "craft",
    },
    {
      num: "04",
      title: "Playing Hard",
      description:
        "Regular team outings, studio games, and informal gatherings balanced naturally alongside focused sprint delivery.",
      iconKey: "play",
    },
    {
      num: "05",
      title: "Celebrations Unlimited",
      description:
        "Recognizing project launches, birthdays, work anniversaries, and everyday wins without fear of experimentation.",
      iconKey: "celebrate",
    },
  ] satisfies CulturePillar[],
};

export const EMPLOYEE_BENEFITS: EmployeeBenefit[] = [
  {
    id: "paid-leave",
    title: "34 Paid Leaves Yearly",
    highlight: "DAY-ONE ELIGIBILITY",
    description:
      "34 annual paid leaves from your joining date, plus dedicated marriage, maternity, paternity, exam, and family leaves.",
    iconKey: "calendar",
  },
  {
    id: "health-insurance",
    title: "Group Health & Mediclaim",
    highlight: "WELL-BEING FIRST",
    description:
      "Comprehensive group Mediclaim insurance policy alongside statutory Employee State Insurance (ESI) protection.",
    iconKey: "heart",
  },
  {
    id: "provident-fund",
    title: "12% Provident Fund Match",
    highlight: "RETIREMENT SAVINGS",
    description:
      "Employer Provident Fund contribution matching up to 12% of base salary to build long-term financial security.",
    iconKey: "shield",
  },
  {
    id: "training-sponsorship",
    title: "Sponsored Upskilling",
    highlight: "CAREER LEARNING",
    description:
      "External technical training and certification sponsorships backed by hands-on project exposure and mentoring.",
    iconKey: "graduation",
  },
  {
    id: "fast-growth",
    title: "Regular Performance Reviews",
    highlight: "MERIT PROGRESSION",
    description:
      "Structured periodic evaluations that reward delivery impact with timely compensation hikes and role growth.",
    iconKey: "trending",
  },
  {
    id: "reward-schemes",
    title: "Spot & Excellence Awards",
    highlight: "RECOGNITION",
    description:
      "Spot Awards, Special Contribution Awards, and Outstanding Performance honors celebrating exceptional execution.",
    iconKey: "award",
  },
  {
    id: "referral-bonus",
    title: "Employee Referral Incentives",
    highlight: "TALENT BONUS",
    description:
      "Monetary referral rewards when associates introduce peers who join Armia and complete three months of service.",
    iconKey: "users",
  },
  {
    id: "tds-assistance",
    title: "TDS & Tax Filing Support",
    highlight: "PAYROLL CLARITY",
    description:
      "Transparent monthly TDS payroll deductions paired with practical guidance during annual tax filing cycles.",
    iconKey: "file",
  },
];

export const CAREERS_CTA = {
  eyebrow: "OPEN TALENT POOL • KOCHI & CHICAGO",
  headline: "Don't see your exact role listed?",
  summary:
    "We consistently hire talented full-stack developers, Linux engineers, QA specialists, and U.S. technical leaders. Share your resume directly with our hiring team.",
  email: "jobs@armia.com",
};
