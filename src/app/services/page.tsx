import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { ServicesPageView } from "@/components/services/ServicesPageView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Software Development Services | Web, Mobile, AI & Cloud | Armia Systems",
  description:
    "Explore Armia Systems' enterprise software development services: mobile apps, web applications, dedicated engineering pods, e-commerce, AI & cloud, startup consulting, IoT, and 24/7 SupportPRO hosting ops.",
  keywords: [
    "Software Development Services",
    "PHP Web Programming",
    "Mobile Application Development",
    "Web Application Development",
    "Dedicated Development Teams",
    "Startup Consulting",
    "IoT Platform",
    "Web Hosting Support",
    "Armia Systems Chicago",
  ],
};

export default function ServicesPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <ServicesPageView />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
