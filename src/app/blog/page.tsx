import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BlogCard } from "@/components/editorial-cards";
import { Reveal } from "@/components/reveal";
import { posts } from "@/lib/content";

export const metadata: Metadata = { title: "Construction Journal", description: "Guides to planning new houses, renovating homes and building small and large sheds.", alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return <><PageHero eyebrow="Construction journal" title="Practical thinking for better builds." copy="Planning guides for new houses, house renovations and small and large sheds."/>
    <section className="home-section"><div className="shell content-grid">{posts.map(post => <Reveal key={post.slug}><BlogCard post={post}/></Reveal>)}</div></section>
  </>;
}
