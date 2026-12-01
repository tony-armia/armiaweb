import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { TechnologyPageView } from "@/components/technology/TechnologyPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Web Technologies & Platforms | Armia Systems Inc",
  description:
    "Explore the web, mobile, database, AI/ML, e-commerce, and cloud technologies supported by Armia Systems—including PHP, React, Next.js, Node.js, Python, Flutter, AWS, and iScripts.",
  keywords: [
    "Web Technologies Armia Systems",
    "PHP Laravel Development",
    "React Next.js Node.js",
    "iOS Android Flutter",
    "AWS Azure Cloud DevOps",
    "iScripts Icarus Framework",
  ],
};

export default function TechnologyPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <TechnologyPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
