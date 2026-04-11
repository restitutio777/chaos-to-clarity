import { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function Impressum() {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-12">
          Impressum
        </h1>

        <div className="prose prose-stone max-w-none space-y-8 text-text-muted leading-relaxed text-sm">
          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              [Dein vollständiger Name]
              <br />
              [Straße und Hausnummer]
              <br />
              [PLZ Ort]
              <br />
              [Land]
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">Kontakt</h2>
            <p>
              E-Mail: hallo@chaos-zu-klarheit.de
              <br />
              Telefon: [Deine Telefonnummer]
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              Umsatzsteuer-ID
            </h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a
              Umsatzsteuergesetz:
              <br />
              [Deine USt-IdNr.]
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p>
              [Dein vollständiger Name]
              <br />
              [Adresse wie oben]
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-text mb-2">
              Streitschlichtung
            </h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit. Wir sind nicht bereit oder
              verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
