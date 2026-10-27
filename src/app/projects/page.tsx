import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { projects } from "@/lib/content";
export const metadata:Metadata={title:"Projects",description:"Explore selected residential, villa and commercial construction projects in Ahmedabad."};
export default function ProjectsPage(){return <><PageHero eyebrow="Project portfolio" title="Ideas made tangible." copy="Illustrative project entries demonstrate the gallery system and are ready for real case studies from the admin dashboard."/><section className="py-24"><div className="shell"><div className="mb-10 flex flex-wrap gap-2">{["All","Residential","Commercial","Villa","Ongoing"].map((x,i)=><button key={x} className={`px-4 py-2 text-sm font-bold ${i===0?"bg-zinc-950 text-white":"bg-zinc-100"}`}>{x}</button>)}</div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map(p=><Link href={`/projects/${p.slug}`} key={p.slug} className="group"><div className="relative aspect-[4/3] overflow-hidden"><Image src={p.image} alt={p.title} fill className="object-cover transition duration-700 group-hover:scale-105"/><span className="absolute right-4 top-4 grid size-11 place-items-center bg-amber-400"><ArrowUpRight/></span></div><p className="mt-5 text-xs font-bold uppercase tracking-[.15em] text-amber-600">{p.category} · {p.status}</p><h2 className="mt-2 font-serif text-3xl">{p.title}</h2><p className="mt-2 text-sm text-zinc-500">{p.location} · {p.area}</p></Link>)}</div></div></section></>}

