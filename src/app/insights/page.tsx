import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { InsightsPageView } from "@/components/insights/InsightsPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Insights & Engineering Blog | Armia Systems",
  description:
    "Engineering insights, marketplace architecture, SaaS strategies, logistics software lessons, and tech guides from Armia Systems.",
};

export default function InsightsPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <InsightsPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
