import { useEffect, useState, useRef } from 'react';
import { Menu, X, Sun, Moon, Download, FileText } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../data/portfolio';

export function Navbar({ activeSection, isProjectPage, onNavigateSection, onOpenResume, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ease-apple ${
        scrolled
          ? 'border-b border-line-subtle bg-[var(--bg-nav)] backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/80 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-editorial items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Wordmark */}
        <a
          href="/#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-ink-primary transition-colors hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-line-strong bg-surface font-mono text-[11px] font-medium text-ink-primary transition-colors group-hover:border-accent/40 group-hover:text-accent"
          >
            JH
          </span>
          <span>{SITE.name}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = !isProjectPage && activeSection === item.id;
            const isProjectsActive = isProjectPage && item.id === 'projects';
            const active = isActive || isProjectsActive;

            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={active ? 'location' : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors duration-150 ${
                  active
                    ? 'bg-raised font-medium text-ink-primary'
                    : 'text-ink-secondary hover:bg-raised/60 hover:text-ink-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium text-ink-primary transition-colors hover:bg-raised"
          >
            <FileText className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:bg-raised hover:text-ink-primary"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:bg-raised hover:text-ink-primary"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-primary transition-colors hover:bg-raised"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-line-subtle bg-surface px-4 pb-6 pt-3 shadow-float md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = (!isProjectPage && activeSection === item.id) || (isProjectPage && item.id === 'projects');
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-[15px] transition-colors ${
                    active
                      ? 'bg-raised font-medium text-ink-primary'
                      : 'text-ink-secondary hover:bg-raised/60 hover:text-ink-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-line-subtle pt-4">
            <a
              href={SITE.resumePath}
              download={SITE.resumeDownloadName}
              className="btn-primary flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="btn-secondary flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium"
            >
              <FileText className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <span>Preview Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
