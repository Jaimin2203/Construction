import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Aarambh Buildworks | Construction Company in Ahmedabad", template: "%s | Aarambh Buildworks" },
  description: "Premium residential, commercial, turnkey and renovation services in Ahmedabad, delivered with transparent planning and rigorous quality control.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Aarambh Buildworks", images: ["/images/hero-construction.png"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context":"https://schema.org", "@type":["Organization","LocalBusiness"], name:"Aarambh Buildworks", url:siteUrl, telephone:"+91 79 4000 0000", email:"hello@example.com", address:{"@type":"PostalAddress", addressLocality:"Ahmedabad", addressRegion:"Gujarat", addressCountry:"IN"} };
  return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/><FloatingActions/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/></body></html>;
}

