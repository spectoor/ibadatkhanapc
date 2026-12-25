/** Balise <script> native : le JSON-LD doit figurer dans le HTML servi, ce que next/script ne garantit pas. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
