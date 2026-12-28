import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/editorial-cards";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Construction Services", description: "House construction, house renovation, and small and large shed construction.", alternates: { canonical: "/services" } };
export default function ServicesPage() {
  return <><PageHero eyebrow="Construction services" title="House and shed construction services." copy="Build a new house, renovate your existing home or add a shed sized to your needs."/><section className="home-section"><div className="shell content-grid services-grid">{services.map(service => <Reveal key={service.slug}><ServiceCard service={service}/></Reveal>)}</div></section></>;
}
