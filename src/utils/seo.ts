import { useEffect } from 'react';

export const SITE_URL = 'https://utsavpatra.uddiptatech.com';

export interface PageMetaOptions {
  title: string;
  description?: string;
  canonicalPath?: string;
  robots?: string;
  ogImage?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Updates document title, canonical URL, robots directive, and OpenGraph/Twitter meta tags
 * for the active route so client-side navigation keeps metadata accurate.
 */
export function usePageMeta({
  title,
  description,
  canonicalPath,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogImage = `${SITE_URL}/images/og-cover.jpg`,
}: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'robots', robots);
    setMetaTag('property', 'og:title', title);
    setMetaTag('name', 'twitter:title', title);

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    const fullImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;
    setMetaTag('property', 'og:image', fullImage);
    setMetaTag('name', 'twitter:image', fullImage);

    if (canonicalPath !== undefined) {
      const normalized = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
      const canonicalUrl = `${SITE_URL}${normalized}`;
      setCanonicalLink(canonicalUrl);
      setMetaTag('property', 'og:url', canonicalUrl);
    }
  }, [title, description, canonicalPath, robots, ogImage]);
}
