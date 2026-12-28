import {
  identity,
  identitySentence,
  cityPath,
  lockedH1,
  servicePath,
  site,
  withTrailingSlash,
  type City,
  type Service,
} from "@/config/site";
import type { Faq } from "@/lib/content";
import type { Listing } from "@/types/listing";

function siteOrigin() {
  return site.url.replace(/\/$/, "");
}

function siteUrl() {
  return `${siteOrigin()}/`;
}

export function organizationId() {
  return `${siteOrigin()}/#organization`;
}

/** City/hub publisher. Organization, not LocalBusiness, this directory is not a plumber. */
export function publisherLocalBusiness(city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: site.legalName,
    alternateName: site.name,
    description: `${site.name} is a directory that publishes city pages for plumbing and routes quote requests to listed companies when an approved listing is live. ${site.name} is not a plumber and does not perform field work.`,
    url: siteUrl(),
    email: site.email,
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "State",
        name: city.state,
      },
    },
    knowsAbout: "Plumbing directory",
  };
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** Homepage Organization, directory, not a field plumber. No invented address/phone. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: site.legalName,
    alternateName: site.name,
    url: siteUrl(),
    email: site.email,
    description: `${identitySentence()} Not a plumber.`,
    areaServed: identity.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(identity.sameAs.length ? { sameAs: identity.sameAs } : {}),
  };
}

/**
 * Homepage WebSite. SearchAction is omitted, there is no on-site search URL.
 * Publisher points at Organization via @id.
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteOrigin()}/#website`,
    name: site.name,
    url: siteUrl(),
    description: site.description,
    publisher: {
      "@id": organizationId(),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${withTrailingSlash(item.path)}`,
    })),
  };
}

export function servicePageBreadcrumbs(city: City, service: Service) {
  return breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: `${city.name}, ${city.stateAbbr}`, path: cityPath(city) },
    { name: service.name, path: servicePath(city, service) },
  ]);
}

export function hubBreadcrumbs(city: City) {
  return breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: `${city.name}, ${city.stateAbbr}`, path: cityPath(city) },
  ]);
}

export function servicePageHeadline(city: City, service: Service) {
  return lockedH1(service, city);
}

/** ItemList of real listed plumbers, never AggregateRating. Empty → omit. */
export function listingsItemListSchema(
  city: City,
  service: Service,
  listings: Listing[]
) {
  if (!listings.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${service.name} companies in ${city.name}, ${city.stateAbbr}`,
    numberOfItems: listings.length,
    itemListElement: listings.map((listing, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Plumber",
        name: listing.name,
        telephone: listing.phone,
        description: listing.blurb,
        ...(listing.profile_url ? { url: listing.profile_url } : {}),
        ...((listing.bbb_profile || listing.google_profile)
          ? { sameAs: [listing.bbb_profile || listing.google_profile] }
          : {}),
        ...(listing.license_id
          ? { identifier: listing.license_id }
          : {}),
        areaServed: listing.areas_served.map((area) => ({
          "@type": "City",
          name: area,
        })),
      },
    })),
  };
}

/**
 * ItemList of unique verified companies on a city hub. Links point only to the
 * company's BBB or Google Business profile (sameAs), or to its internal profile
 * page on this site (url). Never the company website. Never AggregateRating. Empty: null.
 */
export function hubListingsItemListSchema(
  city: City,
  listings: Listing[],
  internalProfileUrl: (listing: Listing) => string | null
) {
  if (!listings.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Plumbing companies in ${city.name}, ${city.stateAbbr}`,
    numberOfItems: listings.length,
    itemListElement: listings.map((listing, index) => {
      const profile = listing.bbb_profile || listing.google_profile;
      const internal = internalProfileUrl(listing);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Plumber",
          name: listing.name,
          telephone: listing.phone,
          description: listing.blurb,
          ...(internal ? { url: `${siteOrigin()}${internal}` } : {}),
          ...(profile ? { sameAs: [profile] } : {}),
          ...(listing.license_id ? { identifier: listing.license_id } : {}),
          areaServed: listing.areas_served.map((area) => ({
            "@type": "City",
            name: area,
          })),
        },
      };
    }),
  };
}
