import Link from "next/link";
import { EmptyMatchState } from "@/components/empty-match-state";
import { site } from "@/config/site";
import {
  companyLeadParams,
  companySlug,
  isCompanyWebsite,
  leadAttrs,
  withDirectoryUtm,
} from "@/lib/tracking";
import { profileForListing, profilePath } from "@/lib/company-profiles";
import type { Listing } from "@/types/listing";

const TIER_LABEL: Record<Listing["tier"], string> = {
  featured: "Featured (paid placement)",
  exclusive: "Exclusive (paid placement)",
  standard: "Listing",
};


function directoryProfile(listing: Listing): { url: string; label: string } | null {
  if (listing.bbb_profile) {
    return { url: listing.bbb_profile, label: `View ${listing.name} on BBB` };
  }
  if (listing.google_profile) {
    return {
      url: listing.google_profile,
      label: `View ${listing.name} on Google`,
    };
  }
  return null;
}

export function ListingsBlock({ listings }: { listings: Listing[] }) {
  return (
    <section id="listings" className="mt-10">
      <h2 className="font-heading text-[28px] sm:text-[34px]">
        Listings on this URL
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {site.name} does not invent company names, phone numbers, or licenses.
        Featured (paid placement) spots are paid and labeled.{" "}
        <Link href="/how-we-list/" className="underline underline-offset-2">
          How we list companies
        </Link>
      </p>

      {listings.length === 0 ? (
        <EmptyMatchState />
      ) : (
        <>
        <ul className="mt-4 space-y-3">
          {listings.map((listing) => {
            const profile = directoryProfile(listing);
            return (
            <li
              key={`${listing.tier}-${listing.name}`}
              className="rounded-card border border-border bg-card p-4 shadow-card"
            >
              <div className="flex flex-wrap items-center gap-2">
                {listing.tier !== "standard" ? (
                  <span
                    className={
                      listing.tier === "featured"
                        ? "rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground"
                        : "rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground"
                    }
                  >
                    {TIER_LABEL[listing.tier]}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-muted-foreground">
                    {TIER_LABEL.standard}
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-heading text-[22px] tracking-[0.02em]">
                {profile ? (
                  <a
                    href={profile.url}
                    className="hover:underline"
                    rel="nofollow noopener"
                    target="_blank"
                    {...leadAttrs("lead_profile", companyLeadParams(listing.name, listing.city_slug))}
                  >
                    {listing.name}
                  </a>
                ) : (
                  listing.name
                )}
              </h3>
              {listing.blurb ? (
                <p className="mt-1 text-sm text-muted-foreground">{listing.blurb}</p>
              ) : null}
              <dl className="mt-3 grid gap-1 text-sm">
                {listing.areas_served.length > 0 ? (
                  <div>
                    <dt className="inline font-medium">Areas served: </dt>
                    <dd className="inline">{listing.areas_served.join(", ")}</dd>
                  </div>
                ) : null}
                {listing.phone ? (
                  <div>
                    <dt className="inline font-medium">Phone: </dt>
                    <dd className="inline">
                      <a
                        href={`tel:${listing.phone.replace(/\D/g, "")}`}
                        className="underline"
                        {...leadAttrs("lead_call", companyLeadParams(listing.name, listing.city_slug))}
                      >
                        {listing.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {listing.license_id ? (
                  <div>
                    <dt className="inline font-medium">License: </dt>
                    <dd className="inline">{listing.license_id}</dd>
                  </div>
                ) : null}
              </dl>
              {isCompanyWebsite(listing.profile_url) ? (
                <p className="mt-3">
                  <a
                    href={withDirectoryUtm(listing.profile_url, {
                      domain: site.domain,
                      citySlug: listing.city_slug,
                      companySlug: companySlug(listing.name),
                    })}
                    className="text-sm font-medium underline underline-offset-2"
                    rel="nofollow noopener"
                    target="_blank"
                    {...leadAttrs("lead_website", companyLeadParams(listing.name, listing.city_slug))}
                  >
                    Visit website
                  </a>
                </p>
              ) : null}
              {profile ? (
                <p className="mt-3">
                  <a
                    href={profile.url}
                    className="text-sm font-medium underline underline-offset-2"
                    rel="nofollow noopener"
                    target="_blank"
                    {...leadAttrs("lead_profile", companyLeadParams(listing.name, listing.city_slug))}
                  >
                    {profile.label}
                  </a>
                </p>
              ) : null}

              {profileForListing(listing.name) ? (
                <p className="mt-3">
                  <a
                    href={profilePath(profileForListing(listing.name)!)}
                    className="text-sm font-medium underline underline-offset-2"
                  >
                    {`${listing.name.replace(/ \(.*\)$/, "")} profile: license, services, areas`}
                  </a>
                </p>
              ) : null}
              {listing.name ? (
                <p className="mt-3">
                  <a
                    href="#quote"
                    className="text-sm font-medium underline-offset-2 hover:underline"
                  >
                    Request a quote and mention this listing
                  </a>
                </p>
              ) : null}
            </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          {site.name} does not copy star ratings or review counts. When a
          company has a BBB or Google Business profile we could verify, the
          card links to that profile.
        </p>
        </>
      )}
    </section>
  );
}
