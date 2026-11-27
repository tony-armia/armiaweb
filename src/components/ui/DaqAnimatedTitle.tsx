"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DaqAnimatedTitleProps {
  isLight?: boolean;
}

const HEADLINES = [
  {
    top: "AI POWERED",
    bottom: "DIGITAL SOLUTIONS",
  },
  {
    top: "BUILT FOR TODAY.",
    bottom: "ENGINEERED FOR TOMORROW.",
  },
  {
    top: "YOUR VISION",
    bottom: "OUR EXPERTISE",
  },
];

export function DaqAnimatedTitle({ isLight = false }: DaqAnimatedTitleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const current = HEADLINES[index];

  return (
    <h1
      className={`font-sans text-[clamp(1.32rem,4.55vw,4.55rem)] leading-[1.02] tracking-[-0.025em] uppercase mb-4 sm:mb-6 transition-colors duration-700 ease-in-out w-full ${
        isLight ? "text-neutral-900" : "text-white"
      }`}
    >
      <span className="relative block h-[2.1em] w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute left-0 top-0 block w-full will-change-transform transition-colors duration-700 ease-in-out ${
              isLight ? "drop-shadow-none" : "drop-shadow-xl"
            }`}
          >
            <span
              className={`font-bold block whitespace-nowrap transition-colors duration-700 ease-in-out ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              {current.top}
            </span>
            <span className="font-bold block whitespace-nowrap text-[#FF5A00]">
              {current.bottom}
            </span>
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
  );
}
