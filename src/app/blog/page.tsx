import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { posts } from "@/lib/content";
export const metadata:Metadata={title:"Construction Insights",description:"Practical construction planning, quality and budgeting guidance for property owners."};
export default function BlogPage(){return <><PageHero eyebrow="Field notes" title="Practical thinking for better builds." copy="Clear, useful guidance for owners planning construction, renovation or a turnkey project."/><section className="py-24"><div className="shell grid gap-10 md:grid-cols-2 lg:grid-cols-3">{posts.map(p=><article key={p.slug} className="border-t-2 border-zinc-950 pt-6"><p className="text-xs font-bold uppercase tracking-[.15em] text-amber-600">{p.category} · {p.date}</p><h2 className="mt-4 font-serif text-3xl leading-tight"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p className="mt-4 leading-7 text-zinc-600">{p.excerpt}</p><Link className="mt-6 inline-block font-bold" href={`/blog/${p.slug}`}>Read article →</Link></article>)}</div></section></>}

