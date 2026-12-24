import { site } from "@/config/site";

// Structured data built from the config. Organization, not LocalBusiness: an exporter has no
// shop to visit. No aggregateRating and no review, ever.
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo.png`,
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps a value from closing the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
