import { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: { index: false, follow: true },
};

export default function Datenschutz() {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-12">
          Datenschutz&shy;erklärung
        </h1>

        <div className="space-y-8 text-text-muted leading-relaxed text-sm">
          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              1. Datenschutz auf einen Blick
            </h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              2. Verantwortliche Stelle
            </h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
              <br />
              <br />
              {site.coach.name && site.impressum.anschrift.length > 0 ? (
                <span className="whitespace-pre-line">
                  {[
                    site.coach.name,
                    ...site.impressum.anschrift,
                    `E-Mail: ${site.kontakt.email}`,
                  ].join("\n")}
                </span>
              ) : (
                "Diese Website ist eine Vorlage. Vor dem Start steht hier der Anbieter mit Anschrift und E-Mail-Adresse."
              )}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              3. Datenerfassung auf dieser Website
            </h2>
            <h3 className="font-medium text-text text-sm mb-1">
              Kontaktformular
            </h3>
            <p className="mb-4">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden
              Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort
              angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für
              den Fall von Anschlussfragen bei uns gespeichert. Diese Daten
              geben wir nicht ohne Ihre Einwilligung weiter.
            </p>

            <h3 className="font-medium text-text text-sm mb-1">
              Server-Log-Dateien
            </h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch
              Informationen in so genannten Server-Log-Dateien, die Ihr Browser
              automatisch an uns übermittelt.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              4. Ihre Rechte
            </h2>
            <p>
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über
              Ihre gespeicherten personenbezogenen Daten, deren Herkunft und
              Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf
              Berichtigung, Sperrung oder Löschung dieser Daten.
            </p>
          </div>

          {site.vorlage && (
            <p className="pt-4 border-t border-border">
              Diese Datenschutzerklärung ist ein Mustertext und muss vor dem
              Start geprüft und ergänzt werden.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
