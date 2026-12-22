import { useEffect, useRef } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { SITE } from '../data/portfolio';

let supportsDisplayTransitionCache;

function canTransitionDisplay() {
  if (typeof window === 'undefined' || !document.body) return false;
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete')) {
    supportsDisplayTransitionCache = false;
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  window.getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache = window.getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit() {
  return Boolean(
    typeof window !== 'undefined' &&
      window.CSS?.supports?.('overlay', 'auto') &&
      canTransitionDisplay(),
  );
}

export function ResumeDialog({ open, onClose }) {
  const dialogRef = useRef(null);

  const animatedClose = async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 350)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      animatedClose();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      dialog.removeAttribute('data-closing');
      onClose();
    };

    const handleCancel = (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        animatedClose();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    // Fallback light-dismiss when native `closedby="any"` is unsupported (e.g. Safari)
    let cleanupOutside = null;
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      const onPointerDown = (event) => {
        pressedOutside = isOutside(event);
      };
      const onPointerUp = (event) => {
        if (pressedOutside && isOutside(event)) {
          animatedClose();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      if (cleanupOutside) cleanupOutside();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-labelledby="resume-dialog-title"
      className="app-dialog fixed inset-0 m-auto h-[min(82dvh,46rem)] max-h-[85dvh] w-[min(94vw,56rem)] max-w-none overflow-hidden rounded-2xl shadow-float"
    >
      <div className="flex h-full flex-col bg-surface">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle px-5 py-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-[18px] w-[18px] text-accent" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h1 id="resume-dialog-title" className="text-base font-medium text-ink-primary">
                Resume — {SITE.name}
              </h1>
              <p className="font-mono text-xs text-ink-muted">{SITE.resumeDownloadName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium sm:text-sm"
            >
              <ExternalLink className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={SITE.resumePath}
              download={SITE.resumeDownloadName}
              className="btn-primary inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium sm:text-sm"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={animatedClose}
              aria-label="Close resume preview"
              autoFocus
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:bg-raised hover:text-ink-primary"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* PDF Preview */}
        <div className="relative min-h-0 flex-1 overflow-hidden bg-subtle" style={{ contain: 'layout paint' }}>
          {open && (
            <iframe
              src={`${SITE.resumePath}#view=FitH`}
              title={`Resume preview for ${SITE.name}`}
              className="block h-full w-full border-0"
            />
          )}
        </div>

        {/* Footer fallback note for mobile browsers that don't embed PDFs inline */}
        <div className="flex items-center justify-between border-t border-line-subtle bg-surface px-5 py-3 text-xs text-ink-muted">
          <span>Verified PDF resume hosted directly in the repository.</span>
          <a
            href={SITE.resumePath}
            download={SITE.resumeDownloadName}
            className="font-medium text-accent hover:underline"
          >
            Direct download
          </a>
        </div>
      </div>
    </dialog>
  );
}
