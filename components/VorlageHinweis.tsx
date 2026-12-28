import { site } from "@/lib/site";

/** Kleiner Hinweis neben Inhalten, die nur Beispiele sind. Verschwindet mit `vorlage: false`. */
export function VorlageHinweis({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!site.vorlage) return null;
  return (
    <p className={`text-sm text-text-muted border border-border rounded-xl bg-white/60 px-4 py-3 ${className}`}>
      {children}
    </p>
  );
}
