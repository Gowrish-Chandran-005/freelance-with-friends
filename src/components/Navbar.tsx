import { useEffect, useState, type CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-link nav-intro-item"
          style={{ '--nav-delay': '0ms' } as CSSProperties}
          aria-label={`${siteConfig.agencyName} home`}
        >
          <span className="brand-mark" aria-hidden="true">
            {siteConfig.shortMark}
          </span>
          <span className="brand-text">
            <span className="brand-name">{siteConfig.agencyName}</span>
            <span className="brand-tag">{siteConfig.agencyNameNote}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {siteConfig.navigation.map((item, idx) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={{ '--nav-delay': `${70 + idx * 45}ms` } as CSSProperties}
              className={({ isActive }) =>
                isActive
                  ? 'nav-link nav-intro-item nav-link-active'
                  : 'nav-link nav-intro-item'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            to={siteConfig.ctaNav.path}
            style={{ '--nav-delay': '340ms' } as CSSProperties}
            className="btn btn-magenta btn-sm header-cta nav-intro-item"
          >
            <span>{siteConfig.ctaNav.label}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-line line-top" aria-hidden="true" />
            <span className="hamburger-line line-mid" aria-hidden="true" />
            <span className="hamburger-line line-bot" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div
        className={`mobile-nav-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      >
        <nav
          id="mobile-nav-drawer"
          className={`mobile-nav-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mobile navigation"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-nav-links">
            {siteConfig.navigation.map((item, idx) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                tabIndex={menuOpen ? 0 : -1}
                style={{ '--drawer-delay': `${idx * 45}ms` } as CSSProperties}
                className={({ isActive }) =>
                  isActive ? 'mobile-nav-link mobile-nav-link-active' : 'mobile-nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to={siteConfig.ctaNav.path}
            tabIndex={menuOpen ? 0 : -1}
            className="btn btn-magenta btn-full"
          >
            <span>{siteConfig.ctaNav.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
