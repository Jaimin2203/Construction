import Link from "next/link";
import { company } from "@/lib/content";

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className="group flex items-center gap-3" aria-label={`${company.name} home`}>
    <span className="relative grid size-10 place-items-center overflow-hidden bg-amber-400 font-black text-zinc-950 before:absolute before:-right-3 before:h-14 before:w-4 before:rotate-[28deg] before:bg-zinc-950/15">AB</span>
    <span className={`text-[15px] font-bold uppercase leading-none tracking-[.16em] ${light ? "text-white" : "text-zinc-950"}`}>Aarambh<br/><span className="font-medium tracking-[.27em] text-amber-500">Buildworks</span></span>
  </Link>;
}

