import { faq, seiten, site } from "./site";

const id = (name: string) => `${site.url}/#${name}`;

/** Knoten, die auf jeder Seite stehen. Person und Angebot erst, wenn es sie wirklich gibt. */
export function siteGraph() {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "de",
      description: site.vorlage
        ? `Website-Vorlage für Coaches. Beispielangebot: ${site.beschreibung}`
        : site.beschreibung,
      ...(site.vorlage && { creativeWorkStatus: "Vorlage" }),
      ...(site.coach.name && { publisher: { "@id": id("coach") } }),
    },
  ];

  if (site.coach.name && !site.vorlage) {
    graph.push(
      {
        "@type": "Person",
        "@id": id("coach"),
        name: site.coach.name,
        jobTitle: "Coach",
        url: `${site.url}/ueber-mich`,
        ...(site.coach.hintergrund && { description: site.coach.hintergrund }),
        ...(site.kontakt.email && { email: site.kontakt.email }),
        ...(site.kontakt.telefon && { telephone: site.kontakt.telefon }),
        ...(site.coach.profile.length > 0 && { sameAs: site.coach.profile }),
        ...(site.coach.qualifikationen.length > 0 && {
          hasCredential: site.coach.qualifikationen.map((q) => ({
            "@type": "EducationalOccupationalCredential",
            name: q.titel,
            recognizedBy: { "@type": "Organization", name: q.anbieter },
          })),
        }),
      },
      {
        "@type": "Service",
        "@id": id("coaching"),
        name: "1:1 Coaching",
        serviceType: "Coaching",
        description: site.beschreibung,
        url: `${site.url}/coaching`,
        provider: { "@id": id("coach") },
        areaServed: ["DE", "AT", "CH"],
        availableLanguage: "de",
      },
    );
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/coaching#faq`,
    inLanguage: "de",
    isPartOf: { "@id": id("website") },
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumb(pfad: string) {
  const seite = seiten.find((s) => s.pfad === pfad);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: seite?.titel ?? pfad, item: `${site.url}${pfad}` },
    ],
  };
}
