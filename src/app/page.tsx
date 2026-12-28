import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BadgeCheck, CalendarCheck, Cpu, HardHat, HeartHandshake, Mail, Phone, Plus, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { InquiryForm } from "@/components/inquiry-form";
import { SiteViewer } from "@/components/site-viewer";
import { ProjectCard, ServiceCard, BlogCard } from "@/components/editorial-cards";
import { Stats, Testimonials } from "@/components/home-interactions";
import { company, faqs, posts, process, projects, services } from "@/lib/content";

const reasons = [
  [HardHat, "Experienced professionals", "Work planned around the needs of a new house, existing home or shed."],
  [ShieldCheck, "Quality construction", "Attention to foundations, repairs, framing and finishes."],
  [CalendarCheck, "Clear work schedules", "A work sequence agreed around site access and material availability."],
  [Cpu, "Sheds sized to fit", "Small and large sheds sized for your site and intended use."],
  [BadgeCheck, "Transparent pricing", "Detailed estimates and written approval for changes."],
  [HeartHandshake, "Clear handover", "A final walkthrough to review the work and any finishing items."],
] as const;

export default function Home() {
  return <div className="home">
    <section className="construction-hero relative" aria-labelledby="home-title">
      <Image src="/images/house-site.webp" alt="Aerial view of a two-story house under construction at dusk" fill preload sizes="100vw" className="hero-aerial"/>
      <div className="hero-shade"/>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span/> HOMES & SHEDS</p>
          <h1 id="home-title">BUILDING THE<br className="hidden sm:block"/> FUTURE, <em>ONE<br className="hidden sm:block"/> FOUNDATION<br className="hidden sm:block"/> AT A TIME.</em></h1>
          <p className="hero-description">Rahul Construction builds new houses, renovates existing homes and constructs small and large sheds to fit your space.</p>
          <div className="hero-actions"><Link href="/projects" className="button button-primary">Explore our projects <ArrowUpRight size={18}/></Link><Link href="/contact#quote" className="button button-secondary">Get a free quote</Link></div>
        </div>
        <SiteViewer/>
        <a className="hero-scroll" href="#about"><ArrowDown size={16}/> Scroll to explore</a>
      </div>
    </section>
    <Stats/>
    <section id="about" className="home-section"><div className="shell home-split">
      <Reveal className="portrait-image"><Image src="/images/house-renovation.webp" alt="Interior staircase and walls during a house renovation" fill sizes="(max-width: 800px) 100vw, 50vw" className="object-cover"/></Reveal>
      <Reveal><p className="eyebrow">About Rahul Construction</p><h2 className="section-title">Built with purpose.</h2><p className="section-copy">Rahul Construction builds modern and traditional houses, improves existing homes and constructs custom-sized sheds.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2"><div><h3 className="font-bold text-amber-400">Our mission</h3><p className="mt-2 text-sm leading-6 text-zinc-400">Agree on the work and materials before building, renovating or repairing.</p></div><div><h3 className="font-bold text-amber-400">Our vision</h3><p className="mt-2 text-sm leading-6 text-zinc-400">Build durable homes and sheds around how you use them.</p></div></div>
      <Link href="/about" className="text-action mt-8">About our company <ArrowUpRight size={17}/></Link></Reveal>
    </div></section>
    <section className="home-section section-muted"><div className="shell">
      <SectionIntro label="Our services" title="House and shed construction." href="/services" action="All services"/>
      <div className="content-grid services-grid">{services.map((service, index) => <Reveal key={service.slug} delay={(index % 4) * .055}><ServiceCard service={service}/></Reveal>)}</div>
    </div></section>
    <section className="home-section"><div className="shell">
      <SectionIntro label="Featured projects" title="Houses, renovations and sheds." href="/projects" action="View all projects"/>
      <p className="sample-note">Illustrative portfolio</p>
      <div className="content-grid">{projects.filter(project => project.slug !== "small-storage-shed").map((project, index) => <Reveal key={project.slug} delay={index * .07}><ProjectCard project={project}/></Reveal>)}</div>
    </div></section>
    <section className="home-section section-muted"><div className="shell">
      <SectionIntro label="Why Rahul Construction" title="What you can expect."/>
      <div className="content-grid">{reasons.map(([Icon, title, copy], index) => <Reveal key={title} delay={(index % 3) * .07} className="reason-card"><Icon size={25}/><h3>{title}</h3><p>{copy}</p></Reveal>)}</div>
    </div></section>
    <section className="home-section"><div className="shell home-split process-layout">
      <div><SectionIntro label="Our work process" title="Seven steps from brief to build."/><p className="section-copy">Each stage gives you a decision, a milestone or a documented check before work moves forward.</p></div>
      <ol className="process-list">{process.map(([number, title, copy]) => <li key={number}><Reveal><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></Reveal></li>)}</ol>
    </div></section>
    <section className="home-section section-muted"><div className="shell home-split"><SectionIntro label="Testimonials" title="The client perspective."/><Testimonials/></div></section>
    <section className="home-section"><div className="shell">
      <SectionIntro label="Construction journal" title="Better-informed builds." href="/blog" action="All articles"/>
      <div className="content-grid">{posts.slice(0, 6).map((post, index) => <Reveal key={post.slug} delay={(index % 3) * .07}><BlogCard post={post}/></Reveal>)}</div>
    </div></section>
    <section className="home-section section-muted"><div className="shell home-split">
      <SectionIntro label="FAQs" title="Before you build."/>
      <div className="faq-list">{faqs.map(([question, answer]) => <details name="home-faq" key={question}><summary>{question}<Plus size={18}/></summary><div className="faq-answer"><p>{answer}</p></div></details>)}</div>
    </div></section>
    <section id="quote" className="home-section"><div className="shell home-split">
      <div><SectionIntro label="Contact Rahul Construction" title="Let’s talk about your project."/><p className="section-copy">Tell us whether you’re building or renovating a house, or need a small or large shed.</p>
      <div className="mt-8 grid gap-4"><a className="text-action" href={`tel:+${company.whatsapp}`}><Phone size={17}/>{company.phone}</a><a className="text-action" href={`mailto:${company.email}`}><Mail size={17}/>{company.email}</a></div></div>
      <div className="enquiry-panel"><InquiryForm/></div>
    </div></section>
  </div>;
}

function SectionIntro({ label, title, href, action }: { label: string; title: string; href?: string; action?: string }) {
  return <Reveal className="section-intro"><div><p className="eyebrow">{label}</p><h2 className="section-title">{title}</h2></div>{href && <Link href={href} className="text-action">{action}<ArrowUpRight size={17}/></Link>}</Reveal>;
}
