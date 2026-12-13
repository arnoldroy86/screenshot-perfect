import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Check, Download } from "lucide-react";
import { useState } from "react";

import { ContactForm } from "@/components/contact-form";
import { EnterpriseCard } from "@/components/enterprise-card";
import { Portrait } from "@/components/portrait";
import { SectionHeading } from "@/components/portfolio-layout";
import { ToolChip } from "@/components/tool-chip";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  approachSteps,
  awards,
  certifications,
  education,
  enterpriseProjects,
  experience,
  heroBadges,
  projects,
  siteLinks,
  stats,
  technologyGroups,
  testimonials,
  transferableSkills,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arnold Roy | AI Automation & Full Stack Development" },
      {
        name: "description",
        content:
          "AI automation and full-stack web applications by Arnold Roy in Nairobi. Browse projects and get in touch.",
      },
      { property: "og:title", content: "Arnold Roy | AI Automation & Full Stack Development" },
      {
        property: "og:description",
        content: "AI automation, workflow automation and full-stack web applications.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay },
        };

  return (
    <>
      <section className="hero page-section" aria-labelledby="hero-title">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p {...fade(0)} className="section-eyebrow">
              Automate · Integrate · Accelerate
            </motion.p>
            <motion.h1 {...fade(0.08)} id="hero-title" className="hero-title mt-4">
              Arnold Roy
            </motion.h1>
            <motion.p {...fade(0.16)} className="hero-role">
              AI Automation · Full Stack Development
            </motion.p>
            <motion.p
              {...fade(0.24)}
              className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground"
            >
              I build AI-powered business systems, workflow automations and full-stack web
              applications that connect your tools, eliminate manual processes and help your
              business operate smarter.
            </motion.p>
            <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/projects">View projects</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Contact me</Link>
              </Button>
              {siteLinks.cv ? (
                <Button asChild size="lg" variant="ghost">
                  <a href={siteLinks.cv} download>
                    <Download aria-hidden="true" /> Download CV
                  </a>
                </Button>
              ) : (
                <Button size="lg" variant="ghost" disabled title="CV file not added yet">
                  <Download aria-hidden="true" /> CV coming soon
                </Button>
              )}
            </motion.div>
            <motion.div
              {...fade(0.48)}
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Core technologies"
            >
              {heroBadges.map((badge) => (
                <span key={badge} className="tech-chip">
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>
          <motion.div {...fade(0.2)}>
            <Portrait />
          </motion.div>
        </div>
      </section>

      <section id="about" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="About me"
              title="Building systems that eliminate repetitive work."
            />
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div className="grid max-w-2xl gap-5 leading-8 text-muted-foreground">
                <p>
                  Too many businesses lose hours every week to repetitive work: retyping orders,
                  answering the same questions and chasing follow-ups across tools that don’t talk
                  to each other. I help by building AI agents and automations that connect your
                  systems and handle that work for you, so your team can focus on customers and
                  growth.
                </p>
                <p>
                  My professional focus is combining artificial intelligence, automation platforms
                  and API integrations to build systems that solve real business problems.
                </p>
                <p>
                  I connect different business applications and automate processes across sales,
                  customer support, marketing, administration and operations, to help businesses
                  reduce operational costs, improve productivity and create better customer
                  experiences.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 self-start">
                {stats.map((stat) => (
                  <div key={stat.label} className="surface-card">
                    <div className="stat-value">{stat.value}</div>
                    <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="stack" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Technology stack"
              title="Tools I use to connect AI with business systems."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {technologyGroups.map((group) => (
                <div key={group.title} className="surface-card">
                  <h3 className="stack-group-title">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <ToolChip key={item} name={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Professional experience"
              title="AI & Automation Experience"
              detail="Building AI-powered backend systems, AI workflows, and end-to-end API automations for businesses."
            />
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div
                className="timeline timeline-scroll"
                tabIndex={0}
                role="region"
                aria-label="Professional experience, scrollable"
              >
                {experience.map((job) => (
                  <article
                    key={`${job.role}-${job.company}`}
                    className="timeline-item surface-card"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold">
                        {job.role} <span className="text-muted-foreground">|</span>{" "}
                        <span className="text-primary">{job.company}</span>
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{job.summary}</p>
                    <ul className="check-list mt-4 text-sm">
                      {job.highlights.map((item) => (
                        <li key={item}>
                          <Check aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {job.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
              <div className="self-start">
                <div className="surface-card">
                  <h3 className="stack-group-title">Transferable skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {transferableSkills.map((skill) => (
                      <span key={skill} className="eyebrow-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <PortfolioShowcase />
          </Reveal>
        </div>
      </section>

      <section id="web-apps" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Web application development"
              title="Web applications for growing businesses."
              detail="Platforms and product sites I have developed, each with its live site."
            />
            <div className="grid gap-6">
              {projects
                .filter((project) => project.status === "Web application")
                .map((project) => (
                  <ProjectCard key={project.slug} project={project} layout="horizontal" />
                ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="enterprise" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Enterprise portfolio"
              title="Automation for established businesses."
              detail="Real engagements with established businesses, shown as problem, solution and result."
            />
            <div className="grid gap-6">
              {enterpriseProjects.map((project) => (
                <EnterpriseCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="approach" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="My approach"
              title="From the business problem to a working system."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((step) => (
                <div key={step.number} className="surface-card">
                  <div className="step-number">{step.number}</div>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="references" className="page-section">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What people say."
              detail="These are sample entries to show the layout. Replace them with real endorsements."
            />
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      <section id="education" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Education and certifications"
              title="Where I studied and what I’m learning."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <div className="surface-card md:col-span-2 lg:col-span-4">
                <h3 className="text-xl font-semibold">{education.degree}</h3>
                <p className="mt-2 text-primary">{education.school}</p>
                <p className="mt-1 text-sm text-muted-foreground">{education.year}</p>
              </div>
              {certifications.map((cert) => (
                <div key={cert.title} className="surface-card">
                  <h3 className="font-semibold">{cert.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {cert.earned ? "Completed" : `${cert.area}. No credential listed yet.`}
                  </p>
                  {cert.earned && cert.url ? (
                    <a href={cert.url} className="footer-link mt-3">
                      View credential <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="awards" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Awards & recognition"
              title="Awards"
              detail="Recognition for applying enterprise sales automation to drive measurable B2B growth."
            />
            <div className="grid gap-6">
              {awards.map((award) => (
                <article
                  key={award.title}
                  className="surface-card grid items-center gap-8 lg:grid-cols-[0.9fr_1.3fr]"
                >
                  <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border bg-secondary lg:max-w-none">
                    <img
                      src={award.image}
                      alt={award.imageAlt}
                      className="h-auto w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="eyebrow-chip inline-flex items-center gap-1.5">
                        <Award className="size-3.5" aria-hidden="true" /> {award.issuer}
                      </span>
                      <a
                        href={award.issuerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link text-sm"
                      >
                        swvl.com <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold">{award.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{award.summary}</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/80 bg-background/40 p-4">
                        <h4 className="stack-group-title mb-2">About SWVL</h4>
                        <p className="text-sm leading-6 text-muted-foreground">
                          {award.companyOverview}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-background/40 p-4">
                        <h4 className="stack-group-title mb-2">B2B Sales Impact</h4>
                        <p className="text-sm leading-6 text-muted-foreground">{award.impact}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2" aria-label="Award focus areas">
                      {award.tags.map((tag) => (
                        <span key={tag} className="tech-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="page-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something smart together."
              detail="Tell me about the process you want to automate and I’ll reply by email."
            />
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  if (!item) return null;
  return (
    <div className="surface-card">
      <p className="text-xl leading-8">“{item.quote}”</p>
      <p className="mt-5 font-semibold">{item.name}</p>
      <p className="text-sm text-muted-foreground">{item.role}</p>
      <div className="mt-6 flex items-center gap-2" role="group" aria-label="Choose testimonial">
        {testimonials.map((entry, i) => (
          <button
            key={entry.name}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40"}`}
          />
        ))}
        <Check className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">Sample content</span>
      </div>
    </div>
  );
}

type Portfolio = "independent" | "enterprise" | "webapp";

function PortfolioShowcase() {
  const [portfolio, setPortfolio] = useState<Portfolio>("independent");
  const independent = projects.filter((project) => project.status === "Portfolio demonstration");
  const options: { id: Portfolio; label: string }[] = [
    { id: "independent", label: "Independent AI portfolio projects" },
    { id: "webapp", label: "Web application projects" },
    { id: "enterprise", label: "Enterprise portfolio projects" },
  ];
  const webApps = projects.filter((project) => project.status === "Web application");
  const copy = {
    independent: {
      eyebrow: "AI automation projects",
      title: "Portfolio demonstrations of what I can build.",
      detail: "Each project is a demonstration or work in progress until verified.",
    },
    enterprise: {
      eyebrow: "AI automation projects",
      title: "Automation for established businesses.",
      detail:
        "Real engagements with established businesses, shown as problem, solution and result.",
    },
    webapp: {
      eyebrow: "Web application development",
      title: "Web applications for growing businesses.",
      detail: "Platforms and product sites I have developed, each with its live site.",
    },
  }[portfolio];

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} detail={copy.detail} />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Choose a portfolio">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={portfolio === option.id}
            onClick={() => setPortfolio(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="grid gap-6">
        {portfolio === "independent"
          ? independent
              .slice(0, 4)
              .map((project) => (
                <ProjectCard key={project.slug} project={project} layout="horizontal" />
              ))
          : portfolio === "enterprise"
            ? enterpriseProjects.map((project) => (
                <EnterpriseCard key={project.slug} project={project} />
              ))
            : webApps.map((project) => (
                <ProjectCard key={project.slug} project={project} layout="horizontal" />
              ))}
      </div>
      <Button asChild size="lg" className="mt-8">
        <Link to="/projects">
          View all {projects.length} projects <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </>
  );
}
