import Link from "next/link";
import { site } from "@/config/site";

export function ForProsBand() {
  return (
    <section
      aria-labelledby="for-pros-band-heading"
      className="relative isolate overflow-hidden rounded-card border border-border bg-card p-6 sm:p-10"
    >
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <p className="type-label font-medium text-primary">For plumbing companies</p>
      <h2
        id="for-pros-band-heading"
        className="mt-3 font-heading text-[30px] sm:text-[38px]"
      >
        Featured is a labeled paid spot
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
        Homeowners use the quote form. Companies buy Featured (paid placement)
        on a city page. This is not a fake shop site and it is not exclusive.
        Checkout is Stripe. The homeowner form never takes a card.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={site.featuredCheckoutUrl}
          className="type-button inline-flex h-11 items-center justify-center rounded-full bg-primary px-4 text-primary-foreground hover:bg-accent-soft"
        >
          Featured ($99/month)
        </a>
        <Link
          href="/for-pros/"
          className="type-button inline-flex h-11 items-center justify-center rounded-full border border-foreground/35 px-5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          For pros
        </Link>
      </div>
    </section>
  );
}
