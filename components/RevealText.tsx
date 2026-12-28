"use client";

import { useRef, useEffect, useState, ReactNode, ElementType } from "react";

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}

export function RevealText({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: RevealTextProps) {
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden">
      <Tag
        data-reveal
        className={`transition-transform ease-[cubic-bezier(0.16,1,0.3,1)] duration-900 ${
          visible ? "translate-y-0" : "translate-y-full"
        } ${className}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </Tag>
    </div>
  );
}
