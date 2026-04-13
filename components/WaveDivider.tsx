import Image from "next/image";

interface WaveDividerProps {
  src: string;
  alt: string;
  height?: "sm" | "md" | "lg";
  /** Color of the section above (for wave fill) */
  topColor?: string;
  /** Color of the section below (for wave fill) */
  bottomColor?: string;
  /** Enable subtle parallax on the image */
  parallax?: boolean;
  /** Overlay tint */
  tint?: "warm" | "dark" | "none";
}

const heightMap = {
  sm: "h-56 md:h-72",
  md: "h-72 md:h-96",
  lg: "h-96 md:h-[30rem]",
};

export function WaveDivider({
  src,
  alt,
  height = "md",
  topColor = "var(--color-bg)",
  bottomColor = "var(--color-bg)",
  parallax = true,
  tint = "warm",
}: WaveDividerProps) {
  return (
    <div className={`relative w-full ${heightMap[height]} overflow-hidden`}>
      {/* Image — desaturated + warm shift to match site palette */}
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover brightness-[0.85] saturate-[0.55] contrast-[0.9] sepia-[0.15] ${parallax ? "parallax-image" : ""}`}
        sizes="100vw"
        quality={80}
      />

      {/* Warm color wash to harmonize with terracotta palette */}
      <div className="absolute inset-0 bg-accent/[0.12] mix-blend-multiply" />

      {/* Tint overlay */}
      {tint === "warm" && (
        <div className="absolute inset-0 bg-gradient-to-b from-bg/25 via-transparent to-bg/25" />
      )}
      {tint === "dark" && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/15 to-dark/30" />
      )}

    </div>
  );
}
