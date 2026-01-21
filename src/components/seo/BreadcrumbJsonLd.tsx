import { useLocale } from "next-intl";

interface IBreadcrumbJsonLd{
    items?:any
}

export function BreadcrumbJsonLd({ items }:IBreadcrumbJsonLd) {
  const locale = useLocale();
  const baseUrl = "https://example.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items?.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${baseUrl}/${locale}${item.path}`
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
