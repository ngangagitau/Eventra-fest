import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

export default function GalleryLightbox({ photos, index, onClose, onNavigate, eventMap = {} }) {
  const photo = index !== null && index >= 0 ? photos[index] : null;

  useEffect(() => {
    if (!photo) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onNavigate((index + 1) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, index, photos.length, onClose, onNavigate]);

  if (!photo) return null;

  const ev = photo.eventId ? eventMap[photo.eventId] : null;

  return (
    <div className="gallery-lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
        <X size={24} />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-nav prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + photos.length) % photos.length);
            }}
          >
            <ChevronLeft size={28} />
          </button>
          <button
            type="button"
            className="lightbox-nav next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % photos.length);
            }}
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={photo.imageUrl} alt={photo.title || ev?.title || 'Event photo'} />
        <div className="lightbox-meta">
          <div>
            {ev && (
              <Link to={`/experiences/${ev.id}`} className="lightbox-event-pill" onClick={onClose}>
                {ev.title}
              </Link>
            )}
            {photo.title && <h3>{photo.title}</h3>}
            {photo.caption && <p>{photo.caption}</p>}
          </div>
          <div className="lightbox-credit">
            {photo.photographer && (
              <span><Camera size={14} /> {photo.photographer}</span>
            )}
            <span>{index + 1} / {photos.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
