import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { HeaderPrimaryCta } from "@/components/header-primary-cta";
import { LogoIcon, Wordmark } from "@/theme/logo-mark";

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-2.5">
            <LogoIcon />
            <span className="min-w-0">
              <p className="text-[19px] sm:text-[22px]">
                <Wordmark />
              </p>
              <p className="type-eyebrow mt-1 hidden text-[10px] sm:block">
                Plumber directory, not a plumber
              </p>
            </span>
          </Link>
          <nav
            aria-label="Primary"
            className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] sm:gap-6"
          >
            <Link href="/#cities" className="opacity-80 transition-opacity hover:opacity-100">
              Cities
            </Link>
            <Link href="/for-pros/" className="opacity-80 transition-opacity hover:opacity-100">
              For pros
            </Link>
            <HeaderPrimaryCta />
          </nav>
        </div>
      </header>
      <div className="border-b border-border bg-card/60 px-4 py-2 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Disclosure className="text-xs leading-5" />
        </div>
      </div>
    </>
  );
}
