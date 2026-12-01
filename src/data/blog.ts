export interface BlogArticle {
  id: string;
  date: string;
  category: string;
  title: string;
  description: string;
  image: string;
  aspectRatioClass: string;
  href: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-01",
    date: "NOV 18, 2026",
    category: "AI & ENGINEERING",
    title: "Making Enterprise AI Practical & Reachable",
    description:
      "Connecting practical AI workflows and private company data into everyday software.",
    image: "/images/blog1.png",
    aspectRatioClass: "aspect-square",
    href: "#article-01",
  },
  {
    id: "blog-02",
    date: "NOV 04, 2026",
    category: "PRODUCT DESIGN",
    title: "Designing Clean Interfaces That Scale Naturally",
    description: "Modular UI systems and user flows built to grow smoothly with your product.",
    image: "/images/blog2.png",
    aspectRatioClass: "aspect-[0.72/1]",
    href: "#article-02",
  },
  {
    id: "blog-03",
    date: "OCT 19, 2026",
    category: "PERFORMANCE",
    title: "Engineering Fast Apps Built for Peak Traffic",
    description: "Optimized APIs, caching, and agile sprints for fast load times.",
    image: "/images/blog3.png",
    aspectRatioClass: "aspect-square",
    href: "#article-03",
  },
  {
    id: "blog-04",
    date: "OCT 02, 2026",
    category: "SECURITY & QA",
    title: "24/7 Monitoring & Security Across Every Release",
    description: "Automated QA, uptime monitoring, and strict security safeguards.",
    image: "/images/blog4.png",
    aspectRatioClass: "aspect-[0.75/1]",
    href: "#article-04",
  },
];

