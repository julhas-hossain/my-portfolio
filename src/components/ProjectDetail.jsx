import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, SITE } from '../data/portfolio';
import { ProjectSchematic } from './ProjectSchematic';

export function ProjectDetail({ project, onBackToProjects, onOpenProject }) {
  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <article className="bg-canvas py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onBackToProjects();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to all projects</span>
          </a>
        </nav>

        {/* Project Header */}
        <header>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
            <span>{project.code}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.context}</span>
          </div>

          <h1 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-ink-primary sm:text-5xl sm:leading-[1.08]">
            {project.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.publicationUrl && (
              <a
                href={project.publicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium"
              >
                <span>{project.publicationLabel || 'Read Publication'}</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium"
            >
              <Github className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </header>

        {/* Architectural Schematic Plate */}
        <figure className="mt-10 overflow-hidden rounded-2xl border border-line-subtle bg-surface shadow-card">
          <ProjectSchematic variant={project.schematic} title={project.title} detail />
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle px-5 py-3 font-mono text-xs text-ink-muted">
            <span>System architecture schematic · {project.title}</span>
            <span>{project.tech.join(' / ')}</span>
          </figcaption>
        </figure>

        {/* Structured Engineering Breakdown */}
        <div className="mt-12 grid gap-8 border-t border-line-subtle pt-10 sm:grid-cols-2">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="text-sm font-medium text-ink-primary">
              Project overview
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.overview}
            </p>
          </section>

          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="text-sm font-medium text-ink-primary">
              Problem statement
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="solution-heading">
            <h2 id="solution-heading" className="text-sm font-medium text-ink-primary">
              Engineering solution
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.solution}
            </p>
          </section>

          <section aria-labelledby="contribution-heading">
            <h2 id="contribution-heading" className="text-sm font-medium text-ink-primary">
              Role & contribution
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.contribution}
            </p>
          </section>
        </div>

        {/* Verified Stack */}
        <section aria-labelledby="stack-heading" className="mt-10 border-t border-line-subtle pt-8">
          <h2 id="stack-heading" className="text-sm font-medium text-ink-primary">
            Technologies used
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-line-subtle bg-surface px-3 py-1.5 font-mono text-xs text-ink-primary shadow-card"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Sequential Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-14 grid gap-4 border-t border-line-subtle pt-8 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <a
                href={`/projects/${prevProject.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(prevProject.slug);
                }}
                className="group flex flex-col rounded-xl border border-line-subtle bg-surface p-5 shadow-card transition-colors hover:border-line-strong"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Previous project
                </span>
                <span className="mt-2 text-sm font-medium text-ink-primary group-hover:text-accent">
                  {prevProject.title}
                </span>
              </a>
            )}
          </div>

          <div>
            {nextProject && (
              <a
                href={`/projects/${nextProject.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(nextProject.slug);
                }}
                className="group flex flex-col items-end rounded-xl border border-line-subtle bg-surface p-5 text-right shadow-card transition-colors hover:border-line-strong"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  Next project
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="mt-2 text-sm font-medium text-ink-primary group-hover:text-accent">
                  {nextProject.title}
                </span>
              </a>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
