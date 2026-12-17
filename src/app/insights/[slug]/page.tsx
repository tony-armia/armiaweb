import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { InsightDetailView } from "@/components/insights/InsightDetailView";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollProgressProvider } from "@/components/parallax/ScrollProgressProvider";
import { SmoothScrollProvider } from "@/components/parallax/SmoothScrollProvider";
import { BLOG_ARTICLES } from "@/data/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article Not Found | Armia Systems" };
  }

  return {
    title: `${article.title} | Armia Systems Insights`,
    description: article.description,
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = BLOG_ARTICLES.findIndex((a) => a.slug === slug);

  if (index === -1) {
    notFound();
  }

  const article = BLOG_ARTICLES[index];
  const prevArticle =
    BLOG_ARTICLES[(index - 1 + BLOG_ARTICLES.length) % BLOG_ARTICLES.length];
  const nextArticle = BLOG_ARTICLES[(index + 1) % BLOG_ARTICLES.length];

  return (
    <SmoothScrollProvider>
      <ScrollProgressProvider>
        <main
          className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-400"
          style={{ backgroundColor: "var(--background)" }}
        >
          <Header />
          <InsightDetailView
            article={article}
            prevArticle={prevArticle}
            nextArticle={nextArticle}
          />
          <FooterSection />
        </main>
      </ScrollProgressProvider>
    </SmoothScrollProvider>
  );
}
