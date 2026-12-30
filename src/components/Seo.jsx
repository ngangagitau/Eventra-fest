import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({
  title,
  description,
  image,
  type = 'website',
  keywords,
  noindex = false,
  structuredData = null,
}) {
  const { pathname } = useLocation();
  const { settings, siteConfig } = useAdmin();

  const brandName = settings?.brandName || 'Eventra Fest';
  const fullTitle = title ? `${title} | ${brandName}` : `${brandName} — ${settings?.tagline || 'More Than Events... We Create Memories!'}`;
  const metaDesc = description || siteConfig?.heroSubtitle || 'Curated Kenyan festivals, mountain expeditions, coastal getaways, cultural tours, and networking retreats.';
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://eventrafest.com';
  const canonicalUrl = `${origin}${pathname}`;
  const ogImage = image || siteConfig?.heroBgImage || `${origin}/logo.jpeg`;
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', metaDesc);
    upsertMeta('name', 'robots', robots);
    if (keywords) upsertMeta('name', 'keywords', keywords);

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', brandName);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', metaDesc);
    upsertMeta('name', 'twitter:image', ogImage);

    const scriptId = 'eventra-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (structuredData && !noindex) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [fullTitle, metaDesc, robots, keywords, canonicalUrl, type, brandName, ogImage, structuredData, noindex]);

  return null;
}
