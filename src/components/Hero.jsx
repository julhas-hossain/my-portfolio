import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, BookOpen, Mail, Eye } from 'lucide-react';
import { HERO, SITE } from '../data/portfolio';

export function Hero({ onExploreProjects, onOpenResume }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden bg-canvas">
      <div className="mx-auto max-w-editorial px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="hero-enter inline-flex items-center gap-2 rounded-md border border-line-subtle bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary shadow-card">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {HERO.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="hero-enter hero-enter-delay-1 mt-6 text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink-primary sm:text-5xl lg:text-[56px]"
            >
              {HERO.headline}
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg sm:leading-[1.65]">
              {HERO.subhead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProjects();
                }}
                className="btn-primary inline-flex h-12 items-center gap-2 rounded-[10px] px-5 text-sm font-medium"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={SITE.resumePath}
                download={SITE.resumeDownloadName}
                className="btn-secondary inline-flex h-12 items-center gap-2 rounded-[10px] px-5 text-sm font-medium"
              >
                <Download className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-12 items-center gap-1.5 rounded-[10px] px-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-raised hover:text-ink-primary"
              >
                <Eye className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>

            {/* Verified Social Links */}
            <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-subtle pt-6 text-sm text-ink-secondary">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink-primary"
              >
                <Github className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink-primary"
              >
                <Linkedin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE.socials.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink-primary"
              >
                <BookOpen className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>Google Scholar</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink-primary"
              >
                <Mail className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Studio Hardware Plate */}
          <div className="hero-enter hero-enter-delay-2 lg:col-span-6">
            <figure className="overflow-hidden rounded-[20px] border border-line-subtle bg-surface p-2.5 shadow-card">
              <div className="relative overflow-hidden rounded-[12px] bg-[#f4f4f6]">
                {!imageError ? (
                  <picture>
                    <source srcSet="/images/hero-hardware.webp" type="image/webp" />
                    <img
                      src={SITE.heroImagePath}
                      alt="Minimalist anodized aluminum and matte charcoal embedded microcontroller module with copper PCB traces and RF antenna connector"
                      width="1152"
                      height="864"
                      fetchPriority="high"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="schematic-grid flex aspect-[4/3] w-full items-center justify-center p-8">
                    <svg
                      viewBox="0 0 400 300"
                      className="h-full w-full max-w-md text-ink-primary"
                      role="img"
                      aria-label="Embedded microcontroller architecture schematic"
                    >
                      <rect
                        x="95"
                        y="60"
                        width="210"
                        height="180"
                        rx="12"
                        fill="var(--bg-surface)"
                        stroke="currentColor"
                        strokeOpacity="0.25"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="155"
                        y="105"
                        width="90"
                        height="90"
                        rx="6"
                        fill="var(--bg-raised)"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                      <line x1="50" y1="120" x2="155" y2="120" stroke="var(--copper)" strokeWidth="1.5" />
                      <line x1="50" y1="150" x2="155" y2="150" stroke="var(--accent)" strokeWidth="1.5" />
                      <line x1="50" y1="180" x2="155" y2="180" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
                      <line x1="245" y1="135" x2="350" y2="135" stroke="var(--accent)" strokeWidth="1.5" />
                      <line x1="245" y1="165" x2="350" y2="165" stroke="var(--copper)" strokeWidth="1.5" />
                      <circle cx="50" cy="120" r="3.5" fill="var(--copper)" />
                      <circle cx="50" cy="150" r="3.5" fill="var(--accent)" />
                      <circle cx="350" cy="135" r="3.5" fill="var(--accent)" />
                      <circle cx="350" cy="165" r="3.5" fill="var(--copper)" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Precision Hardware Specification Strip */}
              <figcaption className="mt-2.5 grid grid-cols-1 gap-2 rounded-[10px] bg-subtle px-4 py-3 sm:grid-cols-3 sm:divide-x sm:divide-line-subtle sm:gap-0">
                {HERO.specHighlights.map((spec, idx) => (
                  <div key={spec.label} className={idx > 0 ? 'sm:pl-4' : ''}>
                    <p className="font-mono text-[11px] text-ink-muted">{spec.label}</p>
                    <p className="mt-0.5 text-xs font-medium text-ink-primary">{spec.value}</p>
                  </div>
                ))}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
