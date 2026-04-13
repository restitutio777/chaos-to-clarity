import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  dark?: boolean;
  id?: string;
  /** Add a subtle atmospheric radial glow behind content */
  glow?: boolean;
}

export function Section({
  children,
  className = "",
  muted = false,
  dark = false,
  id,
  glow = false,
}: SectionProps) {
  const bgClass = dark
    ? "dark-atmospheric text-white"
    : muted
      ? "bg-bg-muted"
      : "bg-bg";

  return (
    <section
      id={id}
      className={`py-24 md:py-32 relative overflow-hidden ${bgClass} ${className}`}
    >
      {/* Atmospheric radial wash — creates depth without flatness */}
      {glow && !dark && (
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-radial-[ellipse_at_center] from-accent-glow to-transparent opacity-100" />
        </div>
      )}
      {/* Dark sections get a warm edge vignette */}
      {dark && (
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-black/20" />
        </div>
      )}
      <div className="max-w-6xl mx-auto px-6 relative z-10">{children}</div>
    </section>
  );
}
