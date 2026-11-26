import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { ProductsPageView } from "@/components/products/ProductsPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Products, AI Agents & White-Label SaaS Platforms | Armia Systems",
  description:
    "Explore Armia Systems' suite of proprietary AI agents, iScripts multi-vendor marketplaces, LocoLogic last-mile logistics ERP, CloudManager IaaS monitoring, and developer SDKs.",
  keywords: [
    "Armia Systems Products",
    "iScripts",
    "MultiCart",
    "LocoLogic",
    "CloudManager",
    "Startup Idea Validator",
    "Startup Blueprint Maker",
    "White-Label SaaS Platforms",
    "Marketplace Software",
    "Chicago Software Product Development",
  ],
};

export default function ProductsPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          {/* Global Header */}
          <Header />

          {/* Revamped Products & Platforms Showcase */}
          <ProductsPageView />

          {/* Global Footer & Direct Technical Consultation */}
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
