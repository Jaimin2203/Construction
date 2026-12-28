import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { company, services } from "@/lib/content";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return <footer className="border-t border-white/10 bg-[#101113] text-zinc-300">
    <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr_1.25fr]">
      <div><Logo/><p className="mt-5 max-w-xs text-sm leading-7 text-zinc-400">New house construction, house renovation, and small and large shed construction.</p><Link href="/contact#quote" className="text-action mt-5">Start a conversation <ArrowUpRight size={16}/></Link></div>
      <div><h2 className="footer-title">Company</h2><nav className="footer-links" aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/about">About us</Link><Link href="/projects">Projects</Link><Link href="/blog">Blogs</Link><Link href="/contact">Contact us</Link></nav></div>
      <div><h2 className="footer-title">Our services</h2><div className="footer-links">{services.map(service => <Link href={"/services/" + service.slug} key={service.slug}>{service.title}</Link>)}<Link href="/services">All services</Link></div></div>
      <div><h2 className="footer-title">Contact</h2><div className="space-y-3 text-sm">
        <a className="flex gap-2" href={"tel:+" + company.whatsapp}><Phone size={17} className="shrink-0 text-amber-400"/>{company.phone}</a>
        <a className="flex gap-2 break-all" href={"mailto:" + company.email}><Mail size={17} className="shrink-0 text-amber-400"/>{company.email}</a>
        <a className="flex gap-2" href={"https://wa.me/" + company.whatsapp}><MessageCircle size={17} className="shrink-0 text-amber-400"/>WhatsApp</a>
      </div><h2 className="mt-6 text-sm font-bold text-white">Newsletter</h2><NewsletterForm/></div>
    </div>
    <div className="border-t border-white/10"><div className="shell flex flex-wrap justify-between gap-4 py-6 text-xs text-zinc-400"><p>© 2026 Rahul Construction</p><div className="flex flex-wrap gap-5"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms &amp; conditions</Link></div></div></div>
  </footer>;
}
