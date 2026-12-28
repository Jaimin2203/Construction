import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/editorial-cards";
import { posts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return posts.map(post => ({ slug: post.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(entry => entry.slug === slug);
  return post ? { title: post.title, description: post.excerpt, alternates: { canonical: "/blog/" + slug } } : {};
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts.find(entry => entry.slug === slug);
  if (!post) notFound();
  const related = posts.filter(entry => entry.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);

  return <article className="pb-24 pt-36">
    <header className="shell max-w-4xl"><p className="eyebrow">{post.category} · <time>{post.date}</time></p><h1 className="section-title">{post.title}</h1><p className="section-copy">{post.excerpt}</p><div className="relative mt-9 aspect-[2/1] overflow-hidden rounded-md"><Image src={post.image} alt="" fill preload sizes="(max-width: 900px) 100vw, 900px" className="object-cover"/></div></header>
    <div className="prose-page shell mt-10 max-w-3xl">{post.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
    <section className="shell mt-20"><h2 className="section-title">Related articles</h2><div className="content-grid">{related.map(entry => <BlogCard key={entry.slug} post={entry}/>)}</div></section>
  </article>;
}
