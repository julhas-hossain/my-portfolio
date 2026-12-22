import { ExternalLink, BookOpen, Trophy, GraduationCap } from 'lucide-react';
import { PUBLICATIONS, AWARDS, TEACHING } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ResearchAndImpact() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-line-subtle bg-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs text-ink-muted">05 · Research & Recognition</p>
          <h2
            id="research-heading"
            className="mt-3 max-w-2xl text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
          >
            Publications, robotics awards, and mentorship
          </h2>
        </Reveal>

        {/* Peer-Reviewed Publications */}
        <Reveal delay={60} className="mt-12">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="text-sm font-medium text-ink-primary">Peer-reviewed publications</h3>
          </div>

          <div className="mt-4 divide-y divide-line-subtle overflow-hidden rounded-2xl border border-line-subtle bg-surface shadow-card">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.url}
                className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-subtle/60 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                    <span className="tabular-nums">{pub.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.venue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.type}</span>
                  </div>
                  <h4 className="mt-1.5 text-[15px] font-medium text-ink-primary sm:text-base">
                    {pub.title}
                  </h4>
                  <p className="mt-1 text-xs text-ink-secondary sm:text-sm">{pub.authors}</p>
                </div>

                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg px-3.5 text-xs font-medium sm:self-center"
                >
                  <span>Read paper</span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Awards & Teaching Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Awards */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-ink-primary">Robotics awards & development grants</h3>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-line-subtle bg-surface shadow-card">
              <ul className="divide-y divide-line-subtle">
                {AWARDS.map((award) => (
                  <li
                    key={`${award.title}-${award.year}`}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink-primary">{award.title}</p>
                      <p className="mt-0.5 text-xs text-ink-secondary">{award.detail}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-ink-muted">
                      {award.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Teaching & Leadership */}
          <Reveal delay={140} className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-sm font-medium text-ink-primary">Teaching & curriculum leadership</h3>
            </div>

            <div className="mt-4 flex h-[calc(100%-2rem)] flex-col justify-between rounded-2xl border border-line-subtle bg-surface p-6 shadow-card">
              <div>
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {TEACHING.summary}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line-subtle py-5">
                  {TEACHING.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-xs leading-snug text-ink-muted">{stat.label}</dt>
                      <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-ink-primary">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className="mt-6 space-y-2.5">
                {TEACHING.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
