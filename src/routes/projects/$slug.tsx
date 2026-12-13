import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    return {
      meta: [
        { title: `${project?.title ?? "Project"} | Arnold Roy` },
        {
          name: "description",
          content: project?.summary ?? "AI automation project by Arnold Roy.",
        },
        { property: "og:title", content: `${project?.title ?? "Project"} | Arnold Roy` },
        {
          property: "og:description",
          content: project?.summary ?? "AI automation project by Arnold Roy.",
        },
      ],
    };
  },
  component: ProjectDetail,
});

function List({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const isEnterprise = project.status !== "Portfolio demonstration";
  const isWebApp = project.status === "Web application";

  return (
    <article className="page-section">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link to="/projects" className="footer-link mb-6">
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>
        <div className="flex flex-wrap gap-2">
          {project.category.map((c) => (
            <span key={c} className="eyebrow-chip">
              {c}
            </span>
          ))}
          <span className="tech-chip">{project.status}</span>
        </div>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          {project.description}
        </p>
        <img
          className="mt-8 w-full rounded-2xl border border-border"
          src={project.cover}
          alt={project.coverAlt}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="surface-card">
            <h2 className="text-xl font-semibold">Business problem</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{project.problem}</p>
          </section>
          <section className="surface-card">
            <h2 className="text-xl font-semibold">Solution</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{project.solution}</p>
          </section>
        </div>

        <section className="mt-10" aria-labelledby="arch">
          <h2 id="arch" className="text-2xl font-semibold">
            Architecture
          </h2>
          <div className="flow mt-5">
            {project.architecture.map((node) => (
              <div key={node.label} className="flow-node">
                <strong>{node.label}</strong>
                <span className="text-sm text-muted-foreground">{node.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="surface-card">
            <h2 className="text-xl font-semibold">Workflow</h2>
            <ol className="mt-4 grid list-decimal gap-3 pl-5 leading-7 text-muted-foreground">
              {project.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section className="surface-card">
            <h2 className="text-xl font-semibold">Business benefits</h2>
            <div className="mt-4">
              <List items={project.benefits} />
            </div>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Technologies</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>
        </section>

        {!isEnterprise ? (
          <section className="surface-card mt-10">
            <h2 className="text-xl font-semibold">Screenshots</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              No screenshots yet. Add images to /public/images and list them in the project data
              when the demonstration is built.
            </p>
          </section>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-3">
          {project.demoUrl ? (
            <Button asChild>
              <a href={project.demoUrl}>
                {isWebApp ? "Visit live site" : "Live demo"} <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button disabled>Live demo coming soon</Button>
          )}
          {isEnterprise ? null : project.githubUrl ? (
            <Button asChild variant="outline">
              <a href={project.githubUrl}>
                GitHub repository <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button variant="outline" disabled>
              GitHub repository not added yet
            </Button>
          )}
          <Button asChild variant="ghost">
            <Link to="/contact">Discuss a similar project</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
