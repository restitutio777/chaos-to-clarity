"use client";

import { useRef, useEffect, useState, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

const directionClasses: Record<Direction, { hidden: string; visible: string }> = {
  up: { hidden: "translate-y-6", visible: "translate-y-0" },
  down: { hidden: "-translate-y-6", visible: "translate-y-0" },
  left: { hidden: "translate-x-8", visible: "translate-x-0" },
  right: { hidden: "-translate-x-8", visible: "translate-x-0" },
};

export function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
  scale = false,
  rotate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Direction the element slides in from */
  direction?: Direction;
  /** Add subtle scale-up on reveal (0.97 → 1) */
  scale?: boolean;
  /** Add micro-rotation on reveal (0.5deg → 0) */
  rotate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dir = directionClasses[direction];

  return (
    <div
      ref={ref}
      data-reveal
      className={`transition-all ease-out ${
        visible
          ? `opacity-100 ${dir.visible} ${scale ? "scale-100" : ""} ${rotate ? "rotate-0" : ""}`
          : `opacity-0 ${dir.hidden} ${scale ? "scale-[0.97]" : ""} ${rotate ? "rotate-[0.5deg]" : ""}`
      } ${scale || rotate ? "duration-800" : "duration-700"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
