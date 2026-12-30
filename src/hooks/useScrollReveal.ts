import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTORS = [
  '.section-header',
  '.about-split-copy',
  '.mini-feature-card',
  '.service-card',
  '.project-card',
  '.benefit-card',
  '.process-card',
  '.process-grid',
  '.team-card',
  '.empty-testimonial-card',
  '.testimonial-card',
  '.faq-intro',
  '.faq-item',
  '.mv-card',
  '.approach-card',
  '.value-card',
  '.detail-card',
  '.collaboration-banner',
  '.case-gallery-shell',
  '.case-block',
  '.sidebar-card',
  '.contact-form-card',
  '.cta-banner-inner',
  '.snapshot-item',
].join(', ');

/**
 * Coordinates scroll-triggered reveal animations (reveal-once) and subtle
 * GPU-composited parallax movement without causing React re-renders.
 * Fully respects prefers-reduced-motion.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    const siblingCounters = new WeakMap<Element, number>();

    elements.forEach((el) => {
      // Skip elements inside already-visible interactive filter views if re-running
      el.classList.remove('reveal-visible');
      el.classList.add('reveal-item');

      if (el.matches('.process-grid')) {
        el.dataset.reveal = 'timeline';
      } else if (
        el.matches(
          '.mini-feature-card, .service-card, .project-card, .benefit-card, .process-card, .team-card, .approach-card, .value-card, .detail-card'
        )
      ) {
        el.dataset.reveal = 'card';
      } else if (el.matches('.case-gallery-shell, .empty-testimonial-card')) {
        el.dataset.reveal = 'image';
      } else if (el.matches('.about-split-copy, .faq-intro')) {
        el.dataset.reveal = 'left';
      } else if (el.matches('.sidebar-card')) {
        el.dataset.reveal = 'right';
      } else {
        el.dataset.reveal = 'up';
      }

      const parent = el.parentElement;
      if (parent) {
        const index = siblingCounters.get(parent) ?? 0;
        const step = el.matches('.process-card') ? 95 : el.matches('.faq-item') ? 45 : 80;
        const delay = Math.min(index, 6) * step;
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        siblingCounters.set(parent, index + 1);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    const raf = window.requestAnimationFrame(() => {
      elements.forEach((el) => observer.observe(el));
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [pathname]);

  // Subtle GPU-composited scroll parallax for selected hero & about elements.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;

    const applyParallax = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;

      // Only apply subtle hero preview parallax on desktop viewports.
      const heroPreview = document.querySelector<HTMLElement>('.hero-preview-card');
      if (heroPreview && window.innerWidth >= 920) {
        const offset = Math.min(scrollY * 0.06, 28);
        heroPreview.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      }

      const aboutGrid = document.querySelector<HTMLElement>('.about-mini-grid');
      if (aboutGrid && window.innerWidth >= 920) {
        const rect = aboutGrid.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const progress = (rect.top - vh / 2) / vh;
          const offset = Math.max(-14, Math.min(14, progress * -20));
          aboutGrid.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);
}
