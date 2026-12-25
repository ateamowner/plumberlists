/**
 * PlumberLists site config, brand, domain, inbox, cities, and services.
 * Theme tokens (accent, logo, hero) live in src/theme/tokens.ts.
 *
 * This is a lead-gen directory for plumbers, like TreeList.
 * It is not A Team Contracting doing plumbing.
 */

import { siteTheme } from "@/theme/tokens";

export const site = {
  name: "PlumberLists",
  legalName: "PlumberLists",
  domain: "plumberlists.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://plumberlists.com",
  email: "owner@ateamcontractings.com",
  leadsEmail: "owner@ateamcontractings.com",
  /** Native HTML POST to Formsubmit. No fetch/XHR, no API key. */
  formAction: "https://formsubmit.co/owner@ateamcontractings.com",
  formRedirect: "https://plumberlists.com/request-sent/",
  /**
   * Live Stripe Payment Link for Featured (paid placement) ($99/month).
   * Do not recreate or change this product in Stripe from the site repo.
   */
  featuredCheckoutUrl: "https://buy.stripe.com/6oUcN62yh8PibSJ4Rpdwc0b",
  tagline: "A directory of plumbers. Not a plumber.",
  /** Year label in titles, H1s and link text (2027 seasonal refresh, draft 01). */
  year: 2027,
  /**
   * Footer copyright year: the build year in US Eastern time, never earlier
   * than 2026 (2027 seasonal refresh, draft 01).
   */
  copyrightYear: Math.max(
    2026,
    Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
      }).format(new Date()),
    ),
  ),
  description:
    "Find plumbers in Dayton / Miami Valley. Unique city pages, paid spots labeled, quote requests held until an approved company is assigned.",
  disclosure:
    "PlumberLists is a directory, not a plumber. Paid spots are labeled. We do not invent company names, star ratings, or city-specific prices.",
  hero: {
    h1: "Need a plumber who actually calls back?",
    subline:
      "PlumberLists is a directory, not a contractor. Paid spots are labeled.",
  },
  trustStrip: [
    "No credit card",
    "Paid spots labeled",
    "Reply within 1 business day",
  ] as const,
  emptyMatch: {
    headline:
      "We are still verifying companies for this page. Send a request and we will follow up.",
    followUp: "Usually follow up within one business day",
  },
  /** Theme tokens moved to src/theme/tokens.ts (one file per site identity). */
  theme: siteTheme,
} as const;

export type ListingTier = "standard" | "featured" | "exclusive";

export type CityStatus = "live" | "coming_soon";

export type City = {
  slug: string;
  name: string;
  state: string;
  stateAbbr: string;
  status: CityStatus;
  nearbySlugs: string[];
  parentSlug?: string;
  /** Public geographic context used in copy. Not pricing. */
  setting: string;
  housing: string;
  winter: string;
  utility: string;
};

export type Service = {
  slug: string;
  name: string;
  formValue: string;
  blurb: string;
};

export const services: Service[] = [
  {
    slug: "plumbing",
    name: "Plumbing",
    formValue: "plumbing",
    blurb: "Leaks, fixtures, supply lines, and general residential plumbing.",
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    formValue: "drain cleaning",
    blurb: "Slow or backed-up sinks, tubs, toilets, and main-line clogs.",
  },
  {
    slug: "water-heater",
    name: "Water Heater",
    formValue: "water heater",
    blurb: "Repair or replace a tank or tankless water heater.",
  },
  {
    slug: "emergency-plumbing",
    name: "Emergency Plumbing",
    formValue: "emergency",
    blurb: "Burst pipes, no water, sewage backup, or a leak that cannot wait.",
  },
];

export const formServiceTypes = [
  { value: "plumbing", label: "Plumbing" },
  { value: "drain cleaning", label: "Drain cleaning" },
  { value: "water heater", label: "Water heater" },
  { value: "emergency", label: "Emergency" },
  { value: "other", label: "Other" },
] as const;

export const formTimings = [
  { value: "emergency", label: "Emergency, need someone now" },
  { value: "this_week", label: "This week" },
  { value: "this_month", label: "This month" },
  { value: "planning", label: "Planning, no rush" },
] as const;

export const formPropertyTypes = [
  { value: "", label: "Prefer not to say" },
  { value: "house", label: "House" },
  { value: "duplex", label: "Duplex / townhome" },
  { value: "apartment", label: "Apartment / condo" },
  { value: "commercial", label: "Commercial" },
  { value: "hoa", label: "HOA / common area" },
  { value: "vacant", label: "Vacant lot" },
  { value: "other", label: "Other" },
] as const;

export const cities: City[] = [
  {
    slug: "dayton-oh",
    name: "Dayton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "kettering-oh",
      "oakwood-oh",
      "beavercreek-oh",
      "huber-heights-oh",
      "riverside-oh",
      "vandalia-oh",
      "trotwood-oh",
      "englewood-oh",
      "miamisburg-oh",
      "west-carrollton-oh",
      "moraine-oh",
      "bellbrook-oh",
      "springboro-oh",
      "fairborn-oh",
      "troy-oh",
      "clayton-oh",
      "brookville-oh",
      "germantown-oh",
    ],
    setting:
      "Dayton sits in the Miami Valley on older city lots. AES Ohio is the usual electric utility. Pre-war and postwar houses often mix galvanized, copper, and later PVC, access in basements and alleys matters more than a suburban slab.",
    housing:
      "Tight urban lots, shared side yards, and unfinished basements are common in older Dayton neighborhoods.",
    winter:
      "Winter freeze hits exposed basement and crawlspace lines, hose bibs, and poorly insulated supply runs after a polar-vortex night.",
    utility: "AES Ohio",
  },
  {
    slug: "kettering-oh",
    name: "Kettering",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "oakwood-oh",
      "centerville-oh",
      "beavercreek-oh",
      "riverside-oh",
      "miamisburg-oh",
      "west-carrollton-oh",
      "moraine-oh",
      "bellbrook-oh",
      "springboro-oh",
    ],
    setting:
      "Kettering is a southern Dayton suburb of mid-century ranches and split-levels on AES Ohio. Mature trees and older laterals sit under quiet streets. Garage and crawlspace pipes freeze when insulation is thin.",
    housing:
      "1950s–70s ranches and split-levels with one or two baths and original laterals under the slab or in a short crawlspace.",
    winter:
      "Freeze risk is highest on poorly insulated garage walls, crawlspace supply, and outdoor hose bibs after a hard Miami Valley freeze.",
    utility: "AES Ohio",
  },
  {
    slug: "beavercreek-oh",
    name: "Beavercreek",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "kettering-oh",
      "fairborn-oh",
      "riverside-oh",
      "xenia-oh",
      "centerville-oh",
      "bellbrook-oh",
    ],
    setting:
      "Beavercreek sits east of Dayton near Wright-Patterson Air Force Base. AES Ohio serves most bills. Wider subdivision lots mix with older laterals; winter freeze still finds unheated additions and hose bibs.",
    housing:
      "Later subdivisions and some older laterals near Wright-Patt, with more bathrooms and longer supply runs than a Dayton city lot.",
    winter:
      "Polar-vortex nights freeze hose bibs and unheated additions even on wider lots that look newer from the street.",
    utility: "AES Ohio",
  },
  {
    slug: "centerville-oh",
    name: "Centerville",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "kettering-oh",
      "oakwood-oh",
      "miamisburg-oh",
      "beavercreek-oh",
      "dayton-oh",
      "moraine-oh",
      "bellbrook-oh",
      "springboro-oh",
      "franklin-oh",
    ],
    setting:
      "Centerville and the Washington Township overlap south of Dayton have 1960s–90s colonials on AES Ohio. More bathrooms and longer runs than a Kettering ranch. Ice-season slab and crawlspace leaks show up after a freeze-thaw week.",
    housing:
      "Colonials and two-stories with more fixtures and longer copper or PEX runs than a single-bath ranch.",
    winter:
      "Ice-season leaks show up at slabs, crawlspaces, and exterior walls after a freeze-thaw week.",
    utility: "AES Ohio",
  },
  {
    slug: "huber-heights-oh",
    name: "Huber Heights",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "riverside-oh",
      "vandalia-oh",
      "trotwood-oh",
      "englewood-oh",
      "fairborn-oh",
      "springfield-oh",
      "troy-oh",
      "clayton-oh",
    ],
    setting:
      "Huber Heights is a northern Dayton suburb of 1950s–70s brick ranches. AES Ohio is typical. Many original supply lines are aging. Unheated garage utility walls freeze first in a Miami Valley winter.",
    housing:
      "Postwar brick ranches with original supply lines and a utility wall or garage that was never meant to stay warm.",
    winter:
      "Unheated garage utility walls and hose bibs freeze first when AES Ohio customers lose heat or leave a vacant ranch cold.",
    utility: "AES Ohio",
  },
  {
    slug: "fairborn-oh",
    name: "Fairborn",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "riverside-oh",
      "beavercreek-oh",
      "huber-heights-oh",
      "xenia-oh",
    ],
    setting:
      "Fairborn sits next to Wright-Patterson Air Force Base. AES Ohio is the usual utility. Downtown older stock and military-era housing sit on mixed lots. Winter freeze finds older crawlspaces and poorly insulated utility rooms.",
    housing:
      "A mix of older downtown houses and military-adjacent housing with crawlspaces that were never well sealed.",
    winter:
      "Older crawlspaces and utility rooms freeze when a polar-vortex night follows a mild week.",
    utility: "AES Ohio",
  },
  {
    slug: "miamisburg-oh",
    name: "Miamisburg",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "west-carrollton-oh",
      "kettering-oh",
      "centerville-oh",
      "moraine-oh",
      "springboro-oh",
      "germantown-oh",
      "franklin-oh",
    ],
    setting:
      "Miamisburg sits on the Great Miami River with hillside lots and a historic downtown. AES Ohio serves most homes. Older clay laterals and tight staging on hillsides matter. Exposed crawlspaces freeze on the bluff side of a lot.",
    housing:
      "Hillside lots, downtown two-stories, and older clay laterals that are harder to reach than a Huber ranch slab.",
    winter:
      "Exposed hillside crawlspaces and river-adjacent basements freeze faster than a flat suburban lot.",
    utility: "AES Ohio",
  },
  {
    slug: "xenia-oh",
    name: "Xenia",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "beavercreek-oh",
      "fairborn-oh",
      "springfield-oh",
      "bellbrook-oh",
    ],
    setting:
      "Xenia is the Greene County seat, with older housing mixed with post-storm rebuilds. AES Ohio is typical. Wind-driven cold and winter freeze hit older pipes that a newer rebuild does not have.",
    housing:
      "Older stock next to post-storm rebuilds, the plumbing story is not the same on every block.",
    winter:
      "Wind-driven cold and winter freeze hit older pipes; a rebuild next door does not tell you what is in your walls.",
    utility: "AES Ohio",
  },
  {
    slug: "vandalia-oh",
    name: "Vandalia",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "huber-heights-oh",
      "trotwood-oh",
      "englewood-oh",
      "tipp-city-oh",
      "troy-oh",
      "clayton-oh",
    ],
    setting:
      "Vandalia sits north of Dayton on the I-70 / airport corridor. AES Ohio is the usual bill. Ranches and tri-levels are simpler geometry than a Centerville colonial. Freeze shows up in low utility rooms and unheated additions.",
    housing:
      "Ranches and tri-levels near the airport corridor, simpler geometry than a two-story colonial.",
    winter:
      "Low utility rooms and unheated additions freeze when a vacant or lightly heated house sits through a Miami Valley cold snap.",
    utility: "AES Ohio",
  },
  {
    slug: "springfield-oh",
    name: "Springfield",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "huber-heights-oh",
      "riverside-oh",
      "fairborn-oh",
      "xenia-oh",
      "troy-oh",
    ],
    setting:
      "Springfield is a Clark County city northeast of Dayton with older city lots and brick two-stories. AES Ohio is common. Unfinished basements and aging laterals are typical. Winter freeze in those basements is a recurring reason people request a plumber.",
    housing:
      "Older city lots, brick two-stories, and unfinished basements with aging laterals.",
    winter:
      "Unfinished Springfield basements freeze when heat is cut back; exposed supply and waste lines are the first to fail.",
    utility: "AES Ohio",
  },
  {
    slug: "tipp-city-oh",
    name: "Tipp City",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "vandalia-oh",
      "huber-heights-oh",
      "trotwood-oh",
      "englewood-oh",
      "dayton-oh",
      "troy-oh",
      "clayton-oh",
    ],
    setting:
      "Tipp City is a Miami County town north of Dayton: a canal-era downtown plus later subdivisions. AES Ohio is typical. Historic downtown crawlspaces and newer suburban slabs are different jobs. Winter freeze hits the older downtown stock first.",
    housing:
      "Canal-era downtown houses with crawlspaces sit next to later Miami County subdivisions on slabs.",
    winter:
      "Historic downtown crawlspaces freeze first; later subdivision slabs have a different freeze story (hose bibs and unfinished bonus rooms).",
    utility: "AES Ohio",
  },
  {
    slug: "oakwood-oh",
    name: "Oakwood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "kettering-oh",
      "centerville-oh",
      "beavercreek-oh",
      "west-carrollton-oh",
      "moraine-oh",
      "bellbrook-oh",
    ],
    setting:
      "Oakwood is a small inner-ring city immediately south of Dayton, with tree-lined streets and early 20th-century two-stories. AES Ohio is typical. Tighter lots and older laterals than a later Kettering ranch. Winter freeze hits crawlspaces and hose bibs on that older stock first.",
    housing:
      "Tudor, colonial, and foursquare houses on shaded lots, unfinished basements or short crawlspaces, not a 1990s slab subdivision.",
    winter:
      "Mature shade and older crawlspaces freeze first after a Miami Valley polar-vortex night; hose bibs and poorly insulated supply runs split on the early 20th-century stock.",
    utility: "AES Ohio",
  },
  {
    slug: "west-carrollton-oh",
    name: "West Carrollton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "miamisburg-oh",
      "kettering-oh",
      "oakwood-oh",
      "centerville-oh",
      "trotwood-oh",
      "moraine-oh",
      "springboro-oh",
      "germantown-oh",
      "franklin-oh",
    ],
    setting:
      "West Carrollton sits on the Great Miami River immediately south of Dayton and north of Miamisburg, along the I-75 / Dixie Drive corridor. AES Ohio is typical. Postwar ranches sit next to older downtown stock on flatter river-valley lots than a Miamisburg hillside. Winter freeze hits garage-wall supply and river-adjacent crawlspaces first.",
    housing:
      "1950s–70s ranches and split-levels on flatter river-valley lots than a Miamisburg hillside, unfinished basements or short crawlspaces, not an Oakwood Tudor.",
    winter:
      "River-adjacent crawlspaces and unheated garage walls freeze after a Miami Valley polar-vortex night; hose bibs and poorly insulated supply runs on postwar stock split first.",
    utility: "AES Ohio",
  },
  {
    slug: "trotwood-oh",
    name: "Trotwood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "vandalia-oh",
      "englewood-oh",
      "huber-heights-oh",
      "tipp-city-oh",
      "west-carrollton-oh",
      "clayton-oh",
      "brookville-oh",
    ],
    setting:
      "Trotwood is a northwest Dayton inner-ring city along the Salem Avenue / SR 49 corridor. AES Ohio is typical. Postwar ranches and modest two-stories sit on flatter lots than a Miamisburg hillside, older than a later Huber Heights subdivision street. Winter freeze hits unheated garage utility walls and Salem-corridor crawlspaces first.",
    housing:
      "1950s–70s ranches and modest two-stories on the Salem Avenue / SR 49 corridor, original laterals and short crawlspaces, not a canal-era Tipp downtown or an Oakwood Tudor.",
    winter:
      "Unheated garage utility walls and postwar crawlspaces freeze after a Miami Valley polar-vortex night; hose bibs and poorly insulated supply runs on Salem-corridor stock split first.",
    utility: "AES Ohio",
  },
  {
    slug: "englewood-oh",
    name: "Englewood",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "vandalia-oh",
      "trotwood-oh",
      "dayton-oh",
      "huber-heights-oh",
      "tipp-city-oh",
      "troy-oh",
      "clayton-oh",
      "brookville-oh",
    ],
    setting:
      "Englewood sits northwest of Dayton where I-70 meets the National Road (US-40). AES Ohio is typical. A small older downtown core along US-40 sits next to later subdivision streets toward the interstate, not a Salem Avenue inner-ring ranch town and not an airport-corridor tri-level suburb. Winter freeze hits National Road crawlspaces first, then unheated garage walls on later lots.",
    housing:
      "Older National Road two-stories and modest downtown stock sit next to later I-70-adjacent subdivisions, unfinished basements or short crawlspaces in the core, slabs and garage utility walls on later streets.",
    winter:
      "National Road crawlspaces freeze first after a Miami Valley polar-vortex night; later subdivision lots fail at hose bibs and unheated garage walls rather than a Trotwood Salem-corridor ranch pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "riverside-oh",
    name: "Riverside",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "huber-heights-oh",
      "fairborn-oh",
      "beavercreek-oh",
      "kettering-oh",
      "springfield-oh",
    ],
    setting:
      "Riverside sits on the east and northeast edge of Dayton along the Airway Road / Harshman corridor, next to Wright-Patterson Air Force Base. AES Ohio is typical. Older east-side city lots sit next to later subdivision streets toward the base, not an I-70 / National Road town, not a Salem Avenue inner-ring ranch suburb, and not a south I-75 river-valley city. Winter freeze hits unfinished basements on the older east-side stock first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older east-Dayton two-stories and postwar ranches on the Harshman / Airway corridor sit next to later Wright-Patt-adjacent subdivision lots, unfinished basements or short crawlspaces on the older stock, slabs and garage utility walls on later streets.",
    winter:
      "Older east-side basements and crawlspaces freeze first after a Miami Valley polar-vortex night; later subdivision lots fail at hose bibs and unheated garage walls rather than a West Carrollton river-valley or Englewood National Road pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "moraine-oh",
    name: "Moraine",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "dayton-oh",
      "west-carrollton-oh",
      "kettering-oh",
      "oakwood-oh",
      "centerville-oh",
      "miamisburg-oh",
    ],
    setting:
      "Moraine sits immediately south of Dayton along the Dixie Drive / I-75 corridor, between the city and West Carrollton/Miamisburg. AES Ohio is typical. Older industrial-adjacent streets mix with later subdivision stock, not an Airway / Harshman east-side town, not a Salem Avenue ranch suburb, and not an I-70 / National Road interchange. Winter freeze hits unfinished basements on the older industrial-residential blocks first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older industrial-adjacent two-stories and postwar houses on the Dixie Drive / I-75 corridor sit next to later south-Dayton subdivision lots, unfinished basements or short crawlspaces on the older mix, slabs and garage utility walls on later streets.",
    winter:
      "Older industrial-residential basements and crawlspaces freeze first after a Miami Valley polar-vortex night; later subdivision lots fail at hose bibs and unheated garage walls rather than a West Carrollton river-valley or Riverside Wright-Patt pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "bellbrook-oh",
    name: "Bellbrook",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "centerville-oh",
      "kettering-oh",
      "beavercreek-oh",
      "xenia-oh",
      "dayton-oh",
      "oakwood-oh",
      "springboro-oh",
    ],
    setting:
      "Bellbrook is an eastern Greene County suburb southeast of Dayton, Kettering, and Centerville, on the Sugarcreek Township side of Little Sugar Creek. AES Ohio is typical. Historic downtown houses along Franklin Street and the Feedwire Road corridor sit next to later subdivision streets toward Centerville and Springboro, not a Dixie Drive industrial mix, not an Airway Road base town, and not a Salem Avenue or National Road ranch suburb. Winter freeze hits unfinished basements on the older village stock first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older village two-stories and modest downtown houses along Franklin Street sit next to later Sugarcreek Township subdivision lots toward Centerville and Springboro, unfinished basements or short crawlspaces in the historic core, slabs and garage utility walls on later streets.",
    winter:
      "Older village basements and crawlspaces along Franklin Street and Little Sugar Creek freeze first after a Miami Valley polar-vortex night; later subdivision lots toward Centerville fail at hose bibs and unheated garage walls rather than a Dixie Drive industrial-residential or Airway Road pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "springboro-oh",
    name: "Springboro",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "centerville-oh",
      "miamisburg-oh",
      "dayton-oh",
      "kettering-oh",
      "bellbrook-oh",
      "west-carrollton-oh",
      "germantown-oh",
      "franklin-oh",
    ],
    setting:
      "Springboro is a southern Warren County suburb between Centerville/Miamisburg and Franklin on the I-75 / OH-73 corridor, on the Clearcreek Township side. AES Ohio is typical. Historic downtown houses along Main Street / OH-73 sit next to later subdivision stock toward Centerville and the Austin Road / I-75 interchange, not Bellbrook's Franklin Street / Little Sugar Creek Greene County village, not a Dixie Drive industrial mix, and not a West Carrollton river-valley ranch suburb. Winter freeze hits unfinished basements on the older village stock first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older village two-stories and modest downtown houses along Main Street / OH-73 sit next to later Clearcreek Township subdivision lots toward Centerville and the Austin Road / I-75 interchange, unfinished basements or short crawlspaces in the historic core, slabs and garage utility walls on later streets.",
    winter:
      "Older village basements and crawlspaces along Main Street / OH-73 freeze first after a Miami Valley polar-vortex night; later subdivision lots toward Centerville and Austin Road fail at hose bibs and unheated garage walls rather than a Franklin Street / Little Sugar Creek, Dixie Drive industrial-residential, or West Carrollton river-valley pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "troy-oh",
    name: "Troy",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "tipp-city-oh",
      "vandalia-oh",
      "dayton-oh",
      "englewood-oh",
      "huber-heights-oh",
      "springfield-oh",
    ],
    setting:
      "Troy is the Miami County seat north of Dayton on the Great Miami River / I-75 corridor. AES Ohio is typical. A larger county-seat historic core along Market Street and the downtown square sits next to later schools and subdivision stock toward Tipp City and Casstown, not Springboro's Warren County Main Street / OH-73 village, not Bellbrook's Franklin Street Greene County core, and not Tipp City's smaller canal-era suburb identity. Winter freeze hits unfinished basements on the older river-adjacent downtown stock first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older downtown two-stories and river-adjacent houses along Market Street and the square sit next to later Miami County subdivision lots toward Tipp City and Casstown, unfinished basements or short crawlspaces in the historic core, slabs and garage utility walls on later streets.",
    winter:
      "Older downtown basements near the river and Market Street freeze first after a Miami Valley polar-vortex night; later subdivision lots toward Tipp City fail at hose bibs and unheated garage walls rather than a Springboro Main Street / OH-73, Bellbrook Franklin Street, or smaller Tipp City canal-suburb pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "clayton-oh",
    name: "Clayton",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "englewood-oh",
      "trotwood-oh",
      "dayton-oh",
      "vandalia-oh",
      "tipp-city-oh",
      "huber-heights-oh",
      "brookville-oh",
    ],
    setting:
      "Clayton is a northwest Montgomery County city north of Dayton in the Northmont area, formed in 1998 when the old village of Clayton (first platted as Salem) merged with the rest of Randolph Township. AES Ohio is typical. Older township farmhouses and larger rural-edge lots around the original Old Salem Road village sit next to later subdivision streets near I-70 toward Englewood, Union, and Trotwood, not Englewood's small National Road downtown, not Trotwood's Salem Avenue inner-ring ranch blocks, and not a Vandalia airport-corridor tri-level suburb. Winter freeze hits long supply runs and crawlspaces on the older township houses first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older township farmhouses and modest houses on larger former Randolph Township parcels sit next to later Northmont-area subdivision lots toward Englewood and Union, crawlspaces, unfinished basements, and longer service runs on the older stock, slabs and garage utility walls on later streets.",
    winter:
      "Older township crawlspaces and long exposed runs on rural-edge lots freeze first after a Miami Valley polar-vortex night; later subdivision lots toward Englewood fail at hose bibs and unheated garage walls rather than an Englewood National Road, Trotwood Salem-corridor ranch, or Vandalia airport-corridor pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "brookville-oh",
    name: "Brookville",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "clayton-oh",
      "englewood-oh",
      "trotwood-oh",
      "dayton-oh",
    ],
    setting:
      "Brookville is a small western Montgomery County city on I-70 at the SR 49 exit, about 15 miles west of downtown Dayton in the old Perry Township farm belt. AES Ohio is typical. A compact older downtown around Market Street sits next to later subdivision streets and rural-edge lots on well and septic out toward the Preble County line, not Clayton's merged Randolph Township subdivisions, not Englewood's National Road core, and not Trotwood's Salem Avenue inner-ring ranches. Winter freeze hits older downtown crawlspaces and long rural service runs first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older downtown houses with crawlspaces and unfinished basements, Perry Township farmhouses on larger parcels (some on private wells), and later subdivision ranches and two-stories near the I-70 interchange, tight older access versus slab and garage utility walls on newer streets.",
    winter:
      "Downtown crawlspaces and long exposed runs to rural-edge farmhouses and well tanks freeze first after a Miami Valley polar-vortex night; later subdivision lots near I-70 fail at hose bibs and unheated garage walls rather than a Clayton township, Englewood National Road, or Trotwood Salem-corridor pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "germantown-oh",
    name: "Germantown",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "miamisburg-oh",
      "springboro-oh",
      "west-carrollton-oh",
      "dayton-oh",
      "franklin-oh",
    ],
    setting:
      "Germantown is a small southwest Montgomery County city on Twin Creek along SR 4 and SR 725, west of Miamisburg and the I-75 corridor in the old German Township farm belt. AES Ohio is typical. A compact historic downtown sits next to later subdivision streets and rural-edge lots on well and septic out toward Farmersville and the Butler and Preble county lines, not Miamisburg's Great Miami River hillsides, not Springboro's OH-73 Warren County village, and not West Carrollton's Dixie Drive river-valley ranches. Winter freeze hits older downtown basements and crawlspaces first, then long rural service runs, hose bibs, and unheated garage walls on later lots.",
    housing:
      "Older downtown two-stories and cottages with unfinished basements or crawlspaces, German Township farmhouses on larger parcels (some on private wells and septic), and later subdivision ranches and two-stories on the edges of town, tight older access versus slab and garage utility walls on newer streets.",
    winter:
      "Older downtown crawlspaces and long exposed runs to rural-edge farmhouses and well tanks freeze first after a Miami Valley polar-vortex night; later subdivision lots fail at hose bibs and unheated garage walls rather than a Miamisburg hillside, Springboro OH-73 village, or West Carrollton river-valley pattern.",
    utility: "AES Ohio",
  },
  {
    slug: "franklin-oh",
    name: "Franklin",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [
      "springboro-oh",
      "miamisburg-oh",
      "germantown-oh",
      "west-carrollton-oh",
      "centerville-oh",
    ],
    setting:
      "Franklin is a Warren County mill town on the Great Miami River, just west of I-75, south of Miamisburg and Springboro toward the Middletown and Carlisle side of the valley. Duke Energy is the typical electric utility. The City of Franklin electric aggregation page (https://www.franklinohio.org/residents/electric_aggregation.php) says residents receive a monthly bill from Duke Energy, which is a different utility than the AES Ohio cities immediately north. A compact older downtown and river-adjacent streets sit next to later subdivision edges toward Springboro, not Springboro's Main Street / OH-73 village core, not Miamisburg's hillside river town, and not Germantown's Twin Creek / German Township farm-edge pattern. Winter freeze hits older downtown and river-side basements and crawlspaces first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older mill-town two-stories and cottages near the river and downtown, mid-century houses on the central streets, and later subdivision ranches and two-stories on the edges toward Springboro, unfinished basements or crawlspaces on the older stock, slabs and garage utility walls on newer streets.",
    winter:
      "Older downtown and river-adjacent basements and crawlspaces freeze first after a Miami Valley polar-vortex night; later subdivision lots toward Springboro fail at hose bibs and unheated garage walls rather than a Springboro OH-73 village, Miamisburg hillside, or Germantown Twin Creek farm-edge pattern.",
    utility: "Duke Energy",
  },
  {
    slug: "columbus-oh",
    name: "Columbus",
    state: "Ohio",
    stateAbbr: "OH",
    status: "live",
    nearbySlugs: [],
    setting:
      "Columbus is Ohio's capital, on the Scioto and Olentangy rivers in Franklin County. AEP Ohio (Ohio Power) is the typical investor-owned electric utility; the City of Columbus Division of Power also serves some addresses. The city's Power FAQs (https://www.columbus.gov/Services/Public-Utilities/About-Public-Utilities/Division-of-Power/Power-FAQs) say that in many areas customers can be served by AEP or the Division of Power, which is a different setup than a single-utility Dayton / Miami Valley AES Ohio city. Older in-town neighborhoods such as German Village, Victorian Village, Italian Village, Clintonville, and Franklinton sit on tighter city lots with unfinished basements, next to later annexed subdivision streets toward the edges of the city, not a Dublin or Hilliard suburban pattern. Winter freeze hits those older basements first, then hose bibs and unheated garage walls on later lots.",
    housing:
      "Older city two-stories and cottages in German Village, Victorian Village, Italian Village, Clintonville, and Franklinton typically have unfinished basements or short crawlspaces; later annexed subdivision ranches and two-stories toward the edges of the city often sit on slabs or short crawlspaces with garage utility walls.",
    winter:
      "Older in-town basements and crawlspaces freeze after a central-Ohio polar-vortex night; later annexed lots fail at hose bibs and unheated garage walls rather than a German Village or Clintonville cellar pattern.",
    utility: "AEP Ohio",
  },

];

export const liveCitySlugs = cities
  .filter((city) => city.status === "live")
  .map((city) => city.slug);

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getNearbyCities(city: City): City[] {
  return city.nearbySlugs
    .map((slug) => getCity(slug))
    .filter((item): item is City => Boolean(item));
}

export function getParentCity(city: City): City | undefined {
  return city.parentSlug ? getCity(city.parentSlug) : undefined;
}

/** Match `trailingSlash: true` so sitemap locs, canonicals, and crumbs do not 301. */
export function withTrailingSlash(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function cityPath(city: City | string): string {
  const slug = typeof city === "string" ? city : city.slug;
  return withTrailingSlash(`/${slug}`);
}

/** One-line card copy from existing setting text. Do not invent a new city field. */
export function cityOneLiner(city: City): string {
  const first = city.setting.split(/(?<=\.)\s/)[0]?.trim() ?? city.setting;
  return first;
}

export function servicePath(city: City | string, service: Service | string): string {
  const citySlug = typeof city === "string" ? city : city.slug;
  const serviceSlug = typeof service === "string" ? service : service.slug;
  return withTrailingSlash(`/${citySlug}/${serviceSlug}`);
}

/** Pages with fewer verified listings than this are noindexed, dropped from the sitemap, and lose "Best" in the title (Anthony 2026-10-21). */
export const MIN_INDEXABLE_LISTINGS = 3;

/** Plain title/H1 for a page that does not yet have enough verified listings. */
export function plainTitle(service: Service, city: City): string {
  return `${serviceTitleNoun[service.slug] ?? service.name} in ${city.name}, ${city.stateAbbr}`;
}

export function lockedH1(service: Service, city: City): string {
  return `Best ${serviceTitleNoun[service.slug] ?? service.name} in ${city.name}, ${city.stateAbbr} (${site.year})`;
}

/** City hub title: descriptive and keeps "Best" (Anthony 10/16). Falls back to shorter forms for long city names. */
export function hubTitle(city: City): string {
  const options = [
    `Best Plumbers in ${city.name}, ${city.stateAbbr}: Compare Local Plumbing Companies`,
    `Best Plumbers in ${city.name}, ${city.stateAbbr}: Compare Local Companies`,
    `Best Plumbers in ${city.name}, ${city.stateAbbr}: Local Companies`,
  ];
  return options.find((title) => title.length <= 60) ?? `Best Plumbers in ${city.name}, ${city.stateAbbr}`;
}

/** Search-style noun per service for title tags ("Best Plumbers", not "Best Plumbing"). */
const serviceTitleNoun: Record<string, string> = {
  "plumbing": "Plumbing Repair Companies",
  "drain-cleaning": "Drain Cleaning Companies",
  "water-heater": "Water Heater Repair & Installation",
  "emergency-plumbing": "Emergency Plumbers",
};

/** Title tag: "Best <noun> in City, ST, year", keeping "Best" (Anthony 10/16); shorter fallbacks for long names. */
export function pageTitle(service: Service, city: City): string {
  const noun = serviceTitleNoun[service.slug] ?? service.name;
  const options = [
    `Best ${noun} in ${city.name}, ${city.stateAbbr} (${site.year})`,
    `Best ${noun} in ${city.name}, ${city.stateAbbr}`,
    `Best ${service.name} in ${city.name}, ${city.stateAbbr} (${site.year})`,
    `Best ${service.name} in ${city.name}, ${city.stateAbbr}`,
  ];
  const base = options.find((title) => title.length <= 60) ?? `Best ${service.name} in ${city.name}`;
  if (base.length >= 50) return base;
  // Bing flags titles under 50 characters: add the site name, dropping the year if that is what keeps it in range.
  const withoutYear = base.replace(` (${site.year})`, "");
  const candidates = [`${base} | ${site.name}`, `${withoutYear} | ${site.name}`];
  return candidates.find((t) => t.length >= 50 && t.length <= 60) ?? base;
}

export type CostGuide = {
  line: string;
  sourceName: string;
  sourceUrl: string;
};

export const costGuides: Record<string, CostGuide> = {
  plumbing: {
    line: "Professional plumbing services typically $182–$500, with service-call fees often $150–$250.",
    sourceName: "Angi 2026",
    sourceUrl: "https://www.angi.com/articles/plumber-cost.htm",
  },
  "drain-cleaning": {
    line: "Drain cleaning averages about $246 and typically falls between $147 and $352.",
    sourceName: "Angi",
    sourceUrl: "https://www.angi.com/articles/how-much-does-drain-cleaning-cost.htm",
  },
  "water-heater": {
    line: "Tank-style water heater replacement typically $881–$1,825, average about $1,347. Tankless systems run $1,400–$3,900.",
    sourceName: "Angi 2026",
    sourceUrl:
      "https://www.angi.com/articles/how-much-does-water-heater-installation-cost.htm",
  },
  "emergency-plumbing": {
    line: "Emergency plumber services typically $100–$500 per hour, with holiday calls up to $600.",
    sourceName: "Angi 2026",
    sourceUrl: "https://www.angi.com/articles/emergency-plumber-cost.htm",
  },
};

export const costGuide = costGuides.plumbing;

export const costDisclaimer =
  "These are national published ranges, not a Dayton / Miami Valley survey. PlumberLists does not invent city-specific dollar amounts.";

/**
 * Site identity (AIO, 2026-12-11). One sentence that says what the site is,
 * where it covers, and how companies get listed. Used on the homepage,
 * About, How we list, llms.txt and the Organization JSON-LD.
 *
 * TODO(Anthony): set `operator` to who runs PlumberLists (person or company
 * name, as you want it shown). Left null on purpose so nothing is invented;
 * while null, the sentence simply leaves the "run by" part out.
 * TODO(Anthony): add real profile URLs to `sameAs` (Google Business Profile,
 * LinkedIn, Facebook) once they exist. None were found on 2026-12-11.
 */
export const identity = {
  operator: null as string | null,
  areaLabel: "Dayton and the Miami Valley, Ohio",
  areaServed: ["Dayton, OH", "Miami Valley, OH"],
  listingMethod:
    "A company is listed only after we match it to the City of Dayton Registered Plumbing Contractors list or a published Ohio plumbing license, and to its own website. Standard listings are free; paid Featured spots are labeled.",
  /** Look-alike sites that AI answers confuse with this one (week-8 audit, 2026-12-10). */
  notAffiliatedWith: ["ThePlumberList.com"],
  sameAs: [] as string[],
};

export function identitySentence() {
  const runBy = identity.operator ? `, run by ${identity.operator},` : "";
  return `${site.name} (${site.domain})${runBy} is an independent directory of plumbing companies serving ${identity.areaLabel}. ${identity.listingMethod}`;
}

export function notAffiliatedLine() {
  return identity.notAffiliatedWith.length
    ? `Not affiliated with ${identity.notAffiliatedWith.join(" or ")}.`
    : "";
}
