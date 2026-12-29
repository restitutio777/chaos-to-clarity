import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { WaveDivider } from "@/components/WaveDivider";
import { RevealText } from "@/components/RevealText";
import { VorlageHinweis } from "@/components/VorlageHinweis";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ─── HERO — Full-bleed labyrinth image ─── */}
      <section className="relative min-h-screen flex items-end justify-center overflow-hidden">
        {/* Full-screen background image */}
        <Image
          src="/images/ings/ashley-batz-betmvwgycly-unsplash_web.jpg"
          alt="Steinlabyrinth am Meer — der Weg von Chaos zu Klarheit"
          fill
          priority
          className="object-cover object-center brightness-[0.6] saturate-[0.85] contrast-[1.1]"
          sizes="100vw"
        />

        {/* Layered overlays for depth + readability */}
        <div className="absolute inset-0 bg-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent" />
        {/* Warm rose tint for brand cohesion */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.08] via-transparent to-sage/[0.05] mix-blend-multiply" />

        {/* Content — anchored to lower third */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pb-28 md:pb-32 pt-40">
          {/* Decorative accent line */}
          <div className="animate-fade-up w-16 h-px bg-gradient-to-r from-transparent via-accent-soft/60 to-transparent mx-auto mb-8 animate-expand-center" />

          <p className="animate-fade-up text-sm uppercase tracking-[0.3em] text-accent-soft mb-8 font-medium">
            1:1 Coaching
          </p>

          <RevealText as="h1" className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.04] tracking-editorial text-white">
            Dein Leben ist{" "}
            <br />
            <span className="text-gradient">zu voll</span> für zu wenig.
          </RevealText>

          <p className="animate-fade-up-delay text-lg md:text-xl text-white/60 mt-10 max-w-2xl mx-auto leading-[1.7]">
            Du funktionierst — aber du lebst nicht. Es ist Zeit, Klarheit zu
            schaffen. Für das, was wirklich zählt.
          </p>

          <div className="animate-fade-up-delay-2 mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="btn-shimmer btn-press bg-accent text-white px-10 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(181,106,92,0.5)] hover:bg-accent/90"
            >
              Kostenloses Erstgespräch
            </Link>
            <Link
              href="/coaching"
              className="btn-press border border-white/25 text-white px-10 py-4.5 rounded-full text-base hover:border-white/50 hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Mehr erfahren
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-up-delay-3 z-10">
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-medium">
            Scroll
          </span>
          <div className="w-px h-10 bg-white/15 relative overflow-hidden rounded-full">
            <div className="absolute inset-x-0 h-1/3 bg-accent-soft/70 rounded-full animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* ─── WAVE DIVIDER: Warm texture (hero → process) ─── */}
      <WaveDivider
        src="/images/ings/zac-durant-_6hzpu9hyfg-unsplash_web.jpg"
        alt="Mensch im goldenen Sonnenuntergang — Freiheit und Klarheit"
        height="sm"
      />

      {/* ─── PROBLEM → TRANSFORMATION (Logos) ─── */}
      <Section muted glow>
        <FadeIn>
          <div className="text-center mb-16">
            <RevealText as="h2" className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial">
              Was wäre, wenn es{" "}
              <br />
              <span className="italic text-gradient">einfacher</span> geht?
            </RevealText>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
          {/* Connecting line (desktop) — draws itself */}
          <div className="hidden md:block absolute top-[52px] left-[20%] right-[20%]">
            <FadeIn>
              <div className="h-px bg-gradient-to-r from-border via-accent/20 to-border animate-expand-center" />
            </FadeIn>
          </div>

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
              direction: "left" as const,
            },
            {
              icon: (
                <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                  <path d="M8 14L28 28L48 14" className="stroke-accent/30" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M8 42L28 28L48 42" className="stroke-accent/30" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M28 8L28 48" className="stroke-accent/15" strokeWidth="1" strokeDasharray="2 3" />
                  <circle cx="28" cy="28" r="5" className="fill-accent/10 stroke-accent/40" strokeWidth="1" />
                </svg>
              ),
              title: "Der Prozess",
              description:
                "Gemeinsam entschlüsseln wir, was dich blockiert. Wir sortieren, priorisieren und schaffen Strukturen, die zu deinem Leben passen.",
              direction: "up" as const,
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
              direction: "right" as const,
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 150} direction={item.direction} scale rotate>
              <div className="text-center p-8 rounded-2xl card-lift glass-card">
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
      <Section glow>
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.25em] text-accent mb-4 font-medium">
              So funktioniert es
            </p>
            <RevealText as="h2" className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial">
              Drei Schritte zu{" "}
              <br />
              deiner Klarheit
            </RevealText>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting dotted line (desktop) — animated */}
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%]">
            <FadeIn>
              <div className="border-t border-dashed border-accent/15 animate-expand-center" />
            </FadeIn>
          </div>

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
            <FadeIn key={item.step} delay={i * 200} scale>
              <div className="relative">
                <div className="relative inline-block">
                  <RevealText delay={i * 200}>
                    <span className="font-serif text-7xl text-accent/10 leading-none">
                      {item.step}
                    </span>
                  </RevealText>
                  <div className="absolute top-3 -left-1 w-3 h-3 rounded-full bg-accent/20 border-2 border-accent/30 animate-pulse-settle" style={{ animationDelay: `${i * 200 + 400}ms` }} />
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
          {/* Photo with animated corner brackets */}
          <FadeIn direction="left">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-accent/25 rounded-tl-xl z-10 animate-corner-tl" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent/25 rounded-br-xl z-10 animate-corner-br" />
              <Image
                src="/images/ings/charlesdeluvio-rrwivqzlm7k-unsplash_web.jpg"
                alt="Persönliches Coaching-Gespräch — vertrauensvolle Atmosphäre"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/20 to-transparent" />
            </div>
          </FadeIn>

          <FadeIn delay={200} direction="right">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-accent animate-label-line" />
                <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                  Über mich
                </p>
              </div>
              <RevealText as="h2" className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-6">
                Ich weiß, wie sich{" "}
                <br />
                Überforderung anfühlt.
              </RevealText>
              <p className="text-text-muted leading-relaxed mb-4">
                Ich habe selbst erlebt, was es bedeutet, in einem Netz aus
                Verpflichtungen, Erwartungen und To-Do-Listen gefangen zu sein.
                Heute begleite ich Menschen dabei, den gleichen Weg zu gehen —
                von Chaos zu Klarheit.
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                {site.coach.hintergrund && `${site.coach.hintergrund} `}
                In meinen Coachings verbinde ich Struktur mit Empathie.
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

      {/* ─── TESTIMONIALS (Ethos + Pathos) — gathering into unity ─── */}
      <Section>
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.25em] text-accent mb-4 font-medium">
              Stimmen
            </p>
            <RevealText as="h2" className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial">
              Was meine Klienten sagen
            </RevealText>
            <VorlageHinweis className="max-w-xl mx-auto mt-8">
              Beispieltexte dieser Vorlage. Hier stehen später echte Stimmen.
            </VorlageHinweis>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "Ich wusste, dass etwas sich ändern muss — aber nicht wie. Das Coaching hat mir die Klarheit gegeben, die ich gebraucht habe. Heute treffe ich Entscheidungen mit Leichtigkeit.",
              name: "Anna M.",
              role: "Unternehmerin",
              direction: "left" as const,
            },
            {
              quote:
                "Endlich habe ich das Gefühl, mein Leben wieder selbst zu steuern. Die Struktur, die wir gemeinsam aufgebaut haben, trägt mich durch den Alltag.",
              name: "Thomas K.",
              role: "Führungskraft",
              direction: "up" as const,
            },
            {
              quote:
                "Weniger Stress, mehr Fokus, bessere Ergebnisse — und das innerhalb von 3 Monaten. Das Coaching war die beste Investition in mich selbst.",
              name: "Sarah L.",
              role: "Selbstständige",
              direction: "right" as const,
            },
          ].map((testimonial, i) => (
            <FadeIn key={i} delay={i * 120} direction={testimonial.direction} scale>
              <div className="glass-card rounded-2xl p-8 flex flex-col justify-between border-l-2 border-accent/25 card-lift h-full relative overflow-hidden">
                <div>
                  <span className="font-serif text-6xl leading-none text-accent/15 block mb-4 animate-quote-scale" style={{ animationDelay: `${i * 120 + 300}ms` }}>
                    &ldquo;
                  </span>
                  <p className="text-text-muted leading-[1.75] italic hanging-quote">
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

      {/* ─── WAVE DIVIDER: Golden Water (clarity phase) ─── */}
      <WaveDivider
        src="/images/ings/christin-hume-hcfwew744z4-unsplash_web.jpg"
        alt="Warme Atmosphäre — konzentriertes Arbeiten"
        height="sm"
        tint="dark"
      />

      {/* ─── FINAL CTA (Pathos) — maximum stillness ─── */}
      <Section dark>
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto relative">
            {/* Subtle living glow behind the content */}
            <div className="absolute inset-0 -m-20 bg-radial-[circle_at_center] from-accent/[0.04] to-transparent animate-glow-pulse pointer-events-none" />

            {/* Line expands from center */}
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent-soft/40 to-transparent mx-auto mb-10 animate-expand-center" />

            <RevealText as="h2" delay={200} className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial text-white mb-8">
              Stell dir vor, wie dein{" "}
              <br />
              Alltag aussehen{" "}
              <span className="italic text-accent-soft">könnte.</span>
            </RevealText>

            <FadeIn delay={400}>
              <p className="text-white/45 text-lg md:text-xl leading-[1.7] mb-12 max-w-xl mx-auto">
                Kein endloses Grübeln. Keine Überforderung. Stattdessen: Klarheit,
                Ruhe und das Gefühl, genau dort zu sein, wo du sein willst.
              </p>
            </FadeIn>

            <FadeIn delay={600}>
              <Link
                href="/kontakt"
                className="btn-shimmer btn-press inline-block bg-accent-soft text-dark px-10 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(228,200,188,0.45)] hover:bg-accent-soft/90 relative"
              >
                Lass uns sprechen
              </Link>
            </FadeIn>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
