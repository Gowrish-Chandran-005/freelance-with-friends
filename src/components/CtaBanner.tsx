import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface CtaBannerProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonPath?: string;
}

export function CtaBanner({
  heading = siteConfig.finalCta.heading,
  description = siteConfig.finalCta.supportingCopy,
  buttonLabel = siteConfig.finalCta.ctaLabel,
  buttonPath = siteConfig.finalCta.ctaPath,
}: CtaBannerProps) {
  return (
    <section className="cta-section">
      <div className="cta-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            d="M0,32 C320,90 1080,-10 1440,48 L1440,80 L0,80 Z"
            fill="url(#ctaWaveGrad)"
          />
          <defs>
            <linearGradient id="ctaWaveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4A2FA8" />
              <stop offset="55%" stopColor="#6B2FA0" />
              <stop offset="100%" stopColor="#8B3EA8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="cta-banner">
        <div className="container cta-banner-inner">
          <div className="cta-copy">
            <h2 className="cta-title">{heading}</h2>
            <p className="cta-desc">{description}</p>
          </div>
          <Link to={buttonPath} className="btn btn-magenta btn-lg">
            <span>{buttonLabel}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
