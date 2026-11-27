import "../globals.css";
import { SiteShell, siteMetadata } from "@/components/site";

export const metadata = siteMetadata("en");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
