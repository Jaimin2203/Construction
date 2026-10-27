import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/content";
export const metadata: Metadata={title:"Construction Services",description:"House, villa, turnkey, commercial, industrial, renovation and specialist construction services in Ahmedabad."};
export default function ServicesPage(){return <><PageHero eyebrow="Construction services" title="Capability across every stage." copy="From structural shell to fully finished handover, engage one coordinated team or a focused specialist scope."/><section className="bg-[#f5f3ee] py-24"><div className="shell grid gap-px bg-zinc-300 md:grid-cols-2 lg:grid-cols-3">{services.map(s=><Link href={`/services/${s.slug}`} key={s.slug} className="group bg-[#f5f3ee] p-8 hover:bg-zinc-950 hover:text-white"><s.icon className="text-amber-500" size={34}/><p className="mt-10 text-xs font-bold uppercase tracking-[.17em] text-zinc-500">{s.category}</p><h2 className="mt-2 font-serif text-3xl">{s.title}</h2><p className="mt-4 min-h-12 text-sm leading-6 text-zinc-500">{s.short}</p><ArrowRight className="mt-7 group-hover:text-amber-400"/></Link>)}</div></section></>}

