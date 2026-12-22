import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const Tag = as;
  const ref = useRef(null);
  const [state, setState] = useState('initial');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setState('visible');
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setState('visible');
      return undefined;
    }

    setState('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealAttr = state === 'hidden' ? 'hidden' : state === 'visible' ? 'visible' : undefined;

  return (
    <Tag
      ref={ref}
      data-reveal={revealAttr}
      className={`reveal-item ${className}`}
      style={delay > 0 && state === 'visible' ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
