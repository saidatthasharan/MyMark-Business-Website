import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mymark.business"),
  title: { default: "MyMark.Business | One ecosystem. Every business possibility.", template: "%s | MyMark.Business" },
  description: "Discover the MyMark ecosystem of business applications for customer relationships, operations, procurement, revenue, market intelligence, and AI voice experiences.",
  openGraph: { type: "website", siteName: "MyMark.Business", title: "One ecosystem. Every business possibility.", description: "Connected business applications designed to help work move forward." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
