/**
 * Alle Angaben, die eine echte Coachin oder ein echter Coach austauscht.
 *
 * Leere Felder werden auf der Website nicht angezeigt. So steht nirgends ein
 * Platzhalter wie „[Dein Name]", solange die Angaben fehlen.
 */

type Qualifikation = { titel: string; anbieter: string; jahr: string };
type Kennzahl = { wert: string; label: string };

export const site = {
  name: "Von Chaos zu Klarheit",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://chaos-to-clarity-three.vercel.app")
  ).replace(/\/$/, ""),
  beschreibung:
    "Persönliches 1:1 Coaching für vielbeschäftigte Menschen, die Ordnung, Ruhe und klare Entscheidungen in ihren Alltag bringen wollen. Online und nach Absprache vor Ort.",

  /**
   * true: Die Seite zeigt offen, dass sie eine Vorlage ist (Hinweis im Footer,
   * an den Beispielstimmen, im Impressum, in llms.txt und in den
   * strukturierten Daten). Vor dem echten Start auf false setzen, nachdem
   * unten alles ausgefüllt und die Beispielstimmen ersetzt sind.
   */
  vorlage: true,

  coach: {
    name: "",
    /** Ein Satz für die Startseite und „Mein Weg", z. B. Ausbildung und Erfahrung. */
    hintergrund: "",
    qualifikationen: [] as Qualifikation[],
    /** Profile, die die Person eindeutig machen (LinkedIn, Verband …). */
    profile: [] as string[],
  },

  kontakt: {
    email: "",
    telefon: "",
    standort: "",
    /** Link zu Calendly, Cal.com o. Ä. Ohne Link gibt es keinen Buchungskasten. */
    buchungslink: "",
  },

  impressum: {
    anschrift: [] as string[],
    ustId: "",
  },

  /** Nur belegbare Zahlen eintragen. Leer = der Abschnitt entfällt. */
  kennzahlen: [] as Kennzahl[],
};

export const seiten = [
  { pfad: "/", titel: "Startseite", inhalt: "Worum es geht und wie das Coaching in drei Schritten abläuft" },
  { pfad: "/coaching", titel: "1:1 Coaching", inhalt: "Für wen es passt, was enthalten ist, häufige Fragen" },
  { pfad: "/ueber-mich", titel: "Über mich", inhalt: "Weg und Werte" },
  { pfad: "/ergebnisse", titel: "Ergebnisse & Stimmen", inhalt: "Was sich durch das Coaching verändert" },
  { pfad: "/kontakt", titel: "Kontakt", inhalt: "Kostenloses Erstgespräch anfragen" },
];

export const faq = [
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
