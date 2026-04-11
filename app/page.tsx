import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { ImageDivider } from "@/components/ImageDivider";

export default function Home() {
  return (
    <>
      {/* ─── HERO (Pathos + Ethos) ─── */}
      <section className="relative min-h-screen flex items-center justify-center bg-bg pt-18 overflow-hidden">
        {/* Decorative gradient orbs */}
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-accent/[0.06] to-accent-soft/[0.03] rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-gradient-to-tl from-accent-soft/[0.05] to-transparent rounded-full blur-3xl animate-float-slow pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          {/* Decorative accent line */}
          <div className="animate-fade-up w-12 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-8" />

          <p className="animate-fade-up text-sm uppercase tracking-[0.25em] text-accent mb-6 font-medium">
            1:1 Coaching
          </p>
          <h1 className="animate-fade-up font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight">
            Dein Leben ist
            <br />
            <span className="text-gradient">zu voll</span> für zu wenig.
          </h1>
          <p className="animate-fade-up-delay text-lg md:text-xl text-text-muted mt-8 max-w-2xl mx-auto leading-relaxed">
            Du funktionierst — aber du lebst nicht. Es ist Zeit, Klarheit zu
            schaffen. Für das, was wirklich zählt.
          </p>
          <div className="animate-fade-up-delay-2 mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="bg-accent text-white px-8 py-4 rounded-full text-base transition-all duration-300 hover:shadow-[0_8px_30px_-6px_rgba(184,134,11,0.4)] hover:bg-accent/90"
            >
              Kostenloses Erstgespräch
            </Link>
            <Link
              href="/coaching"
              className="border border-border text-text px-8 py-4 rounded-full text-base hover:border-accent/30 hover:bg-bg-muted transition-all duration-300"
            >
              Mehr erfahren
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.2em] text-text-muted/30 font-medium">
            Scroll
          </span>
          <div className="w-px h-8 bg-border relative overflow-hidden rounded-full">
            <div className="absolute inset-x-0 h-1/2 bg-accent/60 rounded-full animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* ─── IMAGE DIVIDER ─── */}
      <ImageDivider
        src="/images/sand-ripples.jpg"
        alt="Goldene Sandlinien — von Chaos zu Klarheit"
        height="sm"
      />

      {/* ─── PROBLEM → TRANSFORMATION (Logos) ─── */}
      <Section muted>
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl leading-tight">
              Was wäre, wenn es
              <br />
              <span className="italic text-gradient">einfacher</span> geht?
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[20%] right-[20%] h-px bg-gradient-to-r from-border via-accent/20 to-border" />

          {[
            {
              icon: (
                <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                  <circle cx="14" cy="16" r="3" className="fill-text-muted/20" />
                  <circle cx="32" cy="10" r="2.5" className="fill-text-muted/25" />
                  <circle cx="46" cy="20" r="3" className="fill-text-muted/15" />
                  <circle cx="10" cy="36" r="2" className="fill-text-muted/25" />
                  <circle cx="24" cy="42" r="3.5" className="fill-text-muted/15" />
                  <circle cx="42" cy="40" r="2.5" className="fill-text-muted/20" />
                  <circle cx="28" cy="26" r="2" className="fill-text-muted/30" />
                  <circle cx="48" cy="48" r="2" className="fill-text-muted/15" />
                </svg>
              ),
              title: "Das Chaos",
              description:
                "Zu viele Aufgaben, zu wenig Fokus. Du reagierst nur noch, statt bewusst zu gestalten. Alles fühlt sich dringend an — aber nichts kommt wirklich voran.",
            },
            {
              icon: (
                <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                  <path
                    d="M8 14L28 28L48 14"
                    className="stroke-accent/30"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 42L28 28L48 42"
                    className="stroke-accent/30"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M28 8L28 48"
                    className="stroke-accent/15"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="5"
                    className="fill-accent/10 stroke-accent/40"
                    strokeWidth="1"
                  />
                </svg>
              ),
              title: "Der Prozess",
              description:
                "Gemeinsam entschlüsseln wir, was dich blockiert. Wir sortieren, priorisieren und schaffen Strukturen, die zu deinem Leben passen.",
            },
            {
              icon: (
                <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                  <circle cx="28" cy="28" r="20" className="fill-accent/[0.04]" />
                  <circle cx="28" cy="28" r="13" className="fill-accent/[0.08]" />
                  <circle cx="28" cy="28" r="6" className="fill-accent/20" />
                  <circle cx="28" cy="28" r="2.5" className="fill-accent" />
                </svg>
              ),
              title: "Die Klarheit",
              description:
                "Weniger, aber richtig. Du weißt, was wichtig ist, triffst Entscheidungen leichter und lebst mit mehr Ruhe, Fokus und Wirksamkeit.",
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 150}>
              <div className="text-center p-8 rounded-2xl card-lift bg-bg/60 backdrop-blur-sm">
                <div className="w-16 h-16 mx-auto mb-6">{item.icon}</div>
                <h3 className="font-serif text-xl mb-3">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* ─── HOW IT WORKS (Logos) ─── */}
      <Section>
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.25em] text-accent mb-4 font-medium">
              So funktioniert es
            </p>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight">
              Drei Schritte zu
              <br />
              deiner Klarheit
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting dotted line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] border-t border-dashed border-accent/15" />

          {[
            {
              step: "01",
              title: "Erstgespräch",
              description:
                "Ein kostenloses, unverbindliches Gespräch. Wir lernen uns kennen, ich höre zu — und du spürst, ob die Chemie stimmt.",
            },
            {
              step: "02",
              title: "Dein Fahrplan",
              description:
                "Basierend auf deiner Situation entwickle ich einen individuellen Coaching-Plan. Klar, strukturiert und auf deine Ziele ausgerichtet.",
            },
            {
              step: "03",
              title: "Begleitung",
              description:
                "In regelmäßigen 1:1 Sessions arbeiten wir gemeinsam an deiner Transformation. Schritt für Schritt — in deinem Tempo.",
            },
          ].map((item, i) => (
            <FadeIn key={item.step} delay={i * 150}>
              <div className="relative">
                <div className="relative inline-block">
                  <span className="font-serif text-7xl text-accent/10 leading-none">
                    {item.step}
                  </span>
                  <div className="absolute top-3 -left-1 w-3 h-3 rounded-full bg-accent/20 border-2 border-accent/30" />
                </div>
                <h3 className="font-serif text-xl mt-2 mb-3">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* ─── ABOUT PREVIEW (Ethos) ─── */}
      <Section muted>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Photo placeholder with decorative corners */}
          <FadeIn>
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-accent/25 rounded-tl-xl z-10" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent/25 rounded-br-xl z-10" />
              <Image
                src="/images/pampas-grass.jpg"
                alt="Natürliche Textur — Coaching mit Klarheit"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/20 to-transparent" />
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-accent" />
                <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                  Über mich
                </p>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
                Ich weiß, wie sich
                <br />
                Überforderung anfühlt.
              </h2>
              <p className="text-text-muted leading-relaxed mb-4">
                Ich habe selbst erlebt, was es bedeutet, in einem Netz aus
                Verpflichtungen, Erwartungen und To-Do-Listen gefangen zu sein.
                Heute begleite ich Menschen dabei, den gleichen Weg zu gehen —
                von Chaos zu Klarheit.
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                Mit einem Hintergrund in [deine Qualifikation] und über [X]
                Jahren Erfahrung im Coaching verbinde ich Struktur mit Empathie.
              </p>
              <Link
                href="/ueber-mich"
                className="group inline-flex items-center gap-2 text-accent font-medium transition-all duration-300"
              >
                Mehr über mich
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ─── TESTIMONIALS (Ethos + Pathos) ─── */}
      <Section>
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.25em] text-accent mb-4 font-medium">
              Stimmen
            </p>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight">
              Was meine Klienten sagen
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "Ich wusste, dass etwas sich ändern muss — aber nicht wie. Das Coaching hat mir die Klarheit gegeben, die ich gebraucht habe. Heute treffe ich Entscheidungen mit Leichtigkeit.",
              name: "Anna M.",
              role: "Unternehmerin",
            },
            {
              quote:
                "Endlich habe ich das Gefühl, mein Leben wieder selbst zu steuern. Die Struktur, die wir gemeinsam aufgebaut haben, trägt mich durch den Alltag.",
              name: "Thomas K.",
              role: "Führungskraft",
            },
            {
              quote:
                "Weniger Stress, mehr Fokus, bessere Ergebnisse — und das innerhalb von 3 Monaten. Das Coaching war die beste Investition in mich selbst.",
              name: "Sarah L.",
              role: "Selbstständige",
            },
          ].map((testimonial, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="bg-bg-muted/50 rounded-2xl p-8 flex flex-col justify-between border-l-2 border-accent/20 card-lift h-full">
                <div>
                  <span className="font-serif text-5xl leading-none text-accent/15 block mb-4">
                    &ldquo;
                  </span>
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

      {/* ─── IMAGE DIVIDER ─── */}
      <ImageDivider
        src="/images/golden-water.jpg"
        alt="Goldenes Wasser — Ruhe und Klarheit"
        height="sm"
        tint="dark"
      />

      {/* ─── FINAL CTA (Pathos) ─── */}
      <Section dark>
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent-soft/40 to-transparent mx-auto mb-10" />
            <h2 className="font-serif text-3xl md:text-5xl leading-tight text-white mb-6">
              Stell dir vor, wie dein
              <br />
              Alltag aussehen{" "}
              <span className="italic text-accent-soft">könnte.</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Kein endloses Grübeln. Keine Überforderung. Stattdessen: Klarheit,
              Ruhe und das Gefühl, genau dort zu sein, wo du sein willst.
            </p>
            <Link
              href="/kontakt"
              className="inline-block bg-accent-soft text-dark px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_8px_30px_-6px_rgba(212,165,116,0.4)] hover:bg-accent-soft/90"
            >
              Lass uns sprechen
            </Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
