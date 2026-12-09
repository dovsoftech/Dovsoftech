/** Injecte des données structurées (JSON-LD) dans la page. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // « < » échappé pour éviter toute fermeture de balise prématurée.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
