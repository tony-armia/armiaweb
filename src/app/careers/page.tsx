import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { CareersPageView } from "@/components/careers/CareersPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Careers at Armia | Software Jobs in Infopark Kochi & Illinois",
  description:
    "Explore current software engineering, AI/ML, React Native, QA automation, Linux server administration, digital marketing, and business growth openings at Armia Systems in Infopark Kochi and Deerfield, Illinois.",
  keywords: [
    "Armia Systems Careers",
    "Infopark Kochi Software Jobs",
    "Senior AI ML Lead Kochi",
    "React Native Developer Kochi",
    "Linux Systems Engineer Kochi",
    "QA Automation Engineer Infopark",
  ],
};

export default function CareersPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <CareersPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
