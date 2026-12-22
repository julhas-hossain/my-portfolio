import { MapPin, GraduationCap, Cpu, Radio, Compass } from 'lucide-react';
import { ABOUT, SITE } from '../data/portfolio';
import { Reveal } from './Reveal';

const SPEC_ICONS = [Radio, Cpu, Compass];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line-subtle bg-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs text-ink-muted">01 · About</p>
          <h2
            id="about-heading"
            className="mt-3 max-w-2xl text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
          >
            {ABOUT.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Location Column */}
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-line-subtle bg-surface p-3 shadow-card">
              <div className="overflow-hidden rounded-xl bg-subtle">
                <picture>
                  <source srcSet="/julhas.webp" type="image/webp" />
                  <img
                    src={SITE.portraitPath}
                    alt="Md. Julhas Hossain, IoT, embedded systems, and robotics engineer"
                    loading="lazy"
                    decoding="async"
                    width="638"
                    height="633"
                    className="aspect-square w-full object-cover object-top"
                  />
                </picture>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                  {SITE.location}
                </span>
                <span className="font-mono tabular-nums">33.87° S</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Bio & Specializations */}
          <div className="space-y-10 lg:col-span-8">
            <Reveal delay={60} className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </Reveal>

            {/* Core Areas of Specialization */}
            <Reveal delay={100}>
              <h3 className="text-sm font-medium text-ink-primary">Core areas of specialization</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {ABOUT.specializations.map((item, idx) => {
                  const Icon = SPEC_ICONS[idx % SPEC_ICONS.length];
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-line-subtle bg-surface p-5 shadow-card"
                    >
                      <Icon className="h-[18px] w-[18px] text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <h4 className="mt-3 text-sm font-medium text-ink-primary">{item.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Education */}
            <Reveal delay={140} className="border-t border-line-subtle pt-8">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-sm font-medium text-ink-primary">Education</h3>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {ABOUT.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-line-subtle bg-surface p-5 shadow-card"
                  >
                    <p className="font-mono text-xs tabular-nums text-ink-muted">{edu.period}</p>
                    <h4 className="mt-2 text-[15px] font-medium text-ink-primary">{edu.degree}</h4>
                    <p className="mt-1 text-sm text-ink-secondary">{edu.institution}</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {edu.shortDegree} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
