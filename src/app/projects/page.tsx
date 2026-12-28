import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects", description: "Explore examples of new houses, house renovations and small and large sheds.", alternates: { canonical: "/projects" } };
export default function ProjectsPage() {
  return <><PageHero eyebrow="Project portfolio" title="Ideas made tangible." copy="Explore illustrative examples of new houses, house renovations and small and large sheds."/><section className="home-section"><div className="shell"><ProjectGrid entries={projects}/></div></section></>;
}
