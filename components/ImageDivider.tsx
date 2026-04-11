import Image from "next/image";

interface ImageDividerProps {
  src: string;
  alt: string;
  height?: "sm" | "md" | "lg";
  overlay?: boolean;
  /** Optional gradient tint to blend with the site palette */
  tint?: "warm" | "dark" | "none";
}

const heightMap = {
  sm: "h-48 md:h-64",
  md: "h-64 md:h-80",
  lg: "h-80 md:h-[28rem]",
};

export function ImageDivider({
  src,
  alt,
  height = "md",
  overlay = true,
  tint = "warm",
}: ImageDividerProps) {
  return (
    <div className={`relative w-full ${heightMap[height]} overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="100vw"
        quality={80}
      />
      {overlay && tint === "warm" && (
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/40" />
      )}
      {overlay && tint === "dark" && (
        <div className="absolute inset-0 bg-dark/30" />
      )}
    </div>
  );
}
