"use client";

import { useState } from "react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

const figures = [[3, "Core services"], [2, "House styles"], [2, "Shed sizes"], [7, "Work stages"]] as const;
const reviews = [
  ["Ananya Patel", "House construction", "The team explained the choices at each stage and kept us informed while the work was underway."],
  ["Rohan Shah", "Shed construction", "We discussed access and measurements early, which helped us choose the right shed size."],
  ["Meera Desai", "House renovation", "The estimate helped us prioritize the work. We appreciated having one contact for updates and questions."],
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!visible || reduced) return;
    const controls = animate(0, 1, { duration: 1.3, ease: "easeOut", onUpdate: setProgress });
    return () => controls.stop();
  }, [visible, reduced]);
  return <div ref={ref} className="stats-strip"><div className="shell">
    <dl>{figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{Math.round(value * (reduced ? 1 : progress))}</dd></div>)}</dl>
  </div></div>;
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const [name, scope, quote] = reviews[index];
  return <div className="testimonial">
    <p className="sample-note">Illustrative testimonials</p>
    <AnimatePresence mode="wait" initial={false}><motion.div key={name} initial={{ opacity: 0, x: reduced ? 0 : 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduced ? 0 : -10 }} transition={{ duration: reduced ? 0 : .2 }} aria-live="polite">
      <div className="rating" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} fill="currentColor" size={15}/>)}</div>
      <blockquote>“{quote}”</blockquote>
      <div className="review-person"><Image src={"/images/review-" + (index + 1) + ".webp"} alt="" width={42} height={42} className="rounded-full"/><div><strong>{name}</strong><p>{scope}</p></div></div>
    </motion.div></AnimatePresence>
    <div className="testimonial-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}><ArrowLeft size={18}/></button><button type="button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % reviews.length)}><ArrowRight size={18}/></button></div>
  </div>;
}
