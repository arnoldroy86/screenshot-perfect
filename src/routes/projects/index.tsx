import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { SectionHeading } from "@/components/portfolio-layout";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects, type ProjectCategory } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects | Arnold Roy" },
      {
        name: "description",
        content:
          "Eight AI agent and automation demonstrations: WhatsApp support, CRM automation, voice receptionist, booking, email, reporting, e-commerce and website chat.",
      },
      { property: "og:title", content: "AI automation projects | Arnold Roy" },
      {
        property: "og:description",
        content: "Portfolio demonstrations of AI agents, automations and integrations.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category.includes(filter));

  return (
    <div className="page-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="AI automation projects"
          detail="Demonstrations of the systems I build. Each is labelled a portfolio demonstration until it is verified."
        />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-chip"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="text-muted-foreground">No projects in this category yet.</p>
        ) : null}
      </div>
    </div>
  );
}
