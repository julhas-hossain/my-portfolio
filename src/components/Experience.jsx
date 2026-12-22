import { EXPERIENCE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-line-subtle bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs text-ink-muted">02 · Experience</p>
            <h2
              id="experience-heading"
              className="mt-3 text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
            >
              Professional timeline
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Career progression spanning wildfire-sensing IoT research, industrial telemetry at scale, embedded hardware development, and technical operations.
            </p>
          </Reveal>

          {/* Right Editorial Timeline */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-line-subtle">
              {EXPERIENCE.map((item, idx) => (
                <Reveal as="li" key={item.id} delay={idx * 50} className="relative pl-10">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1.5 top-7 h-3 w-3 rounded-full border-2 ${
                      item.current
                        ? 'border-accent bg-accent'
                        : 'border-line-strong bg-canvas'
                    }`}
                  />

                  <article className="rounded-2xl border border-line-subtle bg-surface p-6 shadow-card transition-colors hover:border-line-strong sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-medium tracking-[-0.015em] text-ink-primary">
                            {item.role}
                          </h3>
                          {item.current && (
                            <span className="inline-flex items-center rounded-md bg-accent-tint px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[15px] font-medium text-ink-secondary">
                          {item.company}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="font-mono text-xs tabular-nums text-ink-muted">
                          {item.period}
                        </p>
                        {item.location && (
                          <p className="mt-1 text-xs text-ink-muted">{item.location}</p>
                        )}
                      </div>
                    </div>

                    {item.summary && (
                      <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                        {item.summary}
                      </p>
                    )}

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-line-subtle pt-4">
                        {item.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/60"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
