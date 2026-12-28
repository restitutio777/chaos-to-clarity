export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // „<" maskieren, damit kein Text das Script-Element schließen kann
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
