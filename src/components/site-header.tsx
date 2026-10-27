"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";

const links = [["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Insights", "/blog"], ["Contact", "/contact"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 32); onScroll(); addEventListener("scroll", onScroll); return () => removeEventListener("scroll", onScroll); }, []);
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-black/10 bg-white/95 py-3 shadow-sm backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent py-5"}`}>
    <div className="shell flex items-center justify-between">
      <Logo light={!scrolled}/>
      <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
        {links.map(([label, href]) => <Link key={href} href={href} className={`text-sm font-semibold transition hover:text-amber-500 ${scrolled ? "text-zinc-700" : "text-white"}`}>{label}</Link>)}
      </nav>
      <div className="hidden items-center gap-4 lg:flex">
        <a href="tel:+917940000000" className={`flex items-center gap-2 text-sm font-semibold ${scrolled ? "text-zinc-950" : "text-white"}`}><Phone size={16}/> +91 79 4000 0000</a>
        <Link href="/contact#quote" className="button button-primary">Get free quote</Link>
      </div>
      <button onClick={() => setOpen(!open)} className={`grid size-11 place-items-center lg:hidden ${scrolled ? "text-zinc-950" : "text-white"}`} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="mx-4 mt-3 border border-black/10 bg-white p-6 shadow-2xl lg:hidden">
      <nav className="grid gap-1">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-zinc-100 py-3 font-semibold text-zinc-900">{label}</Link>)}</nav>
      <Link href="/contact#quote" onClick={() => setOpen(false)} className="button button-primary mt-5 w-full">Get free quote</Link>
    </div>}
  </header>;
}

