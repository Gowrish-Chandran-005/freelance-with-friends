import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTORS = [
  '.section-header',
  '.about-split-copy',
  '.story-grid > div',
  '.service-detail-header',
  '.service-detail-intro',
  '.service-related-block',
  '.service-faq-block',
  '.next-project-bar',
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
 * Dynamic scroll-reveal, smooth continuous parallax, and animated snapshot
 * counters across every page. Uses IntersectionObserver + rAF so there are
 * zero React re-renders during scroll.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    if (elements.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    const siblingCounters = new WeakMap<Element, number>();

    elements.forEach((el) => {
      el.classList.remove('reveal-visible');
      el.classList.add('reveal-item');

      if (el.matches('.process-grid')) {
        el.dataset.reveal = 'timeline';
      } else if (
        el.matches(
          '.mini-feature-card, .service-card, .project-card, .benefit-card, .process-card, .team-card, .approach-card, .value-card, .detail-card, .mv-card'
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
        const step = el.matches('.process-card')
          ? 110
          : el.matches('.faq-item')
            ? 55
            : el.matches('.page-hero *')
              ? 85
              : 95;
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
        threshold: 0.05,
        rootMargin: '0px 0px -18px 0px',
      }
    );

    // Ensure elements already inside the viewport on page load animate in cleanly right after paint.
    const raf = window.requestAnimationFrame(() => {
      elements.forEach((el) => observer.observe(el));
    });

    // Safety fallback: ensure nothing above the fold stays hidden if an observer misses a fast jump.
    const fallbackTimer = window.setTimeout(() => {
      const vh = window.innerHeight || 900;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05 && rect.bottom > 0) {
          el.classList.add('reveal-visible');
          observer.unobserve(el);
        }
      });
    }, 320);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [pathname]);

  // Smooth count-up animation for snapshot numerals (04, 05, 06) when scrolled into view.
  useEffect(() => {
    const counters = Array.from(document.querySelectorAll<HTMLElement>('.snapshot-value'));
    if (counters.length === 0 || !('IntersectionObserver' in window)) return;

    const originals = new Map<HTMLElement, number>();
    counters.forEach((el) => {
      const parsed = parseInt((el.textContent || '').trim(), 10);
      if (!Number.isNaN(parsed)) {
        originals.set(el, parsed);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const target = originals.get(el);
          if (target === undefined) return;
          observer.unobserve(el);

          const startTime = performance.now();
          const duration = 700;

          const tick = (now: number) => {
            const t = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const value = Math.round(eased * target);
            el.textContent = String(value).padStart(2, '0');
            if (t < 1) {
              window.requestAnimationFrame(tick);
            }
          };

          window.requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Continuous GPU-composited scroll parallax for key visual blocks.
  useEffect(() => {
    let ticking = false;

    const applyParallax = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;

      const showreel = document.querySelector<HTMLElement>('.showreel-card');
      if (showreel && window.innerWidth >= 820) {
        const offset = Math.max(-24, Math.min(28, scrollY * 0.055));
        showreel.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      }

      const teamStrip = document.querySelector<HTMLElement>('.hero-team-strip');
      if (teamStrip && window.innerWidth >= 920) {
        const rect = teamStrip.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const progress = (rect.top - vh / 2) / vh;
          const offset = Math.max(-22, Math.min(22, progress * -28));
          teamStrip.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }

      const aboutGrid = document.querySelector<HTMLElement>('.about-mini-grid');
      if (aboutGrid && window.innerWidth >= 920) {
        const rect = aboutGrid.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const progress = (rect.top - vh / 2) / vh;
          const offset = Math.max(-22, Math.min(22, progress * -30));
          aboutGrid.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        }
      }

      const heroHeadline = document.querySelector<HTMLElement>('.hero-headline-col');
      if (heroHeadline && window.innerWidth >= 920) {
        const offset = Math.min(scrollY * 0.08, 42);
        heroHeadline.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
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
