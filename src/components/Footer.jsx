import { NAV_ITEMS, SITE } from '../data/portfolio';

export function Footer({ onNavigateSection }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-subtle bg-subtle py-12">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-ink-primary">{SITE.name}</p>
            <p className="mt-1 text-xs text-ink-muted">
              {SITE.tagline} · {SITE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-secondary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="transition-colors hover:text-ink-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE.resumePath}
              download={SITE.resumeDownloadName}
              className="transition-colors hover:text-ink-primary"
            >
              Resume
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-primary"
            >
              GitHub
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-primary"
            >
              LinkedIn
            </a>
            <a
              href={SITE.socials.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-primary"
            >
              Google Scholar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
