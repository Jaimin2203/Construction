import { MessageCircle, Phone } from "lucide-react";
export function FloatingActions() { return <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2"><a href="tel:+919825751758" aria-label="Call us" className="floating bg-zinc-950 text-white"><Phone size={20}/></a><a href="https://wa.me/919825751758" aria-label="WhatsApp us" className="floating bg-emerald-500 text-white"><MessageCircle size={21}/></a></div>; }

