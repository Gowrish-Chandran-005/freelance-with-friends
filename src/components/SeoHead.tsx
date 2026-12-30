import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export function SeoHead({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.agencyName}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${title} | ${siteConfig.agencyName}`);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
