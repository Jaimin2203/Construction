import { Building2, Factory, Hammer, House, Paintbrush, Ruler, ShieldCheck, Sparkles } from "lucide-react";

export const company = {
  name: "Aarambh Buildworks",
  shortName: "AB",
  phone: "+91 79 4000 0000",
  whatsapp: "917940000000",
  email: "hello@example.com",
  address: "Ahmedabad, Gujarat, India",
};

export const services = [
  { slug: "house-construction", title: "House Construction", short: "End-to-end homes delivered with one accountable team.", icon: House, category: "Residential", image: "/images/hero-construction.png" },
  { slug: "turnkey-construction", title: "Turnkey Construction", short: "Design, approvals, procurement and execution—managed as one scope.", icon: Sparkles, category: "Complete Delivery", image: "/images/hero-construction.png" },
  { slug: "commercial-construction", title: "Commercial Construction", short: "Efficient workplaces and retail spaces built around business needs.", icon: Building2, category: "Commercial", image: "/images/hero-construction.png" },
  { slug: "villa-construction", title: "Villa & Bungalow", short: "Architect-led premium residences with refined detailing.", icon: Ruler, category: "Residential", image: "/images/hero-construction.png" },
  { slug: "renovation-remodeling", title: "Renovation & Remodeling", short: "Thoughtful upgrades that respect structure, budget and daily life.", icon: Paintbrush, category: "Renovation", image: "/images/hero-construction.png" },
  { slug: "industrial-construction", title: "Industrial Construction", short: "Robust civil works planned for safety, uptime and scale.", icon: Factory, category: "Industrial", image: "/images/hero-construction.png" },
  { slug: "waterproofing", title: "Waterproofing", short: "Diagnosis-led terrace, bathroom and basement protection systems.", icon: ShieldCheck, category: "Specialist", image: "/images/hero-construction.png" },
  { slug: "civil-construction", title: "Civil & Structural Works", short: "Foundations, RCC, masonry and finishing under rigorous supervision.", icon: Hammer, category: "Core Works", image: "/images/hero-construction.png" },
];

export const projects = [
  { slug: "courtyard-residence", title: "The Courtyard Residence", category: "Residential", location: "Thaltej, Ahmedabad", area: "6,800 sq ft", status: "Completed", image: "/images/hero-construction.png" },
  { slug: "orbit-workplace", title: "Orbit Workplace", category: "Commercial", location: "SG Highway, Ahmedabad", area: "18,500 sq ft", status: "Ongoing", image: "/images/hero-construction.png" },
  { slug: "serene-villa", title: "Serene Villa", category: "Villa", location: "Shilaj, Ahmedabad", area: "9,200 sq ft", status: "Completed", image: "/images/hero-construction.png" },
];

export const process = [
  ["01", "Discover", "We understand the site, aspiration, timeline and investment range."],
  ["02", "Design & estimate", "Drawings, specifications and a transparent phase-wise estimate are aligned."],
  ["03", "Build with control", "Dedicated supervision, quality checkpoints and documented progress keep work predictable."],
  ["04", "Handover & support", "Snag closure, documentation and post-handover support complete the journey."],
];

export const faqs = [
  ["What does turnkey construction include?", "A turnkey scope can include planning, design coordination, statutory support, procurement, civil work, MEP, finishes and final handover. The exact inclusions are documented before work begins."],
  ["How do you keep costs transparent?", "We use a detailed scope, material specifications, milestone billing and written change approvals. This keeps the budget visible throughout construction."],
  ["Can I use my own architect or designer?", "Yes. We can work as the execution partner with your consultants or provide a coordinated design-and-build team."],
  ["Which locations do you serve?", "The placeholder service area covers Ahmedabad, Gandhinagar, Sanand, Bopal and Shela. These can be changed from site settings before launch."],
];

export const posts = [
  { slug: "construction-budget-guide", title: "How to plan a realistic home construction budget", date: "October 18, 2026", category: "Planning", excerpt: "A practical framework for scope, specifications, contingencies and cash flow." },
  { slug: "rcc-quality-checklist", title: "The RCC quality checkpoints every owner should know", date: "October 8, 2026", category: "Quality", excerpt: "What good supervision looks like before, during and after a concrete pour." },
  { slug: "turnkey-vs-labour-contract", title: "Turnkey vs labour contract: choosing the right model", date: "September 26, 2026", category: "Guides", excerpt: "Compare responsibility, flexibility, risk and management effort before deciding." },
];

