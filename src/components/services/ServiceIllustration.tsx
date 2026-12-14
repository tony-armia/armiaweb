"use client";

import React from "react";
import { ServiceSlug } from "@/data/services";

interface ServiceIllustrationProps {
  slug: ServiceSlug | string;
  className?: string;
}

export function ServiceIllustration({
  slug,
  className = "",
}: ServiceIllustrationProps) {
  const uid = slug;

  return (
    <div
      data-theme="dark"
      className={`relative w-full h-full bg-[#08090d] overflow-hidden select-none ${className}`}
    >
      {/* Subtle Linear-style radial top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-36 rounded-full bg-[#ff5a00]/[0.12] blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
      />

      <svg
        viewBox="0 0 480 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          {/* Architectural dot grid pattern */}
          <pattern
            id={`grid-${uid}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.12)" />
          </pattern>

          <linearGradient
            id={`accent-line-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ff5a00" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff5a00" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ff5a00" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={`surface-${uid}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.015)" />
          </linearGradient>

          <radialGradient id={`orange-glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff5a00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff5a00" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base dot matrix + hairline frame */}
        <rect width="480" height="270" fill={`url(#grid-${uid})`} />
        <line
          x1="0"
          y1="135"
          x2="480"
          y2="135"
          stroke="rgba(255,255,255,0.04)"
          strokeDasharray="3 5"
        />
        <line
          x1="240"
          y1="0"
          x2="240"
          y2="270"
          stroke="rgba(255,255,255,0.04)"
          strokeDasharray="3 5"
        />

        {/* ── 01. MOBILE APPLICATION DEVELOPMENT ── */}
        {slug === "mobile-app-development" && (
          <g>
            <circle cx="240" cy="140" r="90" fill={`url(#orange-glow-${uid})`} opacity="0.55" />

            {/* Left Phone (iOS) */}
            <rect
              x="122"
              y="46"
              width="98"
              height="182"
              rx="16"
              fill={`url(#surface-${uid})`}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <rect x="155" y="54" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
            <rect
              x="134"
              y="72"
              width="74"
              height="44"
              rx="8"
              fill="rgba(255,90,0,0.12)"
              stroke="rgba(255,90,0,0.55)"
              strokeWidth="1"
            />
            <circle cx="150" cy="94" r="7" stroke="#ff5a00" strokeWidth="1.2" />
            <line x1="164" y1="89" x2="196" y2="89" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="164" y1="98" x2="188" y2="98" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="134" y="126" width="34" height="34" rx="7" stroke="rgba(255,255,255,0.16)" />
            <rect x="174" y="126" width="34" height="34" rx="7" stroke="rgba(255,255,255,0.16)" />
            <rect x="134" y="170" width="74" height="16" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
            <rect x="134" y="194" width="74" height="16" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />

            {/* Right Phone (Android / API Sync) */}
            <rect
              x="260"
              y="56"
              width="98"
              height="172"
              rx="16"
              fill={`url(#surface-${uid})`}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
            />
            <circle cx="309" cy="65" r="2.2" fill="rgba(255,255,255,0.35)" />
            <rect x="272" y="80" width="74" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
            <polyline
              points="280,146 294,132 308,140 324,120 338,128"
              stroke="#ff5a00"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="272" y="116" width="74" height="46" rx="7" stroke="rgba(255,255,255,0.14)" />
            <rect x="272" y="172" width="74" height="38" rx="7" fill="rgba(255,90,0,0.08)" stroke="rgba(255,90,0,0.4)" />

            {/* API Bridge Arcs */}
            <path
              d="M220 112 C236 96, 244 96, 260 112"
              stroke="#ff5a00"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path
              d="M220 164 C236 180, 244 180, 260 164"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.2"
            />
            <circle cx="240" cy="100" r="4" fill="#ff5a00" />
            <circle cx="240" cy="176" r="3" fill="rgba(255,255,255,0.6)" />
          </g>
        )}

        {/* ── 02. WEB APPLICATION DEVELOPMENT ── */}
        {slug === "web-application-development" && (
          <g>
            <circle cx="240" cy="135" r="105" fill={`url(#orange-glow-${uid})`} opacity="0.45" />
            {/* Main Browser Frame */}
            <rect
              x="76"
              y="44"
              width="328"
              height="184"
              rx="12"
              fill={`url(#surface-${uid})`}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            {/* Browser Top Bar */}
            <line x1="76" y1="70" x2="404" y2="70" stroke="rgba(255,255,255,0.12)" />
            <circle cx="94" cy="57" r="3" fill="rgba(255,90,0,0.8)" />
            <circle cx="105" cy="57" r="3" fill="rgba(255,255,255,0.25)" />
            <circle cx="116" cy="57" r="3" fill="rgba(255,255,255,0.25)" />
            <rect x="172" y="51" width="136" height="12" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" />

            {/* Left Sidebar Component Tree */}
            <rect x="92" y="84" width="76" height="128" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" />
            <line x1="104" y1="102" x2="148" y2="102" stroke="#ff5a00" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="104" y1="120" x2="154" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="112" y1="136" x2="150" y2="136" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="112" y1="152" x2="144" y2="152" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="104" y1="172" x2="152" y2="172" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="104" y1="190" x2="138" y2="190" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />

            {/* Right Workspace Grid */}
            <rect x="180" y="84" width="208" height="60" rx="8" fill="rgba(255,90,0,0.08)" stroke="rgba(255,90,0,0.45)" />
            <path d="M196 126 C220 100, 245 128, 275 104 C300 84, 330 122, 370 98" stroke="#ff5a00" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="275" cy="104" r="3.5" fill="#ff5a00" />
            <circle cx="370" cy="98" r="3.5" fill="#ffffff" />

            {/* Bottom 2 API Cards */}
            <rect x="180" y="154" width="98" height="58" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
            <line x1="194" y1="172" x2="238" y2="172" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="194" y1="186" x2="262" y2="186" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="194" y1="198" x2="246" y2="198" stroke="rgba(255,90,0,0.7)" strokeWidth="1.5" strokeLinecap="round" />

            <rect x="290" y="154" width="98" height="58" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
            <circle cx="310" cy="176" r="8" stroke="#ff5a00" strokeWidth="1.4" />
            <line x1="326" y1="173" x2="372" y2="173" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="326" y1="184" x2="360" y2="184" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="302" y1="198" x2="372" y2="198" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* ── 03. DEDICATED DEVELOPMENT TEAMS ── */}
        {slug === "dedicated-development" && (
          <g>
            <circle cx="240" cy="135" r="105" fill={`url(#orange-glow-${uid})`} opacity="0.55" />
            {/* Outer Orbital Rings */}
            <circle cx="240" cy="135" r="86" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
            <circle cx="240" cy="135" r="54" stroke="rgba(255,90,0,0.35)" />

            {/* Connector Lines to 4 Pod Nodes */}
            <line x1="240" y1="135" x2="128" y2="74" stroke="rgba(255,255,255,0.2)" />
            <line x1="240" y1="135" x2="352" y2="74" stroke="rgba(255,255,255,0.2)" />
            <line x1="240" y1="135" x2="128" y2="196" stroke="rgba(255,255,255,0.2)" />
            <line x1="240" y1="135" x2="352" y2="196" stroke="rgba(255,255,255,0.2)" />

            {/* Central PM / Architecture Core */}
            <circle cx="240" cy="135" r="28" fill="#0d0e14" stroke="#ff5a00" strokeWidth="1.8" />
            <circle cx="240" cy="129" r="6" stroke="#ffffff" strokeWidth="1.4" />
            <path d="M229 146 C229 140, 251 140, 251 146" stroke="#ff5a00" strokeWidth="1.5" strokeLinecap="round" />

            {/* 4 Squad Member Cards */}
            {[
              { x: 84, y: 52, tag: "FRONTEND" },
              { x: 312, y: 52, tag: "BACKEND" },
              { x: 84, y: 178, tag: "UX / UI" },
              { x: 312, y: 178, tag: "QA & OPS" },
            ].map((node, i) => (
              <g key={i}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="84"
                  height="40"
                  rx="10"
                  fill="#0d0e14"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.1"
                />
                <circle cx={node.x + 16} cy={node.y + 20} r="5" fill="rgba(255,90,0,0.2)" stroke="#ff5a00" strokeWidth="1.2" />
                <text
                  x={node.x + 28}
                  y={node.y + 23}
                  fill="rgba(255,255,255,0.85)"
                  fontSize="8.5"
                  fontFamily="monospace"
                  letterSpacing="0.08em"
                >
                  {node.tag}
                </text>
              </g>
            ))}

            {/* Top Badge */}
            <rect x="205" y="22" width="70" height="20" rx="10" fill="rgba(255,90,0,0.14)" stroke="rgba(255,90,0,0.5)" />
            <text x="240" y="35" textAnchor="middle" fill="#ff5a00" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              168H / MO
            </text>
          </g>
        )}

        {/* ── 04. SOFTWARE PRODUCT & CUSTOM ENGINEERING ── */}
        {slug === "development-services" && (
          <g>
            <circle cx="240" cy="135" r="100" fill={`url(#orange-glow-${uid})`} opacity="0.45" />
            {/* Pipeline Spine */}
            <line x1="72" y1="135" x2="408" y2="135" stroke={`url(#accent-line-${uid})`} strokeWidth="2" />

            {/* 4 Build Stage Cards */}
            {[
              { x: 64, label: "SPEC", active: false },
              { x: 158, label: "CORE", active: true },
              { x: 252, label: "QA", active: false },
              { x: 346, label: "SHIP", active: true },
            ].map((step, i) => (
              <g key={i}>
                <rect
                  x={step.x}
                  y={84}
                  width="70"
                  height="102"
                  rx="10"
                  fill={step.active ? "rgba(255,90,0,0.1)" : "rgba(255,255,255,0.03)"}
                  stroke={step.active ? "rgba(255,90,0,0.65)" : "rgba(255,255,255,0.2)"}
                  strokeWidth="1.2"
                />
                <circle
                  cx={step.x + 35}
                  cy={135}
                  r="8"
                  fill="#08090d"
                  stroke={step.active ? "#ff5a00" : "rgba(255,255,255,0.5)"}
                  strokeWidth="1.6"
                />
                {step.active && <circle cx={step.x + 35} cy={135} r="3" fill="#ff5a00" />}
                <text
                  x={step.x + 35}
                  y={108}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.85)"
                  fontSize="9"
                  fontFamily="monospace"
                  letterSpacing="0.1em"
                >
                  {step.label}
                </text>
                <line x1={step.x + 16} y1={162} x2={step.x + 54} y2={162} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1={step.x + 22} y1={172} x2={step.x + 48} y2={172} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            ))}

            {/* Git Branch Merge Arc */}
            <path d="M128 84 C144 46, 260 46, 287 84" stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
            <circle cx="208" cy="55" r="3.5" fill="#ff5a00" />
          </g>
        )}

        {/* ── 05. E-COMMERCE & MARKETPLACE DESIGN ── */}
        {slug === "ecommerce-design" && (
          <g>
            <circle cx="240" cy="140" r="100" fill={`url(#orange-glow-${uid})`} opacity="0.5" />
            {/* 3 Vendor Storefront Nodes Top */}
            {[112, 240, 368].map((cx, i) => (
              <g key={i}>
                <rect
                  x={cx - 42}
                  y="38"
                  width="84"
                  height="46"
                  rx="9"
                  fill={`url(#surface-${uid})`}
                  stroke="rgba(255,255,255,0.2)"
                />
                <line x1={cx - 26} y1="54" x2={cx + 18} y2="54" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1={cx - 26} y1="66" x2={cx + 4} y2="66" stroke="#ff5a00" strokeWidth="1.5" strokeLinecap="round" />
                <path
                  d={`M ${cx} 84 C ${cx} 110, 240 105, 240 128`}
                  stroke={i === 1 ? "#ff5a00" : "rgba(255,255,255,0.25)"}
                  strokeWidth="1.3"
                />
              </g>
            ))}

            {/* Central Checkout & Split Ledger Hub */}
            <rect
              x="166"
              y="128"
              width="148"
              height="44"
              rx="22"
              fill="rgba(255,90,0,0.14)"
              stroke="#ff5a00"
              strokeWidth="1.4"
            />
            <circle cx="192" cy="150" r="8" fill="#ff5a00" />
            <polyline points="188,150 191,153 197,147" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="252" y="153" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" letterSpacing="0.1em">
              SPLIT CHECKOUT
            </text>

            {/* Bottom Settlement Nodes */}
            <path d="M240 172 L156 206" stroke="rgba(255,255,255,0.22)" />
            <path d="M240 172 L324 206" stroke="#ff5a00" strokeDasharray="3 3" />
            <rect x="98" y="206" width="116" height="30" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
            <text x="156" y="224" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="8.5" fontFamily="monospace">
              UNIFIED CATALOG
            </text>
            <rect x="266" y="206" width="116" height="30" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,90,0,0.45)" />
            <text x="324" y="224" textAnchor="middle" fill="#ff5a00" fontSize="8.5" fontFamily="monospace">
              VENDOR PAYOUTS
            </text>
          </g>
        )}

        {/* ── 06. AI, DATA & CLOUD ENGINEERING ── */}
        {slug === "ai-cloud-engineering" && (
          <g>
            <circle cx="240" cy="135" r="105" fill={`url(#orange-glow-${uid})`} opacity="0.55" />
            {/* Isometric Diamond Layers (Vector DB -> RAG -> LLM) */}
            <polygon
              points="240,152 340,188 240,224 140,188"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <polygon
              points="240,104 340,140 240,176 140,140"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.2"
            />
            <polygon
              points="240,54 340,90 240,126 140,90"
              fill="rgba(255,90,0,0.12)"
              stroke="#ff5a00"
              strokeWidth="1.4"
            />

            {/* Vertical Data Pillars */}
            <line x1="240" y1="90" x2="240" y2="188" stroke="#ff5a00" strokeDasharray="3 3" strokeWidth="1.4" />
            <circle cx="240" cy="90" r="5" fill="#ff5a00" />
            <circle cx="240" cy="140" r="4" fill="#ffffff" />
            <circle cx="240" cy="188" r="4" fill="rgba(255,255,255,0.5)" />

            {/* Side Cluster Tags */}
            <rect x="64" y="76" width="62" height="24" rx="6" fill="#0d0e14" stroke="rgba(255,255,255,0.18)" />
            <text x="95" y="91" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">
              RAG CORE
            </text>
            <line x1="126" y1="88" x2="140" y2="90" stroke="#ff5a00" />

            <rect x="354" y="128" width="62" height="24" rx="6" fill="#0d0e14" stroke="rgba(255,255,255,0.18)" />
            <text x="385" y="143" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">
              K8S MESH
            </text>
            <line x1="340" y1="140" x2="354" y2="140" stroke="rgba(255,255,255,0.35)" />
          </g>
        )}

        {/* ── 07. STARTUP CONSULTING & VENTURE ADVISORY ── */}
        {slug === "startup-consulting" && (
          <g>
            <circle cx="280" cy="110" r="95" fill={`url(#orange-glow-${uid})`} opacity="0.5" />
            {/* Axes */}
            <line x1="88" y1="216" x2="392" y2="216" stroke="rgba(255,255,255,0.22)" />
            <line x1="88" y1="48" x2="88" y2="216" stroke="rgba(255,255,255,0.22)" />

            {/* Subtle Chart Area */}
            <path
              d="M88 198 C156 196, 198 168, 240 132 C282 96, 330 72, 386 64 L386 216 L88 216 Z"
              fill="rgba(255,90,0,0.08)"
            />
            <path
              d="M88 198 C156 196, 198 168, 240 132 C282 96, 330 72, 386 64"
              stroke="#ff5a00"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* 4 Advisory Milestone Nodes */}
            {[
              { x: 132, y: 190, label: "LISTEN" },
              { x: 204, y: 158, label: "ADVISE" },
              { x: 282, y: 102, label: "CREATE" },
              { x: 372, y: 66, label: "DELIVER" },
            ].map((pt, i) => (
              <g key={i}>
                <line x1={pt.x} y1={pt.y} x2={pt.x} y2="216" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
                <circle cx={pt.x} cy={pt.y} r="6" fill="#08090d" stroke="#ff5a00" strokeWidth="1.6" />
                <circle cx={pt.x} cy={pt.y} r="2.2" fill="#ffffff" />
                <text
                  x={pt.x}
                  y={pt.y - 14}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.85)"
                  fontSize="8"
                  fontFamily="monospace"
                  letterSpacing="0.08em"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* ── 08. IOT & CONNECTED DEVICE PLATFORMS ── */}
        {slug === "iot-platform" && (
          <g>
            <circle cx="240" cy="135" r="105" fill={`url(#orange-glow-${uid})`} opacity="0.55" />
            {/* Concentric Radar Rings */}
            <circle cx="240" cy="135" r="92" stroke="rgba(255,255,255,0.09)" />
            <circle cx="240" cy="135" r="64" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 4" />
            <circle cx="240" cy="135" r="36" stroke="rgba(255,90,0,0.45)" />

            {/* Radial Sensor Spoke Lines */}
            {[
              { x: 148, y: 80, label: "EDGE" },
              { x: 332, y: 80, label: "VISION" },
              { x: 148, y: 190, label: "MQTT" },
              { x: 332, y: 190, label: "SENSORS" },
            ].map((n, i) => (
              <g key={i}>
                <line x1="240" y1="135" x2={n.x} y2={n.y} stroke="rgba(255,90,0,0.45)" strokeWidth="1.2" />
                <circle cx={n.x} cy={n.y} r="14" fill="#0d0e14" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                <circle cx={n.x} cy={n.y} r="4" fill="#ff5a00" />
                <text
                  x={n.x}
                  y={n.y + (i < 2 ? -22 : 28)}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.75)"
                  fontSize="8"
                  fontFamily="monospace"
                  letterSpacing="0.1em"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* Central IoT Core */}
            <circle cx="240" cy="135" r="18" fill="#ff5a00" fillOpacity="0.2" stroke="#ff5a00" strokeWidth="1.6" />
            <circle cx="240" cy="135" r="6" fill="#ff5a00" />
          </g>
        )}

        {/* ── 09. WEB HOSTING & 24/7 INFRASTRUCTURE SUPPORT ── */}
        {slug === "web-hosting-support" && (
          <g>
            <circle cx="240" cy="135" r="100" fill={`url(#orange-glow-${uid})`} opacity="0.5" />
            {/* 3 Stacked Server Blades */}
            {[56, 108, 160].map((y, idx) => (
              <g key={idx}>
                <rect
                  x="98"
                  y={y}
                  width="284"
                  height="38"
                  rx="8"
                  fill={`url(#surface-${uid})`}
                  stroke={idx === 1 ? "rgba(255,90,0,0.55)" : "rgba(255,255,255,0.2)"}
                  strokeWidth="1.2"
                />
                {/* Status Dots */}
                <circle cx="118" cy={y + 19} r="4" fill={idx === 1 ? "#ff5a00" : "#34d399"} />
                <circle cx="134" cy={y + 19} r="3" fill="rgba(255,255,255,0.25)" />
                {/* Drive Bays */}
                <line x1="156" y1={y + 19} x2="254" y2={y + 19} stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
                {/* Telemetry Heartbeat on Middle Blade */}
                {idx === 1 ? (
                  <polyline
                    points="274,127 290,127 298,117 306,137 314,122 322,127 364,127"
                    stroke="#ff5a00"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <rect x="310" y={y + 14} width="54" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
                )}
              </g>
            ))}

            {/* Bottom SLA Bar */}
            <rect x="175" y="214" width="130" height="22" rx="11" fill="rgba(255,90,0,0.12)" stroke="rgba(255,90,0,0.45)" />
            <text x="240" y="228" textAnchor="middle" fill="#ff5a00" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              24/7 NOC • 99.99% SLA
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
