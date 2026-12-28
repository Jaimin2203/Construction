"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";

const links = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Blogs", "/blog"], ["Contact Us", "/contact"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  function navLinks() {
    return links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}
      aria-current={pathname === href || (href !== "/" && pathname.startsWith(href + "/")) ? "page" : undefined}
      className="py-2 text-sm font-semibold text-zinc-200 transition hover:text-amber-400">{label}</Link>);
  }
  return <header className="site-header" onKeyDown={event => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>(".header-menu-toggle")?.focus();
    }
  }}>
    <div className="shell header-row">
      <Logo onClick={() => setOpen(false)}/>
      <nav className="header-desktop-nav" aria-label="Primary navigation">{navLinks()}</nav>
      <div className="header-actions">
        <Link href="/contact#quote" className="button button-primary header-quote" onClick={() => setOpen(false)}>Get a quote <ArrowUpRight size={16}/></Link>
        <button type="button" onClick={() => setOpen(!open)} className="header-menu-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
    <div id="mobile-nav" className="shell header-mobile-panel" hidden={!open}><nav aria-label="Mobile navigation">{navLinks()}</nav></div>
  </header>;
}
