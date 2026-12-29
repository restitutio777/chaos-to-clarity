"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/ueber-mich", label: "Über mich" },
  { href: "/coaching", label: "Coaching" },
  { href: "/ergebnisse", label: "Ergebnisse" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Thin gold accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <nav className="bg-bg/80 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 md:h-22 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl tracking-tight">
            <span className="text-text">Chaos</span>
            <span className="text-accent italic mx-1.5">zu</span>
            <span className="text-text">Klarheit</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link-line text-sm text-text-muted hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="btn-shimmer btn-press text-sm bg-accent text-white px-6 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_6px_24px_-4px_rgba(181,106,92,0.4)] hover:bg-accent/90"
            >
              Erstgespräch buchen
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`w-6 h-0.5 bg-text transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-text transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-text transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu — geschlossen auch für Tastatur und Screenreader zu */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-bg/95 backdrop-blur-md border-b border-border/30 ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg text-text-muted hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            onClick={() => setIsOpen(false)}
            className="btn-shimmer btn-press text-center bg-accent text-white px-5 py-3 rounded-full transition-all duration-300 hover:shadow-[0_6px_24px_-4px_rgba(181,106,92,0.4)] hover:bg-accent/90 mt-2"
          >
            Erstgespräch buchen
          </Link>
        </div>
      </div>
    </header>
  );
}
