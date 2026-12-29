import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = [
  {
    title: "Seiten",
    links: [
      { href: "/ueber-mich", label: "Über mich" },
      { href: "/coaching", label: "Coaching" },
      { href: "/ergebnisse", label: "Ergebnisse" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="dark-atmospheric text-white/80 relative">
      {/* Warm edge vignette for depth */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-black/15 pointer-events-none" />

      {/* Decorative top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-soft/25 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand — spans 2 columns */}
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-2xl text-white">
              <span>Chaos</span>
              <span className="text-accent-soft mx-1.5">zu</span>
              <span>Klarheit</span>
            </Link>
            <p className="mt-4 text-sm text-white/40 leading-relaxed max-w-sm">
              Weniger Chaos. Mehr Klarheit.
              <br />
              Dein nächster Schritt beginnt hier.
            </p>
            <div className="w-12 h-px bg-accent-soft/20 mt-6" />
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-medium text-white/30 uppercase tracking-[0.15em] mb-5">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-accent-soft transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Von Chaos zu Klarheit
          </p>
          <p className={site.vorlage ? "text-white/60" : "text-white/40"}>
            {site.vorlage
              ? "Vorlage für Coaches: Stimmen und Angebot sind Beispiele"
              : "Coaching für Klarheit & Einfachheit"}
          </p>
        </div>
      </div>
    </footer>
  );
}
