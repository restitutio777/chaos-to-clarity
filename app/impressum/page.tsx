import { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

const h2 = "font-serif text-xl text-text mb-2";

export default function Impressum() {
  const { coach, kontakt, impressum } = site;
  const vollstaendig = coach.name && impressum.anschrift.length > 0 && kontakt.email;

  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-12">
          Impressum
        </h1>

        {!vollstaendig ? (
          <p className="text-text-muted leading-relaxed">
            Diese Website ist eine Vorlage. Es steht noch kein Anbieter
            dahinter. Vor dem Start stehen hier Name, Anschrift und Kontaktdaten
            nach § 5 DDG.
          </p>
        ) : (
          <div className="prose prose-stone max-w-none space-y-8 text-text-muted leading-relaxed text-sm">
            <div>
              <h2 className={h2}>Angaben gemäß § 5 DDG</h2>
              <p className="whitespace-pre-line">
                {[coach.name, ...impressum.anschrift].join("\n")}
              </p>
            </div>

            <div>
              <h2 className={h2}>Kontakt</h2>
              <p>
                E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
                {kontakt.telefon && (
                  <>
                    <br />
                    Telefon: {kontakt.telefon}
                  </>
                )}
              </p>
            </div>

            {impressum.ustId && (
              <div>
                <h2 className={h2}>Umsatzsteuer-ID</h2>
                <p>
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                  Umsatzsteuergesetz: {impressum.ustId}
                </p>
              </div>
            )}

            <div>
              <h2 className={h2}>
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p>{coach.name}, Anschrift wie oben</p>
            </div>

            <div>
              <h2 className={h2}>Streitschlichtung</h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an
                Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
