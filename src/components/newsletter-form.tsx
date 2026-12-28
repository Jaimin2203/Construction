"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: new FormData(form).get("email") }) });
      const data = await response.json();
      setMessage(data.message);
      if (response.ok) form.reset();
    } catch {
      setMessage("We could not send your request. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return <form onSubmit={subscribe} className="mt-3">
    <label htmlFor="newsletter-email" className="sr-only">Email for newsletter signup</label>
    <div className="flex">
      <input id="newsletter-email" name="email" required type="email" autoComplete="email" placeholder="Email address" className="min-w-0 flex-1 rounded-l border border-white/20 bg-zinc-900 px-3 text-sm text-white"/>
      <button type="submit" className="button button-primary min-h-10 rounded-l-none px-3" disabled={pending} aria-label="Request newsletter signup"><ArrowRight size={16}/></button>
    </div>
    {message && <p className="mt-2 text-xs text-zinc-300" role="status">{message}</p>}
  </form>;
}
