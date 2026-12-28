import Link from "next/link";
export function Logo({ light = true, onClick }: { light?: boolean; onClick?: () => void }) {
  return <Link href="/" onClick={onClick} aria-label="Rahul Construction home" className="flex items-center gap-3"><svg className="brand-icon" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="5" fill="#ffb639"/><path d="m10 34 0-17 14-8 14 8v17l-14 8zM10 17l14 8 14-8M24 25v17m-8-21 14-8m-14 8v10" fill="none" stroke="#151515" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/></svg><span className={light ? "brand-word text-white" : "brand-word text-zinc-950"}>RAHUL<small>CONSTRUCTION</small></span></Link>;
}
