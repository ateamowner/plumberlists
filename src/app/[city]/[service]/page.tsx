import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CostGuide } from "@/components/cost-guide";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { HowToChoose } from "@/components/how-to-choose";
import { NearbyCityLinks, RelatedServiceLinks } from "@/components/internal-links";
import { JsonLd } from "@/components/json-ld";
import { ListingsBlock } from "@/components/listings-block";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  cityPath,
  getCity,
  getService,
  lockedH1,
  MIN_INDEXABLE_LISTINGS,
  plainTitle,
  pageTitle,
  servicePath,
  services,
  site,
} from "@/config/site";
import {
  costGuideCopy,
  faqs,
  howToChoose,
  introParagraphs,
  metaDescription,
} from "@/lib/content";
import { getListings } from "@/lib/listings";
import {
  faqPageSchema,
  listingsItemListSchema,
  publisherLocalBusiness,
  servicePageBreadcrumbs,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import {
  SeasonalCostLines,
  SeasonalSection,
  seasonalDescription,
  seasonalFaqs,
  seasonalIntro,
  seasonalTitle,
} from "@/seasonal";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.flatMap((city) =>
    services.map((service) => ({
      city: city.slug,
      service: service.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) return {};

  const thin =
    getListings(city.slug, service.slug).length < MIN_INDEXABLE_LISTINGS;
  const title = thin
    ? plainTitle(service, city)
    : seasonalTitle(city, service) ?? pageTitle(service, city);
  const description =
    seasonalDescription(city, service) ?? metaDescription(city, service);
  return {
    title,
    ...(thin ? { robots: { index: false, follow: true } } : {}),
    description,
    alternates: { canonical: servicePath(city, service) },
    ...shareMeta(title, description, servicePath(city, service)),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) notFound();

  const listingsForHeading = getListings(city.slug, service.slug);
  const heading =
    listingsForHeading.length < MIN_INDEXABLE_LISTINGS
      ? plainTitle(service, city)
      : lockedH1(service, city);
  const blockIntro = seasonalIntro(city, service);
  const intro = blockIntro
    ? [blockIntro, ...introParagraphs(city, service)]
    : introParagraphs(city, service);
  const choose = howToChoose(city, service);
  const cost = costGuideCopy(city, service);
  const questions = seasonalFaqs(city, service, faqs(city, service));
  const listings = getListings(city.slug, service.slug);

  return (
    <article className="relative isolate mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-screen -translate-x-1/2 opacity-80"
      />
      <JsonLd
        data={[
          publisherLocalBusiness(city),
          faqPageSchema(questions),
          servicePageBreadcrumbs(city, service),
          listingsItemListSchema(city, service, listings),
        ].filter(Boolean)}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: cityPath(city), label: `${city.name}, ${city.stateAbbr}` },
          { href: servicePath(city, service), label: service.name },
        ]}
      />

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr]">
        <header id="hero" className="lg:col-start-1">
          <p className="type-label font-medium text-primary">
            {city.name}, {city.stateAbbr}
          </p>
          <h1 className="type-h1 mt-4 font-heading sm:text-balance">
            {heading}
          </h1>
          <p className="mt-5 rounded-r-card border-l-2 border-primary bg-muted/60 px-4 py-2.5 text-sm">
            {site.name} is a directory, not a plumber. Paid spots are labeled.
          </p>
          {intro.map((paragraph) => (
            <p key={paragraph} className="mt-4">
              {paragraph}
            </p>
          ))}
          <Disclosure className="mt-4" />
        </header>

        <aside className="lg:col-start-2 lg:row-span-2 lg:self-start lg:sticky lg:top-24">
          <QuoteFormLoader city={city} service={service} />
        </aside>

        <div className="lg:col-start-1">
          <TrustStrip />
          <ListingsBlock listings={listings} />
          <HowToChoose content={choose} />
          <CostGuide content={cost}>
            <SeasonalCostLines city={city} service={service} />
          </CostGuide>
          <SeasonalSection city={city} service={service} />
          <FaqList faqs={questions} />
          <AdSlot />
          <RelatedServiceLinks city={city} current={service} />
          <NearbyCityLinks city={city} serviceSlug={service.slug} />
        </div>
      </div>
    </article>
  );
}
