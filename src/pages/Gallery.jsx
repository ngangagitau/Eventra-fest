import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Camera, MapPin, Calendar, ArrowLeft, ArrowRight, Images } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import GalleryLightbox from '../components/GalleryLightbox';
import Seo from '../components/Seo';

export default function Gallery() {
  const { events, galleryPhotos, siteConfig } = useAdmin();
  const [searchParams, setSearchParams] = useSearchParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const selectedEventId = searchParams.get('event');

  const eventMap = useMemo(
    () => Object.fromEntries(events.map((ev) => [ev.id, ev])),
    [events]
  );

  const photosByEvent = useMemo(() => {
    const map = {};
    galleryPhotos.forEach((photo) => {
      const key = photo.eventId || 'general';
      if (!map[key]) map[key] = [];
      map[key].push(photo);
    });
    return map;
  }, [galleryPhotos]);

  const eventTiles = useMemo(() => {
    const tiles = events.map((ev) => {
      const photos = photosByEvent[ev.id] || [];
      const cover = photos.find((p) => p.featured)?.imageUrl || photos[0]?.imageUrl || ev.image;
      return {
        id: ev.id,
        title: ev.title,
        location: ev.location,
        dates: ev.dates,
        cover,
        photoCount: photos.length,
        event: ev,
      };
    });

    const generalPhotos = photosByEvent.general || [];
    if (generalPhotos.length > 0) {
      tiles.push({
        id: 'general',
        title: 'Community Highlights',
        location: 'Across Kenya',
        dates: 'All Seasons',
        cover: generalPhotos.find((p) => p.featured)?.imageUrl || generalPhotos[0]?.imageUrl,
        photoCount: generalPhotos.length,
        event: null,
      });
    }

    return tiles;
  }, [events, photosByEvent]);

  const activeTile = useMemo(
    () => (selectedEventId ? eventTiles.find((t) => t.id === selectedEventId) : null),
    [selectedEventId, eventTiles]
  );

  const activePhotos = useMemo(() => {
    if (!selectedEventId) return [];
    return photosByEvent[selectedEventId] || [];
  }, [selectedEventId, photosByEvent]);

  const bannerImage = useMemo(() => {
    if (activeTile?.cover) return activeTile.cover;
    const featured = galleryPhotos.find((p) => p.featured);
    return featured?.imageUrl || galleryPhotos[0]?.imageUrl || siteConfig?.heroBgImage;
  }, [activeTile, galleryPhotos, siteConfig]);

  const openEvent = (id) => {
    setLightboxIndex(null);
    setSearchParams({ event: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToTiles = () => {
    setLightboxIndex(null);
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page">
      <Seo
        title={activeTile ? `${activeTile.title} — Photo Gallery` : 'Event Photo Gallery'}
        description={
          activeTile
            ? `Explore ${activePhotos.length} event photos from ${activeTile.title} in ${activeTile.location}.`
            : 'Browse Eventra Fest photo albums by event across Kenyan festivals, mountain expeditions, coastal retreats, and summits.'
        }
        image={bannerImage}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: activeTile ? `${activeTile.title} Gallery` : 'Eventra Fest Event Gallery',
          image: bannerImage,
        }}
      />
      <div className="gallery-banner" style={bannerImage ? { backgroundImage: `url(${bannerImage})` } : undefined}>
        <div className="gallery-banner-content">
          {activeTile ? (
            <>
              <button type="button" className="gallery-back-btn" onClick={backToTiles}>
                <ArrowLeft size={16} /> Back to All Events
              </button>
              <div className="section-label" style={{ marginBottom: 8 }}>Event Photo Gallery</div>
              <h1>{activeTile.title}</h1>
              <div className="gallery-banner-meta">
                <span><MapPin size={15} /> {activeTile.location}</span>
                <span><Calendar size={15} /> {activeTile.dates}</span>
                <span><Images size={15} /> {activePhotos.length} {activePhotos.length === 1 ? 'Photo' : 'Photos'}</span>
              </div>
              {activeTile.event && (
                <div style={{ marginTop: 18 }}>
                  <Link to={`/experiences/${activeTile.event.id}`} className="btn-gold">
                    View Experience & Book <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="section-label" style={{ marginBottom: 8 }}>Captured Moments</div>
              <h1>Event <span>Gallery</span></h1>
              <p className="gallery-banner-sub">
                Select any event below to open its full photo album from our festivals, mountain expeditions, coastal escapes, and creator summits.
              </p>
              <div className="gallery-banner-meta">
                <span><Calendar size={15} /> {eventTiles.length} {eventTiles.length === 1 ? 'Event' : 'Events'}</span>
                <span><Images size={15} /> {galleryPhotos.length} {galleryPhotos.length === 1 ? 'Photo' : 'Photos'}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <section style={{ paddingTop: 48 }}>
        <div className="container">
          {!activeTile ? (
            eventTiles.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '64px 20px', color: 'var(--muted)' }}>
                <Camera size={36} style={{ margin: '0 auto 12px', opacity: 0.6 }} />
                <p>No events or photos have been published yet.</p>
              </div>
            ) : (
              <div className="gallery-tiles-grid">
                {eventTiles.map((tile) => (
                  <button
                    type="button"
                    key={tile.id}
                    className="gallery-event-tile"
                    onClick={() => openEvent(tile.id)}
                  >
                    <img src={tile.cover} alt={tile.title} loading="lazy" />
                    <div className="gallery-tile-scrim" />
                    <span className="gallery-tile-count">
                      <Images size={13} /> {tile.photoCount} {tile.photoCount === 1 ? 'Photo' : 'Photos'}
                    </span>
                    <div className="gallery-tile-info">
                      <h3>{tile.title}</h3>
                      <div className="gallery-tile-meta">
                        <span><MapPin size={13} /> {tile.location}</span>
                        <span><Calendar size={13} /> {tile.dates}</span>
                      </div>
                      <span className="gallery-tile-cta">
                        Open Gallery <ArrowRight size={14} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )
          ) : activePhotos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 20px', color: 'var(--muted)' }}>
              <Camera size={36} style={{ margin: '0 auto 12px', opacity: 0.6 }} />
              <p>No photos have been uploaded under this event yet.</p>
              <button type="button" className="btn-ghost" style={{ marginTop: 20 }} onClick={backToTiles}>
                <ArrowLeft size={15} /> Back to All Events
              </button>
            </div>
          ) : (
            <div className="gallery-masonry-grid">
              {activePhotos.map((photo, idx) => (
                <button
                  type="button"
                  className="gallery-photo-card"
                  key={photo.id}
                  onClick={() => setLightboxIndex(idx)}
                >
                  <img src={photo.imageUrl} alt={photo.title || activeTile.title} loading="lazy" />
                  <div className="gallery-photo-overlay">
                    {photo.title && <strong>{photo.title}</strong>}
                    {photo.caption && <span>{photo.caption}</span>}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        photos={activePhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        eventMap={eventMap}
      />
    </div>
  );
}
