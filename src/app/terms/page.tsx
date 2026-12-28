import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return <article className="prose-page shell max-w-3xl pb-24 pt-40">
    <h1 className="section-title">Terms &amp; conditions</h1>
    <h2>Website information</h2><p>Rahul Construction provides service information and illustrative project examples on this website. Construction journal articles offer general information for project planning.</p>
    <h2>Estimates and engagements</h2><p>Submitting a quote request starts a conversation. Final scope, cost, payment terms and schedule are agreed separately in writing after reviewing the site and project requirements.</p>
    <h2>Contact</h2><p>For questions about these terms, email <a className="underline" href="mailto:jayminchahun6667@gmail.com">jayminchahun6667@gmail.com</a>.</p>
  </article>;
}
