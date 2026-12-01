"use client";

import React from "react";
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Eye,
  Layers,
  Server,
  ShoppingBag,
  Smartphone,
  Workflow,
} from "lucide-react";
import {
  siAndroid,
  siAngular,
  siApachecassandra,
  siApachehadoop,
  siBootstrap,
  siDocker,
  siDotnet,
  siDrupal,
  siFirebase,
  siFlutter,
  siGit,
  siGooglecloud,
  siGraphql,
  siHtml5,
  siKotlin,
  siKubernetes,
  siLinux,
  siMongodb,
  siMqtt,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siRubyonrails,
  siShopify,
  siStripe,
  siSwift,
  siTailwindcss,
  siTeradata,
  siTypescript,
  siWoo,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

interface BrandSpec {
  icon: SimpleIcon;
  tint?: string;
}

/** Brand SVG mappings keyed by stack pill label */
const BRAND_MAP: Record<string, BrandSpec> = {
  React: { icon: siReact, tint: "#38BDF8" },
  "React Native": { icon: siReact, tint: "#38BDF8" },
  "Next.js": { icon: siNextdotjs, tint: "#FFFFFF" },
  TypeScript: { icon: siTypescript, tint: "#3178C6" },
  Angular: { icon: siAngular, tint: "#EF4444" },
  Redux: { icon: siRedux, tint: "#A78BFA" },
  "HTML5 / CSS3": { icon: siHtml5, tint: "#F97316" },
  "HTML5 Mobile": { icon: siHtml5, tint: "#F97316" },
  "Tailwind CSS": { icon: siTailwindcss, tint: "#22D3EE" },
  Bootstrap: { icon: siBootstrap, tint: "#A78BFA" },
  "PHP / Laravel": { icon: siPhp, tint: "#8892BF" },
  "Node.js": { icon: siNodedotjs, tint: "#4ADE80" },
  Python: { icon: siPython, tint: "#60A5FA" },
  ".NET": { icon: siDotnet, tint: "#A78BFA" },
  "Ruby on Rails": { icon: siRubyonrails, tint: "#FB7185" },
  Java: { icon: siOpenjdk, tint: "#FB923C" },
  GraphQL: { icon: siGraphql, tint: "#F472B6" },
  "Swift (iOS)": { icon: siSwift, tint: "#F97316" },
  Kotlin: { icon: siKotlin, tint: "#A78BFA" },
  Android: { icon: siAndroid, tint: "#4ADE80" },
  Flutter: { icon: siFlutter, tint: "#38BDF8" },
  Firebase: { icon: siFirebase, tint: "#FBBF24" },
  MySQL: { icon: siMysql, tint: "#60A5FA" },
  PostgreSQL: { icon: siPostgresql, tint: "#60A5FA" },
  MongoDB: { icon: siMongodb, tint: "#4ADE80" },
  Redis: { icon: siRedis, tint: "#F87171" },
  Cassandra: { icon: siApachecassandra, tint: "#38BDF8" },
  Hadoop: { icon: siApachehadoop, tint: "#38BDF8" },
  Teradata: { icon: siTeradata, tint: "#FB923C" },
  "Google Cloud AI": { icon: siGooglecloud, tint: "#60A5FA" },
  "Google Cloud": { icon: siGooglecloud, tint: "#60A5FA" },
  "MQTT & IoT": { icon: siMqtt, tint: "#C084FC" },
  Docker: { icon: siDocker, tint: "#38BDF8" },
  Kubernetes: { icon: siKubernetes, tint: "#60A5FA" },
  "GitOps CI/CD": { icon: siGit, tint: "#FB923C" },
  "Linux Server": { icon: siLinux, tint: "#FACC15" },
  Shopify: { icon: siShopify, tint: "#86EFAC" },
  WooCommerce: { icon: siWoo, tint: "#C084FC" },
  Drupal: { icon: siDrupal, tint: "#38BDF8" },
  WordPress: { icon: siWordpress, tint: "#60A5FA" },
  Stripe: { icon: siStripe, tint: "#818CF8" },
};

const FALLBACK_MAP: Record<string, { Icon: React.ElementType; tint?: string }> = {
  "REST APIs": { Icon: Workflow, tint: "#38BDF8" },
  Oracle: { Icon: Database, tint: "#F87171" },
  "LLMs & NLP": { Icon: Bot, tint: "#F472B6" },
  "AWS ML": { Icon: Cloud, tint: "#FBBF24" },
  AWS: { Icon: Cloud, tint: "#FBBF24" },
  "Azure AI": { Icon: Cloud, tint: "#38BDF8" },
  "Microsoft Azure": { Icon: Cloud, tint: "#38BDF8" },
  "Core ML": { Icon: Smartphone, tint: "#F472B6" },
  "Computer Vision": { Icon: Eye, tint: "#38BDF8" },
  "SupportPRO NOC": { Icon: Server, tint: "#4ADE80" },
  "iScripts Suite": { Icon: Layers, tint: "#FF5A00" },
  "Icarus CMS": { Icon: Code2, tint: "#FF5A00" },
  Magento: { Icon: ShoppingBag, tint: "#FB923C" },
};

export function TechStackIcon({ name }: { name: string }) {
  const brand = BRAND_MAP[name];
  if (brand) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 shrink-0"
        style={{ fill: brand.tint ?? "#FFFFFF" }}
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const fallback = FALLBACK_MAP[name];
  const Icon = fallback?.Icon ?? Code2;
  return (
    <Icon
      aria-hidden="true"
      className="w-3.5 h-3.5 shrink-0"
      style={{ color: fallback?.tint ?? "#FF5A00" }}
      strokeWidth={2}
    />
  );
}
