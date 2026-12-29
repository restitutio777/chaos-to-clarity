import { Metadata } from "next";
import { Section } from "@/components/Section";
import { FadeIn } from "@/components/FadeIn";
import { ImageDivider } from "@/components/ImageDivider";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { VorlageHinweis } from "@/components/VorlageHinweis";
import { breadcrumb } from "@/lib/jsonld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Nimm Kontakt auf und vereinbare ein kostenloses Erstgespräch. Dein erster Schritt zu mehr Klarheit.",
};

export default function Kontakt() {
  return (
    <>
      <JsonLd data={breadcrumb("/kontakt")} />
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
              Lass uns{" "}
              <br />
              <span className="italic text-gradient">sprechen.</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Der wichtigste Schritt ist der erste. Schreib mir eine Nachricht
              {site.kontakt.buchungslink
                ? " oder buche direkt ein kostenloses Erstgespräch."
                : ", und wir vereinbaren ein kostenloses Erstgespräch."}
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
              <VorlageHinweis className="mb-6">
                Diese Seite ist eine Vorlage. Das Formular ist noch nicht mit
                einem Postfach verbunden.
              </VorlageHinweis>
              <ContactForm email={site.kontakt.email} />
            </div>
          </FadeIn>

          {/* Info */}
          <FadeIn delay={200}>
            <div>
              <h2 className="font-serif text-2xl mb-6">
                So läuft das Erstgespräch ab
              </h2>
              <p className="text-text-muted leading-relaxed mb-8">
                Das Gespräch ist kostenlos und dauert ca. 30 Minuten, online
                oder nach Absprache persönlich. Du erzählst mir von deiner
                Situation, und wir schauen gemeinsam, ob und wie ich dich
                unterstützen kann.
              </p>
              {site.kontakt.buchungslink && (
                <a
                  href={site.kontakt.buchungslink}
                  className="btn-press inline-block border border-accent/30 text-accent px-8 py-4 rounded-full text-base mb-10 hover:bg-accent/5 transition-all duration-300"
                >
                  Termin direkt buchen
                </a>
              )}

              {/* Contact details */}
              {(site.kontakt.email || site.kontakt.standort) && (
              <div className="space-y-5">
                <h3 className="font-serif text-lg">Kontaktdaten</h3>
                <div className="space-y-4">
                  {site.kontakt.email && (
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
                    <a href={`mailto:${site.kontakt.email}`} className="text-sm text-text-muted hover:text-accent">
                      {site.kontakt.email}
                    </a>
                  </div>
                  )}
                  {site.kontakt.standort && (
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
                      {site.kontakt.standort}
                    </span>
                  </div>
                  )}
                </div>
              </div>
              )}
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
