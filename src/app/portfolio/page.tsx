import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { PortfolioPageView } from "@/components/portfolio/PortfolioPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Portfolio | Web, Mobile & AI Software Projects — Armia Systems",
  description:
    "Explore selected client projects engineered by Armia Systems since 2003 across AI & automation, fintech, healthcare, e-commerce marketplaces, and mobile apps.",
  keywords: [
    "Armia Systems Portfolio",
    "Software Development Portfolio Chicago",
    "AI Software Projects",
    "Mobile App Portfolio",
    "Custom SaaS Portfolio",
  ],
};

export default function PortfolioPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <PortfolioPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
