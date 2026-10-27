"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { inquirySchema, type InquiryInput } from "@/lib/validation";

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InquiryInput>({ resolver: zodResolver(inquirySchema), defaultValues: { consent: true, projectType: "Residential", website: "" } });
  async function submit(values: InquiryInput) {
    setMessage("");
    const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message ?? "Could not submit your inquiry.");
    setMessage("Thank you. Our project advisor will contact you shortly."); reset();
  }
  return <form onSubmit={handleSubmit(submit, e => setMessage(e.root?.message ?? "Please check the highlighted fields."))} className={`grid gap-4 ${compact ? "" : "md:grid-cols-2"}`}>
    <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off"/>
    <Field label="Full name" error={errors.fullName?.message}><input {...register("fullName")} placeholder="Your name"/></Field>
    <Field label="Mobile number" error={errors.mobile?.message}><input {...register("mobile")} placeholder="+91 98765 43210" inputMode="tel"/></Field>
    <Field label="Email (optional)" error={errors.email?.message}><input {...register("email")} placeholder="you@email.com" type="email"/></Field>
    <Field label="Project location" error={errors.location?.message}><input {...register("location")} placeholder="Area / city"/></Field>
    <Field label="Required service" error={errors.service?.message}><select {...register("service")} defaultValue=""><option value="" disabled>Select a service</option><option>House construction</option><option>Turnkey construction</option><option>Commercial construction</option><option>Renovation</option><option>Other</option></select></Field>
    <Field label="Project type" error={errors.projectType?.message}><select {...register("projectType")}><option>Residential</option><option>Commercial</option><option>Industrial</option></select></Field>
    {!compact && <><Field label="Approximate budget"><select {...register("budget")} defaultValue=""><option value="">Not decided</option><option>₹25–50 lakh</option><option>₹50 lakh–1 crore</option><option>₹1–3 crore</option><option>₹3 crore+</option></select></Field><Field label="Construction area"><input {...register("constructionArea")} placeholder="e.g. 3,500 sq ft"/></Field></>}
    <Field label="Tell us about your project" className={compact ? "" : "md:col-span-2"}><textarea {...register("message")} placeholder="Scope, preferences or timeline" rows={4}/></Field>
    <label className={`flex items-start gap-3 text-xs leading-5 text-zinc-500 ${compact ? "" : "md:col-span-2"}`}><input type="checkbox" {...register("consent")} className="mt-1 accent-amber-500"/>I agree to be contacted about this inquiry and accept the privacy policy.</label>
    <div className={compact ? "" : "md:col-span-2"}><button disabled={isSubmitting} className="button button-primary w-full sm:w-auto">{isSubmitting ? <LoaderCircle className="animate-spin" size={18}/> : <>Request consultation <ArrowRight size={18}/></>}</button></div>
    {message && <p role="status" className={`flex items-center gap-2 text-sm font-semibold text-emerald-700 ${compact ? "" : "md:col-span-2"}`}><CheckCircle2 size={18}/>{message}</p>}
  </form>;
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return <label className={`form-field ${className}`}><span>{label}</span>{children}{error && <small>{error}</small>}</label>;
}

