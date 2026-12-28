# Von Chaos zu Klarheit

Website-Vorlage für Coaches im deutschsprachigen Raum: Startseite, Angebot mit FAQ, Über mich, Stimmen,
Kontakt, Rechtsseiten. Next.js 16 (App Router), React 19, Tailwind 4.

Live: https://chaos-to-clarity-three.vercel.app

**Stand:** Vorlage ohne reale Person. Stimmen und Angebot sind Beispiele, darauf weist die Seite selbst hin.

## Befehle

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Für eine echte Person einrichten

1. `lib/site.ts` ausfüllen: Name, Hintergrund, Qualifikationen, Kontakt, Anschrift. Leere Felder werden
   nicht angezeigt.
2. Die Beispielstimmen in `app/page.tsx` und `app/ergebnisse/page.tsx` durch echte ersetzen (oder löschen).
   Kennzahlen in `lib/site.ts` nur eintragen, wenn sie belegbar sind.
3. Kontaktformular verbinden: in Vercel `RESEND_API_KEY`, `CONTACT_FROM` und `CONTACT_TO` setzen
   (siehe `app/api/kontakt/route.ts`). Ohne diese Werte sagt das Formular, dass nichts gesendet wurde.
4. Datenschutzerklärung prüfen lassen.
5. In `lib/site.ts` `vorlage: false` setzen. Damit verschwinden die Hinweise, und Person und Angebot
   erscheinen in den strukturierten Daten.
6. Eigene Domain in Vercel verbinden. Canonical, Sitemap und llms.txt übernehmen sie beim nächsten Deploy.

## Auffindbarkeit

- `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts` entstehen aus `lib/site.ts`.
- `lib/jsonld.ts`: WebSite, Person, Service, FAQPage, BreadcrumbList. Keine Bewertungen auszeichnen,
  solange die Stimmen Beispiele sind.
- Neue Seite: in `seiten` in `lib/site.ts` eintragen, sonst fehlt sie in Sitemap und llms.txt.
