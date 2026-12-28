import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/content";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(x=>x.slug===slug);return p?{title:p.title,description:p.description,alternates:{canonical:`/projects/${p.slug}`}}:{}}
export default async function ProjectPage({params}:Props){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <><section className="relative min-h-[700px] bg-zinc-950"><Image src={p.image} alt={p.title} fill priority className="object-cover opacity-75"/><div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30"/><div className="shell relative flex min-h-[700px] items-end pb-16 text-white"><div><p className="eyebrow">{p.category} · Project example</p><h1 className="font-serif text-[clamp(3.4rem,7vw,7rem)] leading-none">{p.title}</h1></div></div></section><section className="py-24"><div className="shell grid gap-12 lg:grid-cols-[1.2fr_.8fr]"><div><p className="eyebrow">Illustrative case study</p><h2 className="font-serif text-5xl">Project overview</h2><p className="mt-6 text-lg leading-8 text-zinc-600">{p.description}</p></div><dl className="grid grid-cols-2 gap-px bg-zinc-200">{[["Service",p.category],["Showcase","Illustrative example"]].map(([k,v])=><div key={k} className="bg-[#f5f3ee] p-5"><dt className="text-xs uppercase tracking-[.14em] text-zinc-500">{k}</dt><dd className="mt-2 font-bold">{v}</dd></div>)}</dl></div></section><section className="py-20 text-center"><h2 className="font-serif text-4xl">Planning something similar?</h2><Link href="/contact" className="button button-primary mt-7">Start a conversation <ArrowRight size={17}/></Link></section></>}

