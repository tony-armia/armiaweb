import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { CompanyPageView } from "@/components/company/CompanyPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Company Overview | Armia Systems Inc, Chicago & Kochi",
  description:
    "Founded in 2003 in the Chicago metro area with an engineering hub in Infopark Kochi, Armia Systems builds custom web, mobile, AI, SaaS products (iScripts), and 24/7 SupportPRO cloud operations.",
  keywords: [
    "Armia Systems",
    "Armia Systems Chicago",
    "Company Overview",
    "iScripts",
    "SupportPRO",
    "ISO 9001 Software Company",
    "Custom Software Development Kochi",
  ],
};

export default function CompanyPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <CompanyPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
