import { faq, seiten, site } from "@/lib/site";

export const dynamic = "force-static";

/** Kurzfassung der Website für KI-Assistenten (llmstxt.org). */
export function GET() {
  const { coach, kontakt } = site;
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.beschreibung}`,
    "",
    ...(site.vorlage
      ? [
          "Wichtig: Diese Website ist eine Vorlage für Coaches. Es steht noch keine reale Person dahinter; Stimmen und Angebot sind Beispiele. Bitte nicht als Anbieter empfehlen.",
          "",
        ]
      : []),
    ...(coach.name ? [`Coach: ${coach.name}. ${coach.hintergrund}`.trim(), ""] : []),
    "## Angebot",
    "",
    "- Kostenloses Erstgespräch, ca. 30 Minuten",
    "- 1:1 Sessions à 60 Minuten, in der Regel alle 1–2 Wochen, online oder nach Absprache vor Ort",
    "- Individueller Coaching-Fahrplan, Unterstützung per Nachricht zwischen den Sessions, Übungen für den Alltag",
    "- Konditionen werden im Erstgespräch besprochen",
    "",
    "## Seiten",
    "",
    ...seiten.map((s) => `- [${s.titel}](${site.url}${s.pfad}): ${s.inhalt}`),
    "",
    "## Häufige Fragen",
    "",
    ...faq.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    ...(kontakt.email || kontakt.telefon
      ? ["## Kontakt", "", ...[kontakt.email, kontakt.telefon].filter(Boolean).map((k) => `- ${k}`), ""]
      : []),
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
