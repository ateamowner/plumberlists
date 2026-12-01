import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { AdSenseLoader } from "@/components/adsense-loader";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GaScript } from "@/components/ga-script";
import { site } from "@/config/site";
import "./globals.css";
import { shareImage } from "@/lib/share-meta";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Best Plumbers in Dayton & the Miami Valley | ${site.name}`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage.url],
  },
};

const themeVars = Object.entries({
  "--background": site.theme.background,
  "--foreground": site.theme.foreground,
  "--card": site.theme.card,
  "--card-foreground": site.theme.foreground,
  "--primary": site.theme.primary,
  "--primary-foreground": site.theme.primaryForeground,
  "--secondary": site.theme.muted,
  "--secondary-foreground": site.theme.foreground,
  "--muted": site.theme.muted,
  "--muted-foreground": site.theme.mutedForeground,
  "--accent": site.theme.accent,
  "--accent-foreground": site.theme.accentForeground,
  "--border": site.theme.border,
  "--input": site.theme.border,
  "--ring": site.theme.ring,
  "--destructive": "#8b1e1e",
  "--shadow-card": site.theme.shadow,
})
  .map(([key, value]) => `${key}: ${value}`)
  .join("; ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full overflow-x-hidden scroll-smooth antialiased`}
    >
      <head>
        {/*
          Webmaster verification placeholders, do not invent codes.
          Bing Webmaster Tools (msvalidate.01): Anthony must add
          plumberlists.com in Bing Webmaster Tools, then replace this
          comment with <meta name="msvalidate.01" content="PASTE_CODE" />.
          Google site verification: HTML file is already at
          /googled3ae2edf58b5b2f8.html. Add
          <meta name="google-site-verification" content="PASTE_CODE" />
          only after Anthony pastes a real Search Console code.
        */}
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-background text-foreground">
        <AdSenseLoader />
        <style>{`:root { ${themeVars}; }`}</style>
        <GaScript />
        <SiteHeader />
        <main className="min-w-0 flex-1 overflow-x-hidden">{children}</main>
        <SiteFooter />
        <MobileStickyCta />
      </body>
    </html>
  );
}
