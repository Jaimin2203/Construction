import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { services } from "@/lib/content";

export function SiteFooter() {
  return <footer className="bg-zinc-950 text-zinc-300">
    <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
      <div><Logo light/><p className="mt-6 max-w-sm text-sm leading-7 text-zinc-400">A design-conscious construction partner for homes, workplaces and thoughtful renovations across Ahmedabad.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 font-semibold text-amber-400">Start a conversation <ArrowUpRight size={17}/></Link></div>
      <div><h3 className="footer-title">Company</h3><div className="footer-links"><Link href="/about">About us</Link><Link href="/projects">Projects</Link><Link href="/blog">Insights</Link><Link href="/contact">Contact</Link><Link href="/admin">Admin</Link></div></div>
      <div><h3 className="footer-title">Services</h3><div className="footer-links">{services.slice(0, 5).map(s => <Link href={`/services/${s.slug}`} key={s.slug}>{s.title}</Link>)}</div></div>
      <div><h3 className="footer-title">Get in touch</h3><div className="space-y-4 text-sm"><p className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-amber-400" size={18}/>Ahmedabad, Gujarat, India</p><a className="flex gap-3" href="tel:+917940000000"><Phone className="text-amber-400" size={18}/>+91 79 4000 0000</a><a className="flex gap-3" href="mailto:hello@example.com"><Mail className="text-amber-400" size={18}/>hello@example.com</a><p className="flex gap-3"><Clock3 className="text-amber-400" size={18}/>Mon–Sat · 9:00–19:00</p></div></div>
    </div>
    <div className="border-t border-white/10"><div className="shell flex flex-col justify-between gap-3 py-6 text-xs text-zinc-500 md:flex-row"><p>© 2026 Aarambh Buildworks. Placeholder brand for setup.</p><div className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div></div>
  </footer>;
}

