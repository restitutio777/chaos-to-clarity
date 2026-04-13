import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { ImageDivider } from "@/components/ImageDivider";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Erfahre mehr über meinen Weg — von der eigenen Überforderung hin zur Berufung, Menschen in Klarheit zu begleiten.",
};

export default function UeberMich() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-accent" />
              <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                Über mich
              </p>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6">
              Ich glaube daran, dass
              <br />
              <span className="italic text-gradient">weniger mehr ist.</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Mein Name ist [Dein Name]. Ich begleite vielbeschäftigte Menschen
              dabei, ihr Leben zu vereinfachen — und die Dinge zu finden, die
              wirklich zählen.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <Section muted>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeIn>
            <div className="aspect-[4/5] rounded-2xl overflow-hidden order-2 md:order-1 relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-accent/25 rounded-tl-xl z-10" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent/25 rounded-br-xl z-10" />
              <Image
                src="/images/ings/medium-shot-people-learning-job_web.jpg"
                alt="Professionelle Coaching-Atmosphäre — gemeinsam wachsen"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/10 to-transparent" />
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-6">
                Mein Weg
              </h2>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  Es gab eine Zeit, in der ich selbst kaum noch wusste, was mir
                  wichtig ist. Mein Kalender war voll, mein Kopf noch voller —
                  und trotzdem hatte ich das Gefühl, auf der Stelle zu treten.
                </p>
                <p>
                  Der Wendepunkt kam, als ich erkannte: Das Problem war nicht,
                  dass ich zu wenig tat. Es war, dass ich zu viel vom Falschen
                  tat. Ich brauchte keine neuen Strategien — ich brauchte
                  Klarheit.
                </p>
                <p>
                  Heute ist es meine Berufung, genau diese Klarheit für andere
                  zu schaffen. Mit [X] Jahren Erfahrung in [Bereich] und
                  fundierter Ausbildung in [Coaching-Methode/Zertifizierung]
                  begleite ich Menschen, die bereit sind für echte Veränderung.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial">
              Meine Werte
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              letter: "E",
              title: "Ehrlichkeit",
              description:
                "Ich sage dir, was ich denke — klar und respektvoll. Echte Veränderung braucht echte Gespräche.",
            },
            {
              letter: "E",
              title: "Einfachheit",
              description:
                "Komplexität ist nicht das Ziel. Ich helfe dir, den einfachsten Weg zu finden — nicht den kompliziertesten.",
            },
            {
              letter: "E",
              title: "Eigenverantwortung",
              description:
                "Ich gebe dir keine Antworten vor. Ich begleite dich dabei, deine eigenen zu finden — und danach zu handeln.",
            },
          ].map((value, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="p-8 border border-border rounded-2xl card-lift relative overflow-hidden">
                {/* Decorative large letter */}
                <span className="absolute -top-4 -right-2 font-serif text-[120px] leading-none text-accent/[0.04] pointer-events-none select-none">
                  {value.letter}
                </span>
                <div className="relative">
                  <h3 className="font-serif text-xl mb-3">{value.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Image divider */}
      <ImageDivider
        src="/images/golden-field.jpg"
        alt="Goldenes Licht über einem Feld — Klarheit am Horizont"
        height="sm"
      />

      {/* Credentials */}
      <Section muted>
        <FadeIn>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-10">
              Qualifikationen
            </h2>
            <div className="space-y-0">
              {[
                {
                  title: "[Zertifizierung / Ausbildung]",
                  org: "[Institution]",
                  year: "[Jahr]",
                },
                {
                  title: "[Studium / Abschluss]",
                  org: "[Universität]",
                  year: "[Jahr]",
                },
                {
                  title: "[Weiterbildung / Zusatzausbildung]",
                  org: "[Anbieter]",
                  year: "[Jahr]",
                },
              ].map((cred, i) => (
                <div
                  key={i}
                  className="flex gap-6 items-start py-6 border-b border-border last:border-0"
                >
                  {/* Timeline dot and line */}
                  <div className="flex flex-col items-center shrink-0 pt-1.5">
                    <div className="w-3 h-3 rounded-full bg-accent/20 border-2 border-accent/40" />
                    {i < 2 && (
                      <div className="w-px h-full bg-border mt-2" />
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between flex-1">
                    <div>
                      <p className="font-medium">{cred.title}</p>
                      <p className="text-text-muted text-sm">{cred.org}</p>
                    </div>
                    <p className="text-text-muted text-sm mt-1 sm:mt-0">
                      {cred.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* CTA */}
      <Section>
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent mx-auto mb-8" />
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-6">
              Klingt das nach dem, was du brauchst?
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              Lass uns in einem kostenlosen Erstgespräch herausfinden, ob wir
              zueinander passen.
            </p>
            <Link
              href="/kontakt"
              className="btn-shimmer btn-press inline-block bg-accent text-white px-10 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(181,115,106,0.4)] hover:bg-accent/90"
            >
              Erstgespräch vereinbaren
            </Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
