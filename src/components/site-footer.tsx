import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { cities, liveCitySlugs, servicePath, site } from "@/config/site";
import { LogoIcon, Wordmark } from "@/theme/logo-mark";

export function SiteFooter() {
  const live = cities.filter((city) => liveCitySlugs.includes(city.slug));

  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 text-[22px]">
            <LogoIcon size={28} />
            <Wordmark />
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            {site.tagline} Featured spots are paid and labeled. We do not invent
            companies or city-specific prices.
          </p>
          <Disclosure className="mt-3" />
        </div>
        <div>
          <p className="type-eyebrow">Live cities</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            {live.map((city) => (
              <li key={city.slug}>
                <Link
                  href={servicePath(city, "plumbing")}
                  className="underline-offset-2 hover:text-primary hover:underline"
                >
                  {city.name}, {city.stateAbbr} plumbing
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="type-eyebrow">Site</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              <Link href="/companies/" className="hover:text-primary hover:underline">
                Company profiles
              </Link>
            </li>
            <li>
              <Link href="/for-pros/" className="hover:text-primary hover:underline">
                For plumbing companies
              </Link>
            </li>
            <li>
              <Link href="/how-we-list/" className="hover:text-primary hover:underline">
                How we list companies
              </Link>
            </li>
            <li>
              <Link href="/about/" className="hover:text-primary hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="hover:text-primary hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="hover:text-primary hover:underline">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="hover:text-primary hover:underline">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-4 py-5 text-center font-mono text-[10.5px] uppercase leading-5 tracking-[0.1em] text-muted-foreground">
        © {site.copyrightYear} {site.legalName}. {site.disclosure}
      </div>
    </footer>
  );
}
