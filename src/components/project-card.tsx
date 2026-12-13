import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { PortfolioProject } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  layout = "vertical",
}: {
  project: PortfolioProject;
  layout?: "vertical" | "horizontal";
}) {
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={cn(
        "project-card group",
        isHorizontal && "project-card-horizontal",
        project.status === "Web application" && "web-app-card",
      )}
    >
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
        <Button
          asChild
          variant="outline"
          className={cn("mt-6 w-full justify-between", isHorizontal && "md:w-fit md:gap-3")}
        >
          <Link to="/projects/$slug" params={{ slug: project.slug }}>
            View project details <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
