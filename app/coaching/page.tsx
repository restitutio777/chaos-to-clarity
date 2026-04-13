import { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { Accordion } from "@/components/Accordion";
import { ImageDivider } from "@/components/ImageDivider";

export const metadata: Metadata = {
  title: "1:1 Coaching",
  description:
    "Persönliches 1:1 Coaching für vielbeschäftigte Menschen. Von Überforderung zu Klarheit — in deinem Tempo.",
};

const faqItems = [
  {
    question: "Wie läuft das Erstgespräch ab?",
    answer:
      "Das Erstgespräch dauert ca. 30 Minuten und ist kostenlos. Wir lernen uns kennen, du erzählst mir von deiner Situation und wir schauen gemeinsam, ob und wie ich dich unterstützen kann.",
  },
  {
    question: "Wie oft finden die Sessions statt?",
    answer:
      "Das kommt auf deine Bedürfnisse an. In der Regel treffen wir uns alle 1–2 Wochen. Den Rhythmus stimmen wir individuell ab.",
  },
  {
    question: "Online oder persönlich?",
    answer:
      "Beides ist möglich. Die meisten Klienten schätzen die Flexibilität von Online-Sessions via Zoom. Persönliche Treffen sind nach Absprache ebenfalls möglich.",
  },
  {
    question: "Wie lange dauert ein Coaching-Prozess?",
    answer:
      "Ein typischer Prozess dauert 3–6 Monate. Manche Klienten spüren bereits nach den ersten Sessions eine deutliche Veränderung. Es geht nicht um Dauer, sondern um Tiefe.",
  },
];

export default function Coaching() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-accent" />
              <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                1:1 Coaching
              </p>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6">
              Dein persönlicher Weg
              <br />
              <span className="italic text-gradient">zu mehr Klarheit.</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Kein Programm von der Stange. Sondern ein individueller Prozess,
              der genau dort ansetzt, wo du gerade stehst.
            </p>
          </div>
        </div>
      </section>

      {/* Image divider */}
      <ImageDivider
        src="/images/ings/christin-hume-hcfwew744z4-unsplash_web.jpg"
        alt="Frau arbeitet konzentriert am Laptop — Coaching-Arbeit"
        height="sm"
      />

      {/* For whom */}
      <Section muted>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <FadeIn>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-6">
                Für wen ist das Coaching?
              </h2>
              <p className="text-text-muted leading-relaxed">
                Das Coaching ist für dich, wenn du dich in einem oder mehreren
                dieser Punkte wiedererkennst:
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="space-y-5">
              {[
                "Du fühlst dich ständig unter Druck und weißt nicht, wo du anfangen sollst.",
                "Du triffst Entscheidungen nur schwer, weil alles gleich wichtig erscheint.",
                "Du sehnst dich nach mehr Ruhe, Fokus und Richtung im Alltag.",
                "Du weißt, dass es so nicht weitergehen kann — aber allein findest du keinen Weg.",
                "Du bist bereit, etwas zu verändern und in dich selbst zu investieren.",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5 border border-accent/20 group-hover:bg-accent/20 transition-colors duration-300">
                    <svg
                      className="w-3 h-3 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* What you get */}
      <Section>
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial">
              Was dich erwartet
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Tiefgehende 1:1 Sessions",
              description:
                "Regelmäßige, 60-minütige Coaching-Gespräche — persönlich oder online. Ein geschützter Raum nur für dich.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                />
              ),
            },
            {
              title: "Individueller Fahrplan",
              description:
                "Kein Schema F. Dein Coaching-Plan wird maßgeschneidert auf deine Situation, deine Ziele und dein Tempo.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                />
              ),
            },
            {
              title: "Zwischen-Session-Support",
              description:
                "Fragen und Gedanken, die zwischen den Sessions auftauchen? Per Nachricht bin ich für dich erreichbar.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              ),
            },
            {
              title: "Werkzeuge & Übungen",
              description:
                "Praktische Tools und Reflexionsübungen, die du sofort in deinen Alltag integrieren kannst.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.42 15.17l-5.384 3.161c-.547.322-1.22-.1-1.075-.725l1.022-5.604a1.125 1.125 0 00-.302-1.005L1.407 7.007c-.452-.44-.201-1.196.4-1.283l5.635-.82a1.125 1.125 0 00.848-.632L10.4 1.2a.625.625 0 011.2 0l2.11 4.071c.148.287.425.488.748.532l5.635.82c.601.087.852.843.4 1.283l-4.274 3.99a1.125 1.125 0 00-.302 1.005l1.022 5.604c.145.625-.528 1.047-1.075.725l-5.384-3.161a1.125 1.125 0 00-1.176 0z"
                />
              ),
            },
          ].map((feature, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="p-8 border border-border rounded-2xl card-lift bg-bg h-full">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-5 border border-accent/15">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="font-serif text-lg mb-2">{feature.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section muted>
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight tracking-editorial mb-6">
              Investition in dich
            </h2>
            <p className="text-text-muted leading-relaxed mb-12">
              Die genauen Konditionen besprechen wir persönlich, da jeder
              Coaching-Prozess individuell ist. Was ich dir sagen kann:
            </p>

            <div className="bg-white rounded-2xl p-10 border border-accent/15 text-left glow-gold relative overflow-hidden">
              {/* Accent gradient bar at top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent/40 via-accent to-accent/40" />

              <h3 className="font-serif text-2xl mb-2">1:1 Coaching-Paket</h3>
              <p className="text-text-muted text-sm mb-8">
                Individuell zugeschnitten auf deine Situation
              </p>

              <div className="space-y-3.5 mb-10">
                {[
                  "Kostenloses Erstgespräch (30 Min.)",
                  "Regelmäßige 1:1 Sessions (60 Min.)",
                  "Individueller Coaching-Fahrplan",
                  "Zwischen-Session-Support per Nachricht",
                  "Praktische Werkzeuge & Übungen",
                  "Flexible Termingestaltung",
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-center">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-3 h-3 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </div>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/kontakt"
                className="btn-shimmer btn-press inline-block w-full text-center bg-accent text-white px-8 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(181,115,106,0.4)] hover:bg-accent/90"
              >
                Kostenloses Erstgespräch buchen
              </Link>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* Image divider */}
      <ImageDivider
        src="/images/ings/smiling-creative-businesswoman-going-through-paperwork-talking-her-female-colleague-office_web.jpg"
        alt="Zwei Frauen im persönlichen Coaching-Gespräch"
        height="sm"
      />

      {/* FAQ */}
      <Section>
        <FadeIn>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-editorial mb-12 text-center">
              Häufige Fragen
            </h2>
            <Accordion items={faqItems} />
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
