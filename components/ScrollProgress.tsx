"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const current = window.scrollY;
        setProgress(scrollHeight > 0 ? current / scrollHeight : 0);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 right-0 w-[2px] h-full z-40 pointer-events-none hidden md:block">
      {/* Track (subtle) */}
      <div className="absolute inset-0 bg-border/20" />

      {/* Progress fill — transitions from dashed (chaos) to solid (clarity) */}
      <div
        className="absolute top-0 right-0 w-full origin-top transition-none"
        style={{
          height: `${progress * 100}%`,
          background: `linear-gradient(
            to bottom,
            transparent 0%,
            rgba(181, 115, 106, 0.15) 10%,
            rgba(181, 115, 106, 0.3) 30%,
            rgba(181, 115, 106, 0.5) 60%,
            rgba(181, 115, 106, 0.8) 100%
          )`,
        }}
      />

      {/* Active dot at current position */}
      <div
        className="absolute right-0 w-[6px] h-[6px] -translate-x-[2px] rounded-full bg-accent shadow-[0_0_8px_rgba(181,115,106,0.4)] transition-none"
        style={{ top: `${progress * 100}%` }}
      />
    </div>
  );
}
