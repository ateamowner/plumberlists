import Link from "next/link";
import { servicePath, type City } from "@/config/site";
import type { Faq } from "@/lib/content";

/**
 * 24/7 emergency plumber block for /<city>/plumbing/ pages that show for
 * "24 hour plumber <city>" searches (GSC, Nov 9 to Dec 6, 2026).
 * Drafted 2026-12-09 by Directory Publisher from the 12/9 visibility audit.
 *
 * A company is named here only if it is already listed on the same city's
 * emergency-plumbing page AND its own website says it offers 24/7 or
 * 24-hour service. Each claim is quoted from the cited page (checked
 * 2026-12-09). Company names link to their BBB profiles only. We do not
 * publish response times, after-hours fees, or ratings.
 */

type Claim = {
  name: string;
  bbb: string;
  /** Short quote from the company's own site. */
  quote: string;
  sourceLabel: string;
  sourceUrl: string;
};

const BBB = {
  summers:
    "https://www.bbb.org/us/oh/centerville/profile/plumber/summers-plumbing-heating-cooling-of-dayton-0322-29535",
  mrRooter:
    "https://www.bbb.org/us/oh/dayton/profile/plumber/mr-rooter-plumbing-of-dayton-0322-29183",
  rightBrothers:
    "https://www.bbb.org/us/oh/englewood/profile/drain-cleaning/the-right-brothers-plumbing-drains-0322-36738",
  evergreen:
    "https://www.bbb.org/us/oh/dayton/profile/plumber/evergreen-plumbing-drains-0322-1440105713",
} as const;

const NAMES = {
  summers: "Summers Plumbing Heating & Cooling",
  mrRooter: "Mr. Rooter Plumbing of Dayton",
  rightBrothers: "The Right Brothers Plumbing & Drains",
  evergreen: "Evergreen Plumbing & Drains",
} as const;

const rightBrothersHome: Omit<Claim, "name" | "bbb"> = {
  quote: "emergency plumbing services 24 hours a day, 7 days a week",
  sourceLabel: "therightbrothers.com (home page)",
  sourceUrl: "https://therightbrothers.com/",
};

const claims: Record<string, Claim[]> = {
  "miamisburg-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "24/7 emergency plumbing, heating, and A/C services for Miamisburg",
      sourceLabel: "summersphc.com, Miamisburg page",
      sourceUrl:
        "https://summersphc.com/dayton/city/miamisburg-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.evergreen,
      bbb: BBB.evergreen,
      quote: "24 Hours a Day, 7 Days a Week",
      sourceLabel: "egpohio.com, Miamisburg page",
      sourceUrl: "https://egpohio.com/service-area/miamisburg-oh",
    },
    {
      name: NAMES.rightBrothers,
      bbb: BBB.rightBrothers,
      quote: "24/7 Emergency Service for Miamisburg Homeowners",
      sourceLabel: "therightbrothers.com, Miamisburg page",
      sourceUrl: "https://therightbrothers.com/area-served/miamisburg/",
    },
  ],
  "englewood-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "24/7 emergency plumbing, heating, and cooling services",
      sourceLabel: "summersphc.com, Englewood page",
      sourceUrl:
        "https://summersphc.com/dayton/city/englewood-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.mrRooter,
      bbb: BBB.mrRooter,
      quote: "24/7 live answering for your scheduling convenience",
      sourceLabel: "mrrooter.com, Englewood page",
      sourceUrl: "https://www.mrrooter.com/locations/ohio/englewood/",
    },
    { name: NAMES.rightBrothers, bbb: BBB.rightBrothers, ...rightBrothersHome },
  ],
  "tipp-city-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "Emergency plumbing repairs are available 24 hours a day",
      sourceLabel: "summersphc.com, Tipp City page",
      sourceUrl:
        "https://summersphc.com/dayton/city/tipp-city-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.mrRooter,
      bbb: BBB.mrRooter,
      quote: "24/7 live answering for your scheduling convenience",
      sourceLabel: "mrrooter.com, Tipp City page",
      sourceUrl: "https://www.mrrooter.com/locations/ohio/tipp-city/",
    },
    { name: NAMES.rightBrothers, bbb: BBB.rightBrothers, ...rightBrothersHome },
  ],
  "troy-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "Our licensed plumbers are on call 24/7 for critical plumbing issues",
      sourceLabel: "summersphc.com, Troy page",
      sourceUrl:
        "https://summersphc.com/dayton/city/troy-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.mrRooter,
      bbb: BBB.mrRooter,
      quote:
        "24/7 scheduling for plumbing service requests thanks to our live call answering service",
      sourceLabel: "mrrooter.com, Troy page",
      sourceUrl: "https://www.mrrooter.com/locations/ohio/troy/",
    },
    {
      name: NAMES.rightBrothers,
      bbb: BBB.rightBrothers,
      quote: "24/7 Emergency Service for Troy Homeowners",
      sourceLabel: "therightbrothers.com, Troy page",
      sourceUrl: "https://therightbrothers.com/area-served/troy/",
    },
  ],
  "huber-heights-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "We're available 24/7 to respond to urgent plumbing issues",
      sourceLabel: "summersphc.com, Huber Heights page",
      sourceUrl:
        "https://summersphc.com/dayton/city/huber-heights-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.mrRooter,
      bbb: BBB.mrRooter,
      quote: "24/7 emergency plumbing services",
      sourceLabel: "mrrooter.com, Huber Heights page",
      sourceUrl: "https://www.mrrooter.com/dayton/geo/huber-heights/",
    },
    {
      name: NAMES.evergreen,
      bbb: BBB.evergreen,
      quote: "We have plumbers on call 24/7 for emergencies",
      sourceLabel: "egpohio.com, Huber Heights page",
      sourceUrl: "https://egpohio.com/service-area/huber-heights-oh",
    },
  ],
  "vandalia-oh": [
    {
      name: NAMES.summers,
      bbb: BBB.summers,
      quote: "our emergency team is available 24/7, including nights and weekends",
      sourceLabel: "summersphc.com, Vandalia page",
      sourceUrl:
        "https://summersphc.com/dayton/city/vandalia-oh-plumbing-heating-cooling/",
    },
    {
      name: NAMES.mrRooter,
      bbb: BBB.mrRooter,
      quote: "a convenient 24/7 scheduling call answering service",
      sourceLabel: "mrrooter.com, Vandalia page",
      sourceUrl: "https://www.mrrooter.com/locations/ohio/vandalia/",
    },
    { name: NAMES.rightBrothers, bbb: BBB.rightBrothers, ...rightBrothersHome },
  ],
};

function claimsFor(city: City): Claim[] {
  return claims[city.slug] ?? [];
}

function emergencyPath(city: City): string {
  return servicePath(city, "emergency-plumbing");
}

export function Section({ city }: { city: City }) {
  const list = claimsFor(city);
  return (
    <section id="emergency-24-7" className="mt-10">
      <h2 className="font-heading text-[28px] sm:text-[34px]">
        {`24/7 emergency plumbers in ${city.name}, OH`}
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong>{" "}
        {list.length > 0
          ? `${list.length} companies listed on our ${city.name} emergency plumbing page say on their own websites that they offer 24/7 or 24-hour service. We quote each claim below with its source. Call ahead to confirm a plumber can come out tonight, and ask about any after-hours charge before they dispatch.`
          : `Call ahead to confirm after-hours service before you count on it, and ask about any after-hours charge before a plumber dispatches.`}
      </p>
      {list.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {list.map((item) => (
            <li
              key={item.name}
              className="rounded-card border border-border bg-card p-4 text-base leading-7"
            >
              <a
                href={item.bbb}
                className="font-medium underline underline-offset-2"
                rel="nofollow noopener"
                target="_blank"
              >
                {item.name}
              </a>
              <span>{`: its site says "${item.quote}."`}</span>{" "}
              <cite className="not-italic text-sm text-muted-foreground">
                Source:{" "}
                <a
                  href={item.sourceUrl}
                  className="underline underline-offset-2"
                  rel="nofollow noopener noreferrer"
                  target="_blank"
                >
                  {item.sourceLabel}
                </a>
                , checked Dec 9, 2026.
              </cite>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 text-base leading-7">
        Phones and license details for these companies are on the{" "}
        <Link href={emergencyPath(city)} className="underline underline-offset-2">
          {`${city.name} emergency plumbing page`}
        </Link>
        . PlumberLists has not tested anyone&apos;s night or weekend response
        time, and &quot;24/7 answering&quot; can mean a person takes the call
        and books the visit, not that a truck leaves right away. Ask which one
        you are getting.
      </p>
      <h3 className="mt-6 font-heading text-[22px] tracking-[0.02em]">
        While you wait
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>If a pipe burst or a leak will not stop, shut off the main water valve.</li>
        <li>If water reached outlets, the electrical panel or appliances, keep clear of it.</li>
        <li>Photograph the damage before cleanup if you may file an insurance claim.</li>
        <li>
          Tell the company it is an emergency when you call, and use the
          &quot;Emergency&quot; option if you send our form.
        </li>
      </ul>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const list = claimsFor(city);
  const names = list.map((item) => item.name);
  const nameText =
    names.length > 1
      ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
      : names[0] ?? "";
  const added: Faq[] = [
    {
      question: `Is there a 24 hour plumber in ${city.name}, OH?`,
      answer:
        list.length > 0
          ? `${nameText} are listed on our ${city.name} emergency plumbing page, and each says on its own website that it offers 24/7 or 24-hour service (quotes and sources are on this page, checked Dec 9, 2026). PlumberLists has not tested response times. Call ahead to confirm someone can come out, and ask about any after-hours charge.`
          : `PlumberLists has not verified a 24-hour plumber for ${city.name} yet. Call ahead to confirm after-hours service before you count on it.`,
    },
    {
      question: `What counts as a plumbing emergency in ${city.name}?`,
      answer: `A burst pipe, no water to the house, a sewage backup, or a leak you cannot stop. Shut off the main water valve first if water is running, then call. A dripping faucet or a slow drain can usually wait for a weekday visit.`,
    },
  ];
  return [...added, ...base];
}
