import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import GalleryLightbox from '../components/GalleryLightbox';
import Seo from '../components/Seo';

export default function EventDetail() {
  const { id } = useParams();
  const { events, galleryPhotos, addBooking, dataLoading } = useAdmin();
  const event = events.find((e) => e.id === id);
  const eventPhotos = galleryPhotos.filter((p) => p.eventId === id);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guests, setGuests] = useState(1);
  const [booked, setBooked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (dataLoading) {
    return <div className="page container" style={{ textAlign: 'center', paddingTop: 120 }}>Loading experience...</div>;
  }
  if (!event) {
    return (
      <div className="page container" style={{ textAlign: 'center', paddingTop: 120 }}>
        <h2>Experience not found</h2>
        <Link to="/experiences" className="btn-gold" style={{ marginTop: 20 }}>Back to Experiences</Link>
      </div>
    );
  }

  const handleBook = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    if (await addBooking({ eventId: event.id, name: guestName, email: guestEmail, guests: Number(guests) })) {
      setBooked(true);
    }
    setSubmitting(false);
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://eventrafest.com';
  const numericPrice = String(event.price || '').replace(/[^\d.]/g, '');
  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.description,
    image: event.image ? [event.image] : undefined,
    url: `${origin}/experiences/${event.id}`,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: event.location,
      address: event.location,
    },
    offers: numericPrice
      ? {
          '@type': 'Offer',
          price: numericPrice,
          priceCurrency: 'KES',
          availability: event.spotsLeft > 0 ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
          url: `${origin}/experiences/${event.id}`,
        }
      : undefined,
  };

  return (
    <div className="page">
      <Seo
        title={event.title}
        description={event.description}
        image={event.image}
        structuredData={eventJsonLd}
      />
      <div className="detail-hero" style={{ backgroundImage: `url(${event.image})` }}>
        <div className="detail-hero-content">
          <div className="event-tags">
            {event.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(2rem, 5vw, 3.6rem)', lineHeight: 1.05 }}>
            {event.title}
          </h1>
          <div className="event-meta" style={{ marginTop: 12 }}>
            <span>📍 {event.location}</span>
            <span>📅 {event.dates}</span>
            <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>{event.price}</span>
          </div>
        </div>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="detail-grid">
            <div className="detail-panel">
              <h3>About This Experience</h3>
              <p>{event.description}</p>
              <h3 style={{ marginTop: 24 }}>What’s Included</h3>
              <p>• Curated accommodation & transfers<br />• Expert local hosts & guides<br />• Community dinners and networking sessions<br />• Eventra Fest welcome kit & memory reel</p>
            </div>

            <div className="detail-panel">
              <h3>Reserve Your Spot</h3>
              {booked ? (
                <p style={{ color: '#2ecc71', fontWeight: 600 }}>
                  ✓ Booking request received! Our team will confirm shortly.
                </p>
              ) : (
                <form className="admin-form" onSubmit={handleBook}>
                  <p style={{ marginBottom: 4 }}>{event.spotsLeft} spots remaining at {event.price}.</p>
                  <div className="spots-bar" style={{ marginBottom: 8 }}>
                    <div className="spots-fill" style={{ width: `${event.spotsPercent}%` }} />
                  </div>
                  <input placeholder="Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                  <input type="email" placeholder="Email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
                  <input type="number" min="1" max="10" value={guests} onChange={(e) => setGuests(e.target.value)} />
                  <button type="submit" className="btn-gold" style={{ justifyContent: 'center' }} disabled={submitting}>
                    {submitting ? 'Sending...' : 'Request Booking →'}
                  </button>
                </form>
              )}
              <Link to="/experiences" className="btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
                ← Back to All
              </Link>
            </div>
          </div>

          {eventPhotos.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <div className="section-head" style={{ marginBottom: 32 }}>
                <div className="section-label">Captured Moments</div>
                <h2>Event <span>Gallery</span></h2>
              </div>
              <div className="gallery-masonry-grid">
                {eventPhotos.map((photo, idx) => (
                  <button
                    type="button"
                    className="gallery-photo-card"
                    key={photo.id}
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img src={photo.imageUrl} alt={photo.title || event.title} loading="lazy" />
                    <div className="gallery-photo-overlay">
                      {photo.title && <strong>{photo.title}</strong>}
                      {photo.caption && <span>{photo.caption}</span>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        photos={eventPhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        eventMap={{ [event.id]: event }}
      />
    </div>
  );
}