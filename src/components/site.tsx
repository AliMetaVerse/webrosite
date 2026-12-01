import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { WidgetInjector } from "./widget-injector";
import { themeBootScript } from "./theme";
import { PointerGlow } from "./motion";
import { Hero } from "./sections/hero";
import { Trust } from "./sections/trust";
import { Why } from "./sections/why";
import { Solutions } from "./sections/solutions";
import { Mission } from "./sections/mission";
import { Customers } from "./sections/customers";
import { Locations } from "./sections/locations";
import { CTA } from "./sections/cta";
import { fontVariables } from "@/lib/fonts";
import { DEFAULT_LANG, langBootScript, type LangId } from "@/lib/languages";
import { getMessages } from "@/lib/messages";
import { readWidgets } from "@/lib/widgets";

// Each language is its own statically rendered page: English at "/", the rest
// at "/fi/", "/sv/", "/de/". The two root layouts (app/(en) and app/[lang])
// both render this shell, so <html lang>, the title and every string are
// correct in the HTML itself — nothing is swapped in after hydration.

export function siteMetadata(lang: LangId): Metadata {
  const { meta } = getMessages(lang);
  return {
    title: meta.title,
    description: meta.description,
    keywords: [
      "survey platform",
      "reporting",
      "AI surveys",
      "employee experience",
      "customer experience",
      "GDPR",
      "Webropol",
    ],
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
    },
  };
}

export async function SiteShell({
  lang,
  children,
}: {
  lang: LangId;
  children: ReactNode;
}) {
  const widgets = await readWidgets();
  const t = getMessages(lang);
  return (
    <html
      lang={lang}
      className={`${fontVariables} h-full antialiased`}
      // The boot script below sets data-theme before React hydrates.
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's <head> */}
      <head>
        {/* Applies the saved side (night / day) before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        {lang === DEFAULT_LANG ? (
          <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
        ) : null}
      </head>
      <body className="flex min-h-full flex-col bg-surface text-fg">
        <Navbar
          lang={lang}
          nav={t.nav}
          themeLabel={t.theme.toggle}
          initialWidgets={widgets}
        />
        <main className="flex-1">{children}</main>
        <Footer t={t} />
        <WidgetInjector
          widgets={widgets}
          title={t.widget.title}
          closeLabel={t.widget.close}
        />
      </body>
    </html>
  );
}

export function HomePage({ lang }: { lang: LangId }) {
  const t = getMessages(lang);
  return (
    <>
      <Hero t={t} />
      <Trust t={t} />
      <Why t={t} />
      <Solutions t={t} />
      <Mission t={t} />
      <Customers t={t} />
      <Locations t={t} />
      <CTA t={t} />
      <PointerGlow />
    </>
  );
}
