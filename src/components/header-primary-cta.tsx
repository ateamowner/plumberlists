"use client";

import { usePathname } from "next/navigation";
import { quoteCta } from "@/lib/quote-cta";

const buttonClassName =
  "type-button inline-flex h-10 items-center rounded-full bg-primary px-4 text-primary-foreground hover:bg-accent-soft";

export function HeaderPrimaryCta() {
  const { href, label } = quoteCta(usePathname());

  return (
    <a href={href} className={buttonClassName}>
      {label}
    </a>
  );
}
