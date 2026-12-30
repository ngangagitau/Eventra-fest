import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Calendar, Users, Palette, Handshake } from 'lucide-react';
import EventCard from '../components/EventCard';
import GalleryLightbox from '../components/GalleryLightbox';
import Seo from '../components/Seo';
import { pillars as defaultPillars } from '../data/events';
import { useAdmin } from '../context/AdminContext';

const iconMap = { plane: Plane, calendar: Calendar, users: Users, palette: Palette, handshake: Handshake };

function renderHighlightedTitle(line, highlight) {
  if (!highlight || !line.includes(highlight)) return line;
  const idx = line.indexOf(highlight);
  return (
    <>
      {line.slice(0, idx)}
      <span className="gold">{highlight}</span>
      {line.slice(idx + highlight.length)}
    </>
  );
}

export default function Home() {
  const { events, galleryPhotos, settings, siteConfig } = useAdmin();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const eventMap = useMemo(
    () => Object.fromEntries(events.map((ev) => [ev.id, ev])),
    [events]
  );

  const previewPhotos = useMemo(() => {
    const featured = galleryPhotos.filter((p) => p.featured);
    return (featured.length > 0 ? featured : galleryPhotos).slice(0, 6);
  }, [galleryPhotos]);

  const activePillars = siteConfig?.pillars?.length ? siteConfig.pillars : defaultPillars;
  const featuredCount = Math.max(1, Number(siteConfig?.featuredCount) || 4);

  const heroBgStyle = siteConfig?.heroBgImage
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(10,10,10,.55) 0%, rgba(10,10,10,.85) 65%, var(--bg) 100%), url('${siteConfig.heroBgImage}')`,
      }
    : undefined;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://eventrafest.com';
  const sameAs = [settings.instagram, settings.facebook, settings.tiktok, settings.xTwitter, settings.youtube, settings.linkedin].filter(Boolean);
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: settings.brandName,
        url: origin,
        logo: `${origin}/logo.jpeg`,
        email: settings.email,
        telephone: settings.phone,
        sameAs,
      },
      {
        '@type': 'WebSite',
        name: settings.brandName,
        url: origin,
        description: siteConfig?.heroSubtitle,
      },
    ],
  };

  return (
    <>
      <Seo
        description={siteConfig?.heroSubtitle}
        image={siteConfig?.heroBgImage}
        structuredData={homeJsonLd}
      />
      <header className="hero">
        <div className="hero-bg" style={heroBgStyle} />
        <div className="hero-content">
          <div className="hero-badge"><span className="pulse" /> {siteConfig?.heroBadge || 'Travel • Explore • Experience'}</div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {renderHighlightedTitle(siteConfig?.heroTitleLine1 || 'More Than Events', siteConfig?.heroTitleHighlight || 'Events')}
            <br />
            {siteConfig?.heroTitleLine2 || 'We Create Memories!'}
          </motion.h1>
          <p className="hero-tagline">{settings.tagline}</p>
          <p className="hero-sub">
            {siteConfig?.heroSubtitle}
          </p>
          <div className="hero-actions">
            <Link to={siteConfig?.heroCtaPrimaryLink || '/experiences'} className="btn-gold">
              {siteConfig?.heroCtaPrimaryLabel || 'Explore Upcoming Experiences →'}
            </Link>
            <Link to={siteConfig?.heroCtaSecondaryLink || '/memories'} className="btn-ghost">
              {siteConfig?.heroCtaSecondaryLabel || '▶ Watch Our Story'}
            </Link>
          </div>
          {siteConfig?.showHeroStats !== false && (
            <div className="hero-stats">
              <div className="stat"><h3>{settings.heroStat1}</h3><p>{siteConfig?.heroStat1Label || 'Curated Events'}</p></div>
              <div className="stat"><h3>{settings.heroStat2}</h3><p>{siteConfig?.heroStat2Label || 'Destinations'}</p></div>
              <div className="stat"><h3>{settings.heroStat3}</h3><p>{siteConfig?.heroStat3Label || 'Memories Made'}</p></div>
              <div className="stat"><h3>{settings.heroStat4}</h3><p>{siteConfig?.heroStat4Label || 'Community Rating'}</p></div>
            </div>
          )}
        </div>
      </header>

      {siteConfig?.showFeaturedEvents !== false && (
        <section>
          <div className="container">
            <div className="section-head">
              <div className="section-label">{siteConfig?.featuredEyebrow || 'Find Your Vibe'}</div>
              <h2>{siteConfig?.featuredTitle || 'Featured Experiences'}</h2>
            </div>
            <div className="bento-grid">
              {events.slice(0, featuredCount).map((ev) => <EventCard key={ev.id} event={ev} />)}
            </div>
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link to="/experiences" className="btn-gold">View All Experiences →</Link>
            </div>
          </div>
        </section>
      )}

      {siteConfig?.showPillars !== false && (
        <section className="journey">
          <div className="container">
            <div className="section-head">
              <div className="section-label">{siteConfig?.pillarsEyebrow || 'The Eventra DNA'}</div>
              <h2>{siteConfig?.pillarsTitle || 'One Brand, Five Pillars'}</h2>
            </div>
            <div className="pillars-row">
              {activePillars.map((p, idx) => {
                const Icon = iconMap[p.icon] || Palette;
                return (
                  <div className="pillar-card" key={`${p.title}-${idx}`}>
                    <div className="pillar-icon"><Icon size={26} /></div>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {siteConfig?.showGalleryPreview !== false && previewPhotos.length > 0 && (
        <section>
          <div className="container">
            <div className="section-head">
              <div className="section-label">{siteConfig?.galleryPreviewEyebrow || 'Captured Moments'}</div>
              <h2>{siteConfig?.galleryPreviewTitle || 'Event Gallery'}</h2>
            </div>
            <div className="gallery-masonry-grid">
              {previewPhotos.map((photo, idx) => {
                const ev = eventMap[photo.eventId];
                return (
                  <button
                    type="button"
                    className="gallery-photo-card"
                    key={photo.id}
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img src={photo.imageUrl} alt={photo.title || ev?.title || 'Event moment'} loading="lazy" />
                    <div className="gallery-photo-overlay">
                      {ev && <span className="gallery-photo-badge">{ev.title}</span>}
                      {photo.title && <strong>{photo.title}</strong>}
                    </div>
                  </button>
                );
              })}
            </div>
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <Link to="/gallery" className="btn-ghost">Explore Full Event Gallery →</Link>
            </div>
          </div>
        </section>
      )}

      {siteConfig?.showCtaBand !== false && (
        <section className="cta-band">
          <div className="section-label">{siteConfig?.ctaEyebrow || 'Your Next Chapter Starts Here'}</div>
          <h2>{siteConfig?.ctaTitle || 'Ready to Create Your Memory?'}</h2>
          <p>{siteConfig?.ctaSubtitle}</p>
          <div className="hero-actions">
            <Link to={siteConfig?.ctaPrimaryLink || '/experiences'} className="btn-gold">
              {siteConfig?.ctaPrimaryLabel || 'Book Your Experience →'}
            </Link>
            <Link to={siteConfig?.ctaSecondaryLink || '/contact'} className="btn-ghost">
              {siteConfig?.ctaSecondaryLabel || 'Join the Community'}
            </Link>
          </div>
        </section>
      )}

      <GalleryLightbox
        photos={previewPhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        eventMap={eventMap}
      />
    </>
  );
}
