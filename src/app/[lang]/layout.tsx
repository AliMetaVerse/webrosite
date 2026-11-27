import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell, siteMetadata } from "@/components/site";
import { DEFAULT_LANG, LANG_IDS, isLang } from "@/lib/languages";

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

// English is served from "/" by app/(en); every other language gets a page
// here. Static export: only these params exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANG_IDS.filter((lang) => lang !== DEFAULT_LANG).map((lang) => ({
    lang,
  }));
}

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? siteMetadata(lang) : {};
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang) || lang === DEFAULT_LANG) notFound();
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
