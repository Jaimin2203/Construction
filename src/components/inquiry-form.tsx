"use client";
import { useState } from "react";
import { company } from "@/lib/content";
import { enquirySubject, formatEnquiry } from "@/lib/enquiry-message";
import { projectTypes, type ProjectType } from "@/lib/project-types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { inquirySchema, type InquiryInput } from "@/lib/validation";

export function InquiryForm({ compact = false, options = projectTypes }: { compact?: boolean; options?: readonly ProjectType[] }) {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [emailDraft, setEmailDraft] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InquiryInput>({ resolver: zodResolver(inquirySchema), defaultValues: { projectType: options.length === 1 ? options[0] : undefined, website: "" } });
  async function submit(values: InquiryInput) {
    setMessage("");
    setSuccess(false);
    setEmailDraft("");
    const draft = "mailto:" + company.email + "?subject=" + encodeURIComponent(enquirySubject) + "&body=" + encodeURIComponent(formatEnquiry(values));
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || "Could not submit your enquiry.");
        if (data.emailFallback || response.status >= 500) setEmailDraft(draft);
        return;
      }
      setSuccess(true);
      setMessage("Thank you. Your enquiry was received.");
      reset();
    } catch {
      setMessage("We couldn’t confirm your online enquiry. You can open a prefilled email and send it from your email app.");
      setEmailDraft(draft);
    }
  }
  return <form noValidate onSubmit={handleSubmit(submit, () => { setSuccess(false); setEmailDraft(""); setMessage("Please check the highlighted fields."); })} className={`grid gap-4 ${compact ? "" : "md:grid-cols-2"}`}>
    <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off"/>
    <Field label="Full name" error={errors.fullName?.message}><input {...register("fullName")} placeholder="Your name" autoComplete="name"/></Field>
    <Field label="Phone number" error={errors.mobile?.message}><input {...register("mobile")} placeholder="+91 98765 43210" type="tel" autoComplete="tel"/></Field>
    <Field label="Email address" error={errors.email?.message}><input {...register("email")} placeholder="you@email.com" autoComplete="email" type="email"/></Field>
    <Field label="Project location" error={errors.location?.message}><input {...register("location")} placeholder="Area / city"/></Field>
    <Field label="Project type" error={errors.projectType?.message}><select {...register("projectType")}><option value="">Select a project type</option>{options.map(option => <option key={option}>{option}</option>)}</select></Field>
    {!compact && <><Field label="Estimated budget"><select {...register("budget")} defaultValue=""><option value="">Not decided</option><option>₹25–50 lakh</option><option>₹50 lakh–1 crore</option><option>₹1–3 crore</option><option>₹3 crore+</option></select></Field><Field label="Construction area"><input {...register("constructionArea")} placeholder="e.g. 3,500 sq ft"/></Field></>}
    <Field label="Message" error={errors.message?.message} className={compact ? "" : "md:col-span-2"}><textarea {...register("message")} placeholder="Scope, preferences or timeline" rows={4}/></Field>
    <label className={`flex items-start gap-3 text-xs leading-5 text-zinc-500 ${compact ? "" : "md:col-span-2"}`}><input type="checkbox" {...register("consent")} className="mt-1 accent-amber-500"/>I agree to be contacted about this inquiry and accept the <a className="underline" href="/privacy">privacy policy</a>.</label>
    {errors.consent && <p className="text-sm text-red-400 md:col-span-2">{errors.consent.message}</p>}
    <div className={compact ? "" : "md:col-span-2"}><button disabled={isSubmitting} className="button button-primary w-full sm:w-auto">{isSubmitting ? <LoaderCircle className="animate-spin" size={18}/> : <>Request consultation <ArrowRight size={18}/></>}</button></div>
    {message && <p role={success ? "status" : "alert"} className={`flex items-center gap-2 text-sm font-semibold ${success ? "text-emerald-400" : "text-red-400"} ${compact ? "" : "md:col-span-2"}`}>{success && <CheckCircle2 size={18}/>} {message}</p>}
    {emailDraft && <div className={compact ? "" : "md:col-span-2"}><a href={emailDraft} className="text-action">Open prefilled email <ArrowRight size={16}/></a></div>}
  </form>;
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return <label className={`form-field ${className}`}><span>{label}</span>{children}{error && <small>{error}</small>}</label>;
}

