import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolio';
import { ProjectSchematic } from './ProjectSchematic';
import { Reveal } from './Reveal';

export function Projects({ onOpenProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-line-subtle bg-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs text-ink-muted">03 · Projects</p>
            <h2
              id="projects-heading"
              className="mt-3 max-w-xl text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
            >
              Selected engineering work
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Hardware-software systems built across industrial IoT, LoRaWAN field instrumentation, autonomous robotics, and embedded sensing. Select any project for full architecture notes.
            </p>
          </Reveal>

          {/* Category Filters */}
          <Reveal delay={60}>
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? 'border-ink-primary bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border-line-subtle bg-surface text-ink-secondary hover:border-line-strong hover:text-ink-primary'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'opacity-80' : 'text-ink-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filtered.map((project, index) => {
            const isAllView = selectedCategory === 'All';
            let colSpan = 'md:col-span-6 lg:col-span-4';
            let isLargePlate = false;

            if (isAllView) {
              if (index === 0) {
                colSpan = 'md:col-span-12 lg:col-span-7';
                isLargePlate = true;
              } else if (index === 1) {
                colSpan = 'md:col-span-6 lg:col-span-5';
                isLargePlate = true;
              } else if (index === 2) {
                colSpan = 'md:col-span-6 lg:col-span-6';
              } else if (index === 3) {
                colSpan = 'md:col-span-6 lg:col-span-6';
              }
            } else if (index === 0 && filtered.length >= 2) {
              colSpan = 'md:col-span-12 lg:col-span-7';
              isLargePlate = true;
            } else if (index === 1 && filtered.length >= 2) {
              colSpan = 'md:col-span-6 lg:col-span-5';
              isLargePlate = true;
            }

            return (
              <Reveal
                as="article"
                key={project.slug}
                delay={Math.min(index * 40, 200)}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-line-subtle bg-surface shadow-card transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-float ${colSpan}`}
              >
                <a
                  href={`/projects/${project.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProject(project.slug);
                  }}
                  className="block border-b border-line-subtle focus-visible:outline-offset-[-3px]"
                  aria-label={`View technical details for ${project.title}`}
                >
                  <ProjectSchematic
                    variant={project.schematic}
                    title={project.title}
                    large={isLargePlate}
                  />
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-ink-muted">
                      {project.code} · {project.category}
                    </span>
                    <span className="text-ink-muted">{project.context}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-medium tracking-[-0.015em] text-ink-primary sm:text-xl">
                    <a
                      href={`/projects/${project.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProject(project.slug);
                      }}
                      className="inline-flex items-start gap-1.5 transition-colors hover:text-accent"
                    >
                      <span>{project.title}</span>
                    </a>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {project.shortDescription}
                  </p>

                  {/* Tech Labels */}
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line-subtle bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex items-center justify-between border-t border-line-subtle pt-4 text-sm">
                    <a
                      href={`/projects/${project.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProject(project.slug);
                      }}
                      className="inline-flex items-center gap-1 font-medium text-ink-primary transition-colors hover:text-accent"
                    >
                      <span>Case overview</span>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                    </a>

                    {project.publicationUrl && (
                      <a
                        href={project.publicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        <span>IEEE Paper</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
