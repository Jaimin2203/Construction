import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { posts, projects, services } from "@/lib/content";

export function ServiceCard({ service }: { service: (typeof services)[number] }) {
  return <Link href={`/services/${service.slug}`} className="editorial-card service-card">
    <div className="card-image"><Image src={service.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw"/></div>
    <div className="card-body"><service.icon size={23} className="card-accent"/><h3>{service.title}</h3><p>{service.short}</p><ArrowUpRight className="card-arrow" size={19}/></div>
  </Link>;
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return <Link href={`/projects/${project.slug}`} className="editorial-card project-card">
    <div className="card-image"><Image src={project.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"/><span className="project-status">Project example</span></div>
    <div className="card-body"><p className="card-meta">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><ArrowUpRight className="card-arrow" size={19}/></div>
  </Link>;
}

export function BlogCard({ post }: { post: (typeof posts)[number] }) {
  return <article className="editorial-card blog-card"><Link href={`/blog/${post.slug}`}>
    <div className="card-image"><Image src={post.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"/></div>
    <div className="card-body"><p className="card-meta">{post.category} · <time>{post.date}</time></p><h3>{post.title}</h3><p>{post.excerpt}</p><span className="text-action mt-4">Read more <ArrowUpRight size={16}/></span></div>
  </Link></article>;
}
