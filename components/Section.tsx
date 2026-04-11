import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  dark?: boolean;
  id?: string;
}

export function Section({
  children,
  className = "",
  muted = false,
  dark = false,
  id,
}: SectionProps) {
  const bgClass = dark
    ? "bg-dark text-white"
    : muted
      ? "bg-bg-muted"
      : "bg-bg";

  return (
    <section id={id} className={`py-20 md:py-28 ${bgClass} ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}
