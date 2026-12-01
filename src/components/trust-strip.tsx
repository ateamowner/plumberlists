import { site } from "@/config/site";

export function TrustStrip() {
  return (
    <section
      aria-label="Trust"
      className="max-w-full overflow-x-hidden border-y border-border py-4"
    >
      <ul className="flex max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {site.trustStrip.map((chip) => (
          <li
            key={chip}
            className="type-label flex items-center gap-2 font-medium text-foreground/85"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            {chip}
          </li>
        ))}
      </ul>
    </section>
  );
}
