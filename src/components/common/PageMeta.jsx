// PageMeta: the browser-tab title and the search-engine description for a page.
// React puts these into <head> by itself. Example: <PageMeta meta={content.meta} />
//   meta → { title: "Experiences — Outdoor Classroom", description: "…" } from the page's JSON
export default function PageMeta({ meta }) {
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
    </>
  );
}
