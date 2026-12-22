import { siteUrl } from "@/lib/site-data";

/**
 * Per-page <head> tags: title, description, canonical URL and the Open Graph /
 * Twitter tags Google, WhatsApp and Facebook read for link previews.
 * `image` may be a public path ("/og-image.jpg") or a bundled asset URL.
 */
export function pageHead({
  path,
  title,
  description,
  image,
}: {
  path: string;
  title: string;
  description: string;
  image?: string | undefined;
}) {
  const url = `${siteUrl}${path === "/" ? "/" : path}`;
  const img = !image ? `${siteUrl}/og-image.jpg` : image.startsWith("http") ? image : `${siteUrl}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: img },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Breadcrumb structured data (Home › Page) so Google can show the trail in results. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: `${siteUrl}${it.path}`,
      })),
    }),
  };
}
