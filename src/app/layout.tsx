import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Rahul Construction | House Construction, Renovation & Sheds", template: "%s | Rahul Construction" },
  description: "Rahul Construction builds new houses, renovates existing homes and constructs small and large custom-size sheds.",

  openGraph: { type: "website", locale: "en_IN", siteName: "Rahul Construction", images: ["/images/house-site.webp"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context":"https://schema.org", "@type":["Organization","LocalBusiness"], name:"Rahul Construction", url:siteUrl, telephone:"+91 9825751758", email:"jayminchahun6667@gmail.com" };
  return <html lang="en"><body><SiteHeader/><main className="public-main">{children}</main><SiteFooter/><FloatingActions/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/></body></html>;
}

