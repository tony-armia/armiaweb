import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { PortfolioDetailView } from "@/components/portfolio/PortfolioDetailView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  if (!item) {
    return {
      title: "Project Not Found | Armia Systems",
    };
  }

  return {
    title: `${item.title} — ${item.shortDesc} | Armia Portfolio`,
    description: item.overview.slice(0, 160),
    keywords: [item.title, ...item.verticals, ...item.tags, "Armia Portfolio"],
  };
}

export default async function PortfolioProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PORTFOLIO_ITEMS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const item = PORTFOLIO_ITEMS[idx];
  const prevItem =
    PORTFOLIO_ITEMS[(idx - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length];
  const nextItem = PORTFOLIO_ITEMS[(idx + 1) % PORTFOLIO_ITEMS.length];

  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <PortfolioDetailView
            item={item}
            prevItem={prevItem}
            nextItem={nextItem}
          />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
