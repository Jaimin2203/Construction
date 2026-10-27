export function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return <div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h2 className={`section-title ${light ? "text-white" : "text-zinc-950"}`}>{title}</h2>{copy && <p className={`mt-5 max-w-2xl text-base leading-7 md:text-lg ${light ? "text-zinc-300" : "text-zinc-600"}`}>{copy}</p>}</div>;
}

