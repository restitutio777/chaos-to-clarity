import { Metadata } from "next";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { ImageDivider } from "@/components/ImageDivider";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Nimm Kontakt auf und vereinbare ein kostenloses Erstgespräch. Dein erster Schritt zu mehr Klarheit.",
};

export default function Kontakt() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-accent" />
              <p className="text-sm uppercase tracking-[0.25em] text-accent font-medium">
                Kontakt
              </p>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6">
              Lass uns
              <br />
              <span className="italic text-gradient">sprechen.</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Der wichtigste Schritt ist der erste. Schreib mir eine Nachricht
              oder buche direkt ein kostenloses Erstgespräch.
            </p>
          </div>
        </div>
      </section>

      {/* Image divider */}
      <ImageDivider
        src="/images/ings/ashley-batz-betmvwgycly-unsplash_web.jpg"
        alt="Steinlabyrinth am Meer — der erste Schritt zu Klarheit"
        height="sm"
      />

      {/* Contact form + info */}
      <Section muted>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Form */}
          <FadeIn>
            <div>
              <h2 className="font-serif text-2xl mb-6">Nachricht senden</h2>
              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-text-muted mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all duration-300 placeholder:text-text-muted/40"
                    placeholder="Dein vollständiger Name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-text-muted mb-2"
                  >
                    E-Mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all duration-300 placeholder:text-text-muted/40"
                    placeholder="deine@email.de"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-text-muted mb-2"
                  >
                    Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all duration-300 resize-none placeholder:text-text-muted/40"
                    placeholder="Erzähl mir kurz, was dich gerade beschäftigt und was du dir vom Coaching erhoffst..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shimmer btn-press w-full bg-accent text-white px-8 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(181,115,106,0.4)] hover:bg-accent/90"
                >
                  Nachricht senden
                </button>

                <p className="text-xs text-text-muted/60 text-center">
                  Ich melde mich innerhalb von 24 Stunden bei dir.
                </p>
              </form>
            </div>
          </FadeIn>

          {/* Info */}
          <FadeIn delay={200}>
            <div>
              <h2 className="font-serif text-2xl mb-6">
                Oder direkt ein Gespräch buchen
              </h2>
              <p className="text-text-muted leading-relaxed mb-8">
                Du möchtest nicht warten? Buche dir direkt einen Termin für ein
                kostenloses, 30-minütiges Erstgespräch.
              </p>

              {/* Booking placeholder */}
              <div className="bg-white border border-border rounded-2xl p-10 text-center mb-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-accent/10 flex items-center justify-center border border-accent/15">
                  <svg
                    className="w-6 h-6 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                    />
                  </svg>
                </div>
                <p className="text-sm text-text-muted mb-2">
                  Hier wird dein Buchungskalender eingebettet
                </p>
                <p className="text-xs text-text-muted/40">
                  (Calendly, Cal.com oder ähnlich)
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-5">
                <h3 className="font-serif text-lg">Kontaktdaten</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-center group">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 border border-accent/15 group-hover:bg-accent/15 transition-colors duration-300">
                      <svg
                        className="w-4 h-4 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-text-muted">
                      hallo@chaos-zu-klarheit.de
                    </span>
                  </div>
                  <div className="flex gap-4 items-center group">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 border border-accent/15 group-hover:bg-accent/15 transition-colors duration-300">
                      <svg
                        className="w-4 h-4 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-text-muted">
                      [Dein Standort], Deutschland / Österreich / Schweiz
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
