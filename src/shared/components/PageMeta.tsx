import { Helmet } from "react-helmet-async";

const SITE = "https://cyberprostudent.life";

interface PageMetaProps {
  title: string;
  description: string;
  /** Route path, e.g. "/legislacao". Defaults to "/". */
  path?: string;
  /** Optional JSON-LD structured data. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** og:type, defaults to "website". */
  ogType?: string;
}

/**
 * Per-route head tags. Provides a unique title, description, canonical,
 * and og:url so each page is distinguishable to crawlers / social previews.
 *
 * Title is truncated to keep under 60 chars (search snippet limit).
 * Description is clamped to 50–160 chars.
 */
export function PageMeta({ title, description, path = "/", jsonLd, ogType = "website" }: PageMetaProps) {
  const t = title.length > 60 ? title.slice(0, 57) + "…" : title;
  const d =
    description.length > 160
      ? description.slice(0, 157) + "…"
      : description.length < 50
        ? description.padEnd(50, " ")
        : description;
  const url = `${SITE}${path}`;
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d.trim()} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d.trim()} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d.trim()} />
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
