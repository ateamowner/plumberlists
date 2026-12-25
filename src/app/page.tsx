import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { CityCardGrid } from "@/components/city-card-grid";
import { FaqList } from "@/components/faq-list";
import { ForProsBand } from "@/components/for-pros-band";
import { JsonLd } from "@/components/json-ld";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import { HeroArt } from "@/theme/hero-art";
import { IdentityLine } from "@/components/identity-line";
import Link from "next/link";
import {
  cities,
  cityPath,
  liveCitySlugs,
  services,
  site,
} from "@/config/site";
import { homeFaqs } from "@/lib/content";
import {
  faqPageSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";

const title = `Best Plumbers in Dayton & the Miami Valley | ${site.name}`;
const description =
  site.description;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  ...shareMeta(title, description, "/"),
};

export default function HomePage() {
  const live = cities.filter((city) => liveCitySlugs.includes(city.slug));
  const questions = homeFaqs();

  return (
    <div className="w-full">
      <JsonLd
        data={[
          websiteSchema(),
          organizationSchema(),
          faqPageSchema(questions),
        ]}
      />
      <section
        id="hero"
        className="relative isolate overflow-hidden"
      >
        <HeroArt />
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_23rem] lg:py-24">
          <div>
            <p className="type-label flex items-center gap-2 text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {site.tagline}
            </p>
            <h1 className="type-h1 mt-5 font-heading sm:text-balance">
              {site.hero.h1}
            </h1>
            <p className="type-serif mt-6 max-w-xl text-[22px] leading-[1.25] text-foreground/90 sm:text-[28px]">
              {site.hero.subline}
            </p>
          </div>
          <QuoteFormLoader />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
      <div className="mt-10">
        <TrustStrip />
      </div>

      <section id="about-this-directory" className="mt-10 max-w-3xl">
        <IdentityLine />
        <p className="mt-3 text-base leading-7">
          Comparing Dayton plumbers?{" "}
          <Link href="/best-plumbers-dayton-oh-2027/" className="underline">
            Best plumbers in Dayton, OH (2027)
          </Link>{" "}
          lists every company we checked, A to Z. Full method:{" "}
          <Link href="/how-we-list/" className="underline">
            how we list companies
          </Link>
          .
        </p>
      </section>

      <section id="cities" className="mt-16">
        <h2 className="font-heading text-[30px] sm:text-[38px]">Live cities</h2>
        <p className="mt-2 max-w-2xl text-base text-muted-foreground">
          Dayton / Miami Valley first. Every city below is a real page so
          internal links do not 404.
        </p>
        <CityCardGrid
          cities={live.map((city) => ({
            slug: city.slug,
            name: city.name,
            stateAbbr: city.stateAbbr,
            href: cityPath(city),
          }))}
        />
      </section>

      <section className="mt-14">
        <ForProsBand />
      </section>

      <FaqList faqs={questions} />

      <section className="mt-14">
        <h2 className="font-heading text-[30px] sm:text-[38px]">
          What is on a city page
        </h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            `A locked H1: Best {Service} in {City}, ${site.year}`,
            "A disclosure that this is a directory, paid spots are labeled, and we are not a plumber",
            "How to choose: license, local jobs, written scope, reviews with addresses, who shows up, warranty, emergency vs planned",
            "National cost ranges cited to Angi, not a local survey",
            "Five FAQs that match the on-page questions in schema",
            "Listings from a data file, or an empty state with the quote form",
          ].map((item) => (
            <li
              key={item}
              className="rounded-card border border-border bg-card px-4 py-3.5 text-sm leading-6"
            >
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-[30px] sm:text-[38px]">Services we index</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <span className="font-medium">{service.name}.</span>{" "}
              <span className="text-muted-foreground">{service.blurb}</span>
            </li>
          ))}
        </ul>
      </section>
      <AdSlot />
      </div>
    </div>
  );
}
