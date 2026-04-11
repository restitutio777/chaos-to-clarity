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
      {/* Image */}
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${parallax ? "parallax-image" : ""}`}
        sizes="100vw"
        quality={80}
      />

      {/* Tint overlay */}
      {tint === "warm" && (
        <div className="absolute inset-0 bg-gradient-to-b from-bg/20 via-transparent to-bg/20 mix-blend-normal" />
      )}
      {tint === "dark" && (
        <div className="absolute inset-0 bg-dark/20" />
      )}

      {/* Top wave */}
      <svg
        className="absolute top-0 left-0 w-full h-10 md:h-14"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,0 L1440,0 L1440,20 Q1080,56 720,32 Q360,8 0,40 Z"
          fill={topColor}
        />
      </svg>

      {/* Bottom wave */}
      <svg
        className="absolute bottom-0 left-0 w-full h-10 md:h-14"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,36 Q360,0 720,24 Q1080,48 1440,16 L1440,56 L0,56 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
