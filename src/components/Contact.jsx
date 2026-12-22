import { useState } from 'react';
import { Mail, Copy, Check, Linkedin, Github, BookOpen, Download, ArrowUpRight, FileText } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus mailto link silently
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line-subtle bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-line-subtle bg-surface p-8 shadow-card sm:p-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs text-ink-muted">06 · Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
            >
              Let’s connect on IoT, embedded systems, or robotics
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              Whether you are exploring an engineering collaboration, discussing embedded hardware and connected sensing, or reviewing my background, feel free to reach out directly by email or LinkedIn.
            </p>

            {/* Primary Email & Resume Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="btn-primary inline-flex h-12 items-center gap-2 rounded-[10px] px-5 text-sm font-medium"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary inline-flex h-12 items-center gap-2 rounded-[10px] px-4 text-sm font-medium"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </Reveal>

          {/* Verified Profiles & Resume Card */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="divide-y divide-line-subtle overflow-hidden rounded-2xl border border-line-subtle bg-subtle">
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-[18px] w-[18px] text-ink-muted group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">LinkedIn</p>
                    <p className="font-mono text-xs text-ink-muted">linkedin.com/in/julhashossain</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink-primary" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-[18px] w-[18px] text-ink-muted group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">GitHub</p>
                    <p className="font-mono text-xs text-ink-muted">github.com/julhas-hossain</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink-primary" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={SITE.socials.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="h-[18px] w-[18px] text-ink-muted group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-ink-primary">Google Scholar</p>
                    <p className="font-mono text-xs text-ink-muted">IEEE & Springer publications</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink-primary" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                <a
                  href={SITE.resumePath}
                  download={SITE.resumeDownloadName}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-primary transition-colors hover:text-accent"
                >
                  <Download className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line-subtle bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
