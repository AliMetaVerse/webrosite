import { notFound } from "next/navigation";
import { HomePage } from "@/components/site";
import { isLang } from "@/lib/languages";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <HomePage lang={lang} />;
}
