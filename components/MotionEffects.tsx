'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll<HTMLElement>(
      '.section .container > *, .page-hero .container > *, .card'
    );

    targets.forEach((element, index) => {
      element.classList.add('reveal-target');
      if (element.classList.contains('card')) {
        element.classList.add('stagger-item');
        element.style.setProperty('--reveal-delay', `${(index % 4) * 75}ms`);
      }
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -45px 0px' }
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
