import Link from "next/link";
export default function NotFound(){return <section className="grid min-h-[80vh] place-items-center bg-zinc-950 px-4 pt-28 text-center text-white"><div><p className="font-serif text-8xl text-amber-400">404</p><h1 className="mt-4 font-serif text-4xl">This page isn’t on the plan.</h1><p className="mt-4 text-zinc-400">The link may have moved or the content is no longer available.</p><Link href="/" className="button button-primary mt-8">Return home</Link></div></section>}

