"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollToTopOnReload() {
  const pathname = usePathname();

  useEffect(() => {
    // Disable browser's automatic scroll restoration so it doesn't restore previous scroll offset
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Also handle beforeunload/pagehide to ensure clean reload reset
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // Reset scroll to top on every client-side route change (unless targeting a hash anchor)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;

    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetTop();
    const rafId = requestAnimationFrame(resetTop);
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
