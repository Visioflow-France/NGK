'use client';

import { useEffect } from 'react';

// Anime les éléments [data-reveal] à l'apparition au scroll
export default function RevealInit() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    const scan = () => document.querySelectorAll('[data-reveal]:not(.revealed)').forEach(el => io.observe(el));
    scan();
    // les éléments montés plus tard (changements de filtres, etc.)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
