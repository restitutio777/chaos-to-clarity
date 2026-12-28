import { site } from "@/lib/site";

/**
 * Nimmt das Kontaktformular an und verschickt es per Resend.
 *
 * Env (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  Pflicht
 *   CONTACT_TO      Empfänger, sonst `kontakt.email` aus lib/site.ts
 *   CONTACT_FROM    Pflicht, Absender auf einer bei Resend bestätigten Domain
 *
 * Fehlt etwas davon, antwortet die Route mit 503 und das Formular sagt offen,
 * dass nichts gesendet wurde. Eine Nachricht geht nie still verloren.
 */
const text = (wert: unknown, max: number) =>
  typeof wert === "string" ? wert.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let daten: Record<string, unknown>;
  try {
    daten = Object(await request.json());
  } catch {
    return Response.json({ fehler: "eingabe" }, { status: 400 });
  }

  // Honeypot: Menschen sehen das Feld nicht
  if (text(daten.website, 200)) return Response.json({ ok: true });

  const name = text(daten.name, 120).replace(/[\r\n]+/g, " ");
  const email = text(daten.email, 200);
  const nachricht = text(daten.message, 5000);
  if (!name || !nachricht || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ fehler: "eingabe" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO || site.kontakt.email;
  if (!key || !from || !to) {
    return Response.json({ fehler: "nicht-eingerichtet" }, { status: 503 });
  }

  try {
    const antwort = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `Anfrage Erstgespräch: ${name}`,
        text: `Name: ${name}\nE-Mail: ${email}\n\n${nachricht}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!antwort.ok) throw new Error(`Resend ${antwort.status}`);
  } catch (e) {
    console.error("Kontaktformular:", e);
    return Response.json({ fehler: "versand" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
