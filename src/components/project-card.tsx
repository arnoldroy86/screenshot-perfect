import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="project-card group">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="project-card-image-link"
        aria-label={`View ${project.title}`}
      >
        <img
          className="project-card-image"
          src={project.cover}
          alt={project.coverAlt}
          loading="lazy"
        />
        <span className="project-card-status">{project.status}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.category.slice(0, 2).map((category) => (
            <span className="eyebrow-chip" key={category}>
              {category}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <span className="tech-chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-6 w-full justify-between">
          <Link to="/projects/$slug" params={{ slug: project.slug }}>
            View project details <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
