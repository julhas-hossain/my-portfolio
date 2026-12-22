import { useState, useEffect, useCallback } from 'react';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}

export function useRouter(initialPath) {
  const [path, setPath] = useState(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined') return;
    const { hash = '', scrollTop = true } = options;
    const normalized = normalizePath(to);
    const canonicalPath = normalized === '/' ? '/' : `${normalized}/`;
    const targetUrl = hash ? `${canonicalPath}#${hash}` : canonicalPath;

    if (normalizePath(window.location.pathname) !== normalized || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setPath(normalized);

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
      });
    } else if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { path, navigate };
}
