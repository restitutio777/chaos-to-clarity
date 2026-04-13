"use client";

import { useRef, useEffect, useState } from "react";

interface AnimatedLineProps {
  /** 'horizontal' or 'vertical' */
  direction?: "horizontal" | "vertical";
  /** Line style */
  variant?: "solid" | "dashed" | "dotted";
  /** Line color */
  color?: string;
  /** Animation duration in ms */
  duration?: number;
  className?: string;
}

export function AnimatedLine({
  direction = "horizontal",
  variant = "solid",
  color = "rgba(181, 115, 106, 0.2)",
  duration = 1200,
  className = "",
}: AnimatedLineProps) {
  const ref = useRef<SVGSVGElement>(null);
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dashArray = variant === "dashed" ? "12 8" : variant === "dotted" ? "3 6" : "none";
  const isHorizontal = direction === "horizontal";

  return (
    <svg
      ref={ref}
      className={`${isHorizontal ? "w-full h-px" : "h-full w-px"} ${className}`}
      viewBox={isHorizontal ? "0 0 1000 1" : "0 0 1 1000"}
      preserveAspectRatio="none"
    >
      <line
        x1="0"
        y1={isHorizontal ? "0.5" : "0"}
        x2={isHorizontal ? "1000" : "0.5"}
        y2={isHorizontal ? "0.5" : "1000"}
        stroke={color}
        strokeWidth={isHorizontal ? "1" : "1"}
        strokeDasharray={dashArray}
        strokeLinecap="round"
        style={{
          strokeDashoffset: visible ? 0 : isHorizontal ? 1000 : 1000,
          transition: `stroke-dashoffset ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
          ...(variant === "solid" ? {} : {}),
          ...(dashArray !== "none"
            ? {}
            : {
                strokeDasharray: "1000",
                strokeDashoffset: visible ? 0 : 1000,
              }),
        }}
      />
    </svg>
  );
}
