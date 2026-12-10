import type { ReactNode } from "react";
import type { City, Service } from "@/config/site";
import type { Faq } from "@/lib/content";
import * as waterHeaterWinter202611 from "./water-heater-winter-2026-11";
import * as frozenPipes202611 from "./frozen-pipes-2026-11";
import * as emergency247202612 from "./emergency-24-7-2026-12";
import * as plumbingLift202612 from "./plumbing-lift-2026-12";
import { seasonalRegistry } from "./registry";

/**
 * A seasonal block: optional extra cost-guide lines, section, and FAQ edits.
 * A block may also override the page title and meta description, and add one
 * intro paragraph. Each override renders nothing unless the page is listed in
 * registry.ts, so pages without a block keep the shared template output.
 */
export type SeasonalBlock = {
  CostLines?: (props: { city: City }) => ReactNode;
  Section?: (props: { city: City }) => ReactNode;
  faqs?: (city: City, base: Faq[]) => Faq[];
  title?: (city: City) => string | undefined;
  description?: (city: City) => string | undefined;
  intro?: (city: City) => string | undefined;
};

const blocks: Record<string, SeasonalBlock> = {
  "water-heater-winter-2026-11": waterHeaterWinter202611,
  "frozen-pipes-2026-11": frozenPipes202611,
  "emergency-24-7-2026-12": emergency247202612,
  "plumbing-lift-2026-12": plumbingLift202612,
};

function blockFor(city: City, service: Service): SeasonalBlock | undefined {
  const id = seasonalRegistry[`${city.slug}:${service.slug}`];
  return id ? blocks[id] : undefined;
}

/** FAQ list for the page (visible list and FAQPage JSON-LD use the same array). */
export function seasonalFaqs(city: City, service: Service, base: Faq[]): Faq[] {
  const block = blockFor(city, service);
  return block?.faqs ? block.faqs(city, base) : base;
}

/** Extra sourced lines rendered inside the cost guide, after its main line. */
export function SeasonalCostLines({ city, service }: { city: City; service: Service }) {
  const CostLines = blockFor(city, service)?.CostLines;
  return CostLines ? <CostLines city={city} /> : null;
}

export function SeasonalSection({ city, service }: { city: City; service: Service }) {
  const Section = blockFor(city, service)?.Section;
  return Section ? <Section city={city} /> : null;
}

/** Page title override from the block, if the block sets one for this city. */
export function seasonalTitle(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.title?.(city);
}

/** Meta description override from the block, if the block sets one. */
export function seasonalDescription(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.description?.(city);
}

/** One extra intro paragraph from the block, if the block sets one. */
export function seasonalIntro(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.intro?.(city);
}
