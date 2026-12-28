import { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { ImageDivider } from "@/components/ImageDivider";
import { JsonLd } from "@/components/JsonLd";
import { VorlageHinweis } from "@/components/VorlageHinweis";
import { breadcrumb } from "@/lib/jsonld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ergebnisse & Stimmen",
  description:
    "Was sich durch das Coaching verändert: leichter entscheiden, mehr Struktur im Alltag, weniger Stress. Klienten erzählen.",
};

const testimonials = [
  {
    quote:
      "Ich wusste, dass etwas sich ändern muss — aber nicht wie. Das Coaching hat mir die Klarheit gegeben, die ich gebraucht habe. Heute treffe ich Entscheidungen mit Leichtigkeit.",
    name: "Anna M.",
    role: "Unternehmerin",
    result: "Mehr Entscheidungskraft",
  },
  {
    quote:
      "Endlich habe ich das Gefühl, mein Leben wieder selbst zu steuern. Die Struktur, die wir gemeinsam aufgebaut haben, trägt mich durch den Alltag.",
    name: "Thomas K.",
    role: "Führungskraft",
    result: "Neue Struktur im Alltag",
  },
  {
    quote:
      "Weniger Stress, mehr Fokus, bessere Ergebnisse — und das innerhalb von 3 Monaten. Das Coaching war die beste Investition in mich selbst.",
    name: "Sarah L.",
    role: "Selbstständige",
    result: "Weniger Stress, mehr Fokus",
  },
  {
    quote:
      "Ich hatte das Gefühl, in meinem eigenen Leben nur noch zuzuschauen. Durch das Coaching habe ich wieder angefangen, aktiv Entscheidungen zu treffen.",
    name: "Michael B.",
    role: "IT-Manager",
    result: "Wieder aktiv gestalten",
  },
  {
    quote:
      "Die Kombination aus Empathie und klarer Struktur hat mich am meisten überrascht. Es war kein weiches Coaching — es war ehrlich und effektiv.",
    name: "Julia W.",
    role: "Ärztin",
    result: "Ehrlich & effektiv",
  },
  {
    quote:
      "Nach Jahren im Hamsterrad habe ich zum ersten Mal das Gefühl, dass ich bewusst lebe und nicht nur funktioniere. Danke für diese Begleitung.",
    name: "Robert S.",
    role: "Geschäftsführer",
    result: "Bewusst leben statt funktionieren",
  },
];

export default function Ergebnisse() {
  return (
    <>
      <JsonLd data={breadcrumb("/ergebnisse")} />
      {/* Hero */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-accent" />
              <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                Ergebnisse
              </p>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6">
              Was sich ändert,{" "}
              <br />
              <span className="italic text-gradient">wenn es klarer wird.</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Jeder dieser Menschen stand einmal dort, wo du jetzt stehst. Lies
              ihre Geschichten — und stell dir vor, was auch für dich möglich
              ist.
            </p>
            <VorlageHinweis className="max-w-2xl mt-8">
              Die Stimmen auf dieser Seite sind Beispieltexte der Vorlage. Hier
              stehen später echte Klientinnen und Klienten.
            </VorlageHinweis>
          </div>
        </div>
      </section>

      {/* Kennzahlen — nur, wenn in lib/site.ts belegbare Zahlen stehen */}
      {site.kennzahlen.length > 0 && (
      <Section muted>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {site.kennzahlen.map((stat, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="relative">
                <p className="font-serif text-4xl md:text-5xl text-gradient leading-none">
                  {stat.wert}
                </p>
                <div className="w-8 h-px bg-accent/25 mx-auto mt-3 mb-2" />
                <p className="text-text-muted text-sm">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
      )}

      {/* Testimonials Grid */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <FadeIn key={i} delay={(i % 2) * 100}>
              <div className="bg-bg-muted/50 rounded-2xl p-8 flex flex-col justify-between border-l-2 border-accent/20 card-lift h-full">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="inline-block text-xs uppercase tracking-wider text-accent bg-accent/[0.08] px-3 py-1 rounded-full border border-accent/10">
                      {testimonial.result}
                    </span>
                    <span className="font-serif text-4xl text-accent/15 leading-none">
                      &ldquo;
                    </span>
                  </div>
                  <p className="text-text-muted leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-border/60">
                  <p className="font-medium text-sm">{testimonial.name}</p>
                  <p className="text-text-muted text-xs">{testimonial.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Image divider */}
      <ImageDivider
        src="/images/golden-mist.jpg"
        alt="Berge über den Wolken — Perspektive und Klarheit"
        height="md"
        tint="dark"
      />

      {/* CTA */}
      <Section dark>
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent-soft/40 to-transparent mx-auto mb-10" />
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial text-white mb-6">
              Bereit für deine eigene{" "}
              <br />
              <span className="italic text-accent-soft">Transformation?</span>
            </h2>
            <p className="text-white/45 leading-[1.7] mb-8">
              Der erste Schritt ist ein Gespräch. Kostenlos, unverbindlich und
              vertraulich.
            </p>
            <Link
              href="/kontakt"
              className="btn-shimmer btn-press inline-block bg-accent-soft text-dark px-10 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(228,200,188,0.45)] hover:bg-accent-soft/90"
            >
              Erstgespräch vereinbaren
            </Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
