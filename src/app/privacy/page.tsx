import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return <article className="prose-page shell max-w-3xl pb-24 pt-40">
    <h1 className="section-title">Privacy policy</h1>
    <p>This policy describes the information Rahul Construction receives through this website.</p>
    <h2>Information you provide</h2><p>Project enquiries collect your name, email address, mobile number, project location and the details you choose to share about the work. Newsletter signup requests collect your email address.</p>
    <h2>How we use it</h2><p>We use project enquiry information to respond to your request and discuss the project. Newsletter requests are sent to our team to process your signup. Formspree processes online project enquiries and sends them to our team. Enquiries may also be recorded in the project enquiry dashboard.</p>
    <h2>Contact</h2><p>For a question about your information or to request an update or removal, email <a className="underline" href="mailto:jayminchahun6667@gmail.com">jayminchahun6667@gmail.com</a>.</p>
  </article>;
}
