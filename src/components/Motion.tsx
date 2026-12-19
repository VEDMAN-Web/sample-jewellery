'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Scroll reveal for [data-rv] elements, plus fade-in for product photos once they load.
// Watches the page for new elements (filters, tabs) so they animate too.
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    (window as unknown as { __rv?: number }).__rv = 1;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const markImg = (img: HTMLImageElement) => {
      const done = () => { img.classList.add('ok'); img.parentElement?.classList.add('loaded'); };
      if (img.complete && img.naturalWidth) done();
      else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
    };
    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('[data-rv]:not(.rv-in)').forEach((el) => (reduce ? el.classList.add('rv-in') : io.observe(el)));
      root.querySelectorAll<HTMLImageElement>('.pimg img:not(.ok)').forEach(markImg);
    };
    scan(document);
    const mo = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => {
      if (n instanceof HTMLElement) { if (n.matches('[data-rv]')) scan(n.parentElement || document); scan(n); }
    })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}
