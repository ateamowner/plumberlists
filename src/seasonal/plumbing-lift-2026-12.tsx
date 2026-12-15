import Link from "next/link";
import { servicePath, site, type City } from "@/config/site";
import type { Faq } from "@/lib/content";

/**
 * Plumbing page lift for Xenia, Kettering and Centerville (12/9 visibility
 * audit: 391, 232 and 200 impressions, page 4 to 5). Unique title, meta,
 * short intro, local section and FAQs. Every company named here is already
 * listed on the same page with its City of Dayton registration number and
 * source (data/listings.json). No new companies, prices or ratings.
 */

type Lift = {
  title: string;
  description: string;
  intro: string;
  /** Listed company names, as they appear in data/listings.json. */
  listed: string[];
  callNotes: string[];
};

const lifts: Record<string, Lift> = {
  "kettering-oh": {
    title: `Best Plumbers in Kettering, OH: Plumbing Repair (${site.year})`,
    description:
      "Compare 3 plumbers serving Kettering, OH: Dean's, Heeter and Schott, each on the City of Dayton registered plumbing list. Phones, license numbers, free form.",
    intro:
      "Short version: three plumbing companies are listed for Kettering today, Dean's Plumbing, Heeter Plumbing and Schott Plumbing. Each card shows its City of Dayton plumbing registration number and the source we checked. Many Kettering homes are mid-century ranches and split-levels, so tell the plumber whether the problem is in a short crawlspace, under the slab, or on a garage wall.",
    listed: ["Dean's Plumbing", "Heeter Plumbing, LLC", "Schott Plumbing, Inc."],
    callNotes: [
      "Say whether the house is a ranch on a slab, a ranch over a short crawlspace, or a split-level. Access sets the job.",
      "Original laterals are common under older Kettering streets. If several drains are slow at once, say so; that points past a single fixture.",
      "After a hard freeze, check garage walls, crawlspace supply lines and outdoor hose bibs first.",
    ],
  },
  "centerville-oh": {
    title: `Best Plumbers in Centerville, OH: Plumbing Repair (${site.year})`,
    description:
      "Compare 3 plumbers serving Centerville and Washington Township: Schott, A-Abel and Complete Plumbing, with City of Dayton registration numbers. Free form.",
    intro:
      "Short version: three plumbing companies are listed for Centerville and the Washington Township area today, Schott Plumbing, A-Abel Plumbing and Complete Plumbing. Each card shows its City of Dayton plumbing registration number and the source we checked. Centerville colonials and two-stories usually have more bathrooms and longer copper or PEX runs than a single-bath ranch, so tell the plumber which floor the problem is on.",
    listed: ["Schott Plumbing, Inc.", "A-Abel Plumbing Inc.", "Complete Plumbing"],
    callNotes: [
      "Say which floor and which bathroom. Two-story runs take longer to trace than a ranch.",
      "Slab, crawlspace and exterior-wall leaks tend to show up after a freeze-thaw week. Note when you first saw water.",
      "If you are in Washington Township rather than the city, say so when you call so the company can confirm it covers your street.",
    ],
  },
  "xenia-oh": {
    title: `Best Plumbers in Xenia, OH for Plumbing Repairs (${site.year})`,
    description:
      "Compare 3 plumbers serving Xenia, OH: Dean's, Bear and Schott, each on the City of Dayton registered plumbing list. Phones, license numbers, free quote form.",
    intro:
      "Short version: three plumbing companies are listed for Xenia today, Dean's Plumbing and Bear Plumbing Services (both Beavercreek shops) and Schott Plumbing (south Dayton). Each card shows its City of Dayton plumbing registration number and the source we checked. Xenia mixes older houses with rebuilt homes, so the pipes in your walls may not match the house next door.",
    listed: ["Dean's Plumbing", "Bear Plumbing Services, LLC", "Schott Plumbing, Inc."],
    callNotes: [
      "Say roughly when the house was built or rebuilt. Older Xenia pipes and a newer rebuild next door are different jobs.",
      "All three listed shops are based outside Xenia, so ask about the trip charge and the earliest day they can be in Xenia.",
      "Wind-driven cold hits older supply lines first. Check exterior walls and crawlspaces after a cold night.",
    ],
  },
};

function liftFor(city: City): Lift | undefined {
  return lifts[city.slug];
}

export function title(city: City): string | undefined {
  return liftFor(city)?.title;
}

export function description(city: City): string | undefined {
  return liftFor(city)?.description;
}

export function intro(city: City): string | undefined {
  return liftFor(city)?.intro;
}

export function Section({ city }: { city: City }) {
  const lift = liftFor(city);
  if (!lift) return null;
  return (
    <section id="before-you-call" className="mt-10">
      <h2 className="font-heading text-[28px] sm:text-[34px]">
        {`Before you call a ${city.name} plumber`}
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
        {lift.callNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="mt-4 text-base leading-7">
        Burst pipe, no water, or sewage backing up? Use the{" "}
        <Link
          href={servicePath(city, "emergency-plumbing")}
          className="underline underline-offset-2"
        >
          {`${city.name} emergency plumbing page`}
        </Link>
        . Slow or clogged drains:{" "}
        <Link
          href={servicePath(city, "drain-cleaning")}
          className="underline underline-offset-2"
        >
          {`${city.name} drain cleaning`}
        </Link>
        . No hot water:{" "}
        <Link
          href={servicePath(city, "water-heater")}
          className="underline underline-offset-2"
        >
          {`${city.name} water heater repair`}
        </Link>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const lift = liftFor(city);
  if (!lift) return base;
  const names = lift.listed;
  const nameText = `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  const added: Faq[] = [
    {
      question: `Which plumbers serve ${city.name}, OH?`,
      answer: `${nameText} are listed on this page. Each is on the City of Dayton Registered Plumbing Contractors list, and each card shows the registration number and our source. The order on the page is not a rating.`,
    },
    {
      question: `How do I check a ${city.name} plumber's license?`,
      answer: `Ask the company for its license or registration number, then look it up. Ohio's eLicense roster (elicense4.com.ohio.gov) lists state-licensed contractors, and the City of Dayton publishes its Registered Plumbing Contractors list. PlumberLists shows the number it found on each card and does not invent license IDs.`,
    },
  ];
  return [...added, ...base];
}
