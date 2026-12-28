"use client";

import { useState } from "react";
import { ProjectCard } from "./editorial-cards";
import type { projects } from "@/lib/content";

export function ProjectGrid({ entries }: { entries: typeof projects }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(entries.map(entry => entry.category))];
  const visible = entries.filter(entry => filter === "All" || filter === entry.category);
  return <><div className="flex flex-wrap gap-2" aria-label="Filter projects">{filters.map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)} className={"button " + (filter === label ? "button-primary" : "button-secondary")}>{label}</button>)}</div>
    <div className="content-grid">{visible.map(project => <ProjectCard key={project.slug} project={project}/>)}</div></>;
}
