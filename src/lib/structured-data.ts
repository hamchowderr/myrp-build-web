/**
 * Schema.org structured-data builders. Kept in one place so the JSON-LD stays
 * in sync with siteConfig and the generated plan data.
 */
import { siteConfig } from "@/lib/site";
import { plans } from "@/data/plans";

const ORG_NAME = "Otaku Solutions";

export type Faq = { q: string; a: string };

/** The maker — links the brand to its social profiles for entity building. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORG_NAME,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    sameAs: [
      siteConfig.discordUrl,
      siteConfig.twitterUrl,
      siteConfig.youtubeUrl,
      siteConfig.instagramUrl,
      siteConfig.githubUrl,
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

/**
 * The product itself — a priced Windows app. Prices are derived from the
 * generated plan data ("Free" → 0, "$15/mo" → 15) so the offer range never
 * drifts from what the pricing table shows.
 */
export function softwareApplicationSchema() {
  const prices = plans.map((p) =>
    p.price === "Free" ? 0 : Number(p.price.replace(/[^0-9]/g, ""))
  );

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows 10, Windows 11",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: String(Math.min(...prices)),
      highPrice: String(Math.max(...prices)),
      offerCount: plans.length,
    },
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      url: siteConfig.url,
    },
  };
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
