import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const PATH = "/sources/";
const title = `Plumbing Cost and Water Heater Credit Sources | ${site.name}`;
const description =
  "Named sources PlumberLists cites for national cost ranges and the federal water heater tax credit. We do not invent city-specific prices.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  ...shareMeta(title, description, PATH),
};

const sources = [
  {
    name: "Angi, Water heater repair cost 2026",
    href: "https://www.angi.com/articles/how-much-does-it-cost-repair-water-heater.htm",
    usedFor:
      "National water heater repair average and range, common part prices, and the professional tank-flush figure on water-heater pages.",
  },
  {
    name: "IRS, Energy Efficient Home Improvement Credit",
    href: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
    usedFor:
      "The federal water heater tax credit amounts and the rule that it can be claimed only for improvements made through December 31, 2025.",
  },
  {
    name: "AES Ohio, end of mandated energy efficiency programs",
    href: "https://www.aes-ohio.com/mandated-end-energy-efficiency-programs",
    usedFor:
      "That AES Ohio energy efficiency programs ended December 31, 2020, cited in the 2027 heat pump water heater rebates paragraph on water-heater pages.",
  },
  {
    name: "Resolv, Ohio HVAC rebates in 2027 (sources reviewed Dec 8, 2026)",
    href: "https://www.resolvrebates.com/blog/ohio-hvac-rebates-2027",
    usedFor:
      "That Ohio's federally funded Home Energy Savings Program had not launched as of December 8, 2026, cited in the 2027 heat pump water heater rebates paragraph. The Ohio Department of Development program page returned 404 on January 1, 2027, so it is not linked.",
  },
  {
    name: "Angi 2026 water heater installation guide",
    href: "https://www.angi.com/articles/how-much-does-water-heater-installation-cost.htm",
    usedFor:
      "National tank-style and tankless replacement ranges already cited in the water-heater cost guide.",
  },
  {
    name: "Ohio OCILB contractor roster (downloaded 11/26/2026)",
    href: "https://elicense4.com.ohio.gov/Lookup/GenerateRoster.aspx",
    usedFor:
      "Active Ohio plumbing license numbers, company names, addresses, expiration dates, and roster phone numbers cited on Columbus listing cards.",
  },
  {
    name: "City of Columbus, Power FAQs",
    href: "https://www.columbus.gov/Services/Public-Utilities/About-Public-Utilities/Division-of-Power/Power-FAQs",
    usedFor:
      "That many Columbus addresses can be served by AEP or the City of Columbus Division of Power, used in Columbus city and service-page copy.",
  },
  {
    name: "AEP Ohio, About Ohio Power Company",
    href: "https://www.aepohio.com/company/about/",
    usedFor:
      "That Ohio Power (AEP Ohio) is the investor-owned electric utility headquartered in Gahanna that serves customers in Ohio, including Columbus.",
  },
  {
    name: "City of Columbus, Plumbing inspections",
    href: "https://www.columbus.gov/Business-Development/Building-Zoning-Services/Building-Inspections/Plumbing",
    usedFor:
      "City plumbing inspection context for Columbus work, including that Building and Zoning Services inspects water service lines from the meter to the building.",
  },
  {
    name: "Muetzel Plumbing, Heating & Cooling",
    href: "https://muetzel.com/",
    usedFor:
      "Columbus shop address, phone, since-1967 claim, Franklin County service, and 24/7 emergency plumbing cited on the Muetzel listing cards.",
  },
  {
    name: "BBB profile, Muetzel Plumbing and Heating Company",
    href: "https://www.bbb.org/us/oh/columbus/profile/mechanical-contractors/muetzel-plumbing-and-heating-company-0302-20001967",
    usedFor:
      "Kenny Road Columbus address, (614) 299-7700, business started 9/1/1967, and BBB accreditation date cited on the Muetzel listing cards.",
  },
  {
    name: "Atlas Butler, Our Story",
    href: "https://atlasbutler.com/our-story/",
    usedFor:
      "The 1921 Butler Furnace origin and the mid-2000s addition of plumbing and drain service cited on the Atlas Butler listing cards.",
  },
  {
    name: "Atlas Butler, Emergency Plumbing",
    href: "https://atlasbutler.com/plumbing-drain/emergency-services/",
    usedFor:
      "24/7 emergency plumbing availability and the 1-800-FURNACE / (614) 681-2167 number cited on the Atlas Butler listing cards.",
  },
  {
    name: "BBB profile, Atlas Butler Heating And Cooling",
    href: "https://www.bbb.org/us/oh/columbus/profile/heating-and-air-conditioning/atlas-butler-heating-and-cooling-0302-10122",
    usedFor:
      "The cited BBB profile URL on the Atlas Butler listing cards.",
  },
  {
    name: "Buckeye Heating, Cooling, Plumbing & Electrical, Why Choose Us",
    href: "https://buckeyeheat.com/why-choose-us/",
    usedFor:
      "The since-1948 claim and Worthington office serving the Columbus area cited on the Buckeye listing cards.",
  },
  {
    name: "Buckeye, Columbus Emergency Plumber",
    href: "https://buckeyeheat.com/emergency-plumber/",
    usedFor:
      "24/7 emergency plumbing (nights, weekends, and holidays), the (614) 647-5306 number, and the Worthington office address cited on the Buckeye listing cards.",
  },
  {
    name: "BBB profile, Buckeye Heating, Cooling & Plumbing",
    href: "https://www.bbb.org/us/oh/worthington/profile/heating-and-air-conditioning/buckeye-heating-cooling-plumbing-0302-446",
    usedFor:
      "The Worthington address and BBB accreditation since 3/18/1969 cited on the Buckeye listing cards.",
  },
  {
    name: "Roto-Rooter, Columbus, OH",
    href: "https://www.rotorooter.com/columbus/",
    usedFor:
      "The Bridgeway Avenue Columbus shop, (614) 351-0455, 24/7 hours, and the on-page 'MP: 47793' license line cited on the Roto-Rooter listing cards. This is the Columbus, Ohio location, not rotorooter.com/columbusga/.",
  },
  {
    name: "BBB profile, Roto-Rooter Plumbing & Water Cleanup (Columbus)",
    href: "https://www.bbb.org/us/oh/columbus/profile/plumber/roto-rooter-plumbing-water-cleanup-0302-7830",
    usedFor:
      "The Bridgeway Avenue address, (614) 351-0455, business started 1/1/1935, and the BBB-listed license PL.47793 cited, then checked against the OCILB roster, on the Roto-Rooter listing cards.",
  },
];

export default function SourcesPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: PATH, label: "Sources" },
        ]}
      />
      <h1 className="mt-4 font-heading text-[44px] sm:text-[60px]">
        Sources
      </h1>
      <p className="mt-4 text-base leading-7">
        {site.name} cites national published ranges and official guidance. We
        do not invent city-specific prices, star ratings, or license numbers.
        If a page is wrong, use the quote form on this site with the page
        link.
      </p>
      <ul className="mt-8 space-y-4">
        {sources.map((source) => (
          <li
            key={source.href + source.name}
            className="rounded-md border border-border bg-card p-5"
          >
            <a
              href={source.href}
              className="font-medium underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.name}
            </a>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {source.usedFor}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-6">
        <Link href="/how-we-list/" className="underline underline-offset-2">
          How we list companies
        </Link>
      </p>
    </article>
  );
}
