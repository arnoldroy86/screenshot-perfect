import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EnterpriseProject } from "@/lib/portfolio-data";

export function EnterpriseCard({ project }: { project: EnterpriseProject }) {
  const image = (
    <img className="project-card-image" src={project.image} alt={project.imageAlt} loading="lazy" />
  );

  return (
    <article className="project-card project-card-horizontal enterprise-card group">
      {project.projectSlug ? (
        <Link
          to="/projects/$slug"
          params={{ slug: project.projectSlug }}
          className="project-card-image-link"
          aria-label={`Read the ${project.client} case`}
        >
          {image}
        </Link>
      ) : (
        <div className="project-card-image-link">{image}</div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-eyebrow">{project.client}</p>
            <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
          </div>
          <div
            className="enterprise-stat"
            aria-label={`${project.outcomeValue} ${project.outcomeLabel}`}
          >
            <span className="stat-value">{project.outcomeValue}</span>
            <span className="text-xs text-muted-foreground">{project.outcomeLabel}</span>
          </div>
        </div>
        <dl className="mt-5 grid gap-4">
          <div>
            <dt className="stack-group-title">Problem</dt>
            <dd className="text-sm leading-6 text-muted-foreground">{project.problem}</dd>
          </div>
          <div>
            <dt className="stack-group-title">Solution</dt>
            <dd className="text-sm leading-6 text-muted-foreground">{project.solution}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((t) => (
            <span key={t} className="tech-chip">
              {t}
            </span>
          ))}
        </div>
        {project.projectSlug ? (
          <Button asChild variant="outline" className="mt-5 w-fit gap-3">
            <Link to="/projects/$slug" params={{ slug: project.projectSlug }}>
              Read the full case <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        ) : null}
      </div>
    </article>
  );
}
