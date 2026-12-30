import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import Seo from '../components/Seo';

const fallbackWall = [
  'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
];

export default function Memories() {
  const { siteConfig, galleryPhotos } = useAdmin();
  const reels = siteConfig?.memoriesReels?.length ? siteConfig.memoriesReels : [];
  const wallPhotos = galleryPhotos.length > 0
    ? galleryPhotos.slice(0, 8).map((p) => p.imageUrl)
    : fallbackWall;

  return (
    <div className="page">
      <Seo
        title="Memories & Stories"
        description="Real stories, attendee reels, and #EventraMemories from Eventra Fest festivals, expeditions, and retreats."
      />
      <section>
        <div className="container">
          <div className="section-head">
            <div className="section-label">Real People. Real Stories.</div>
            <h2>Memories in <span>Motion</span></h2>
          </div>

          <div className="reels-grid">
            {reels.map((r, idx) => (
              <div className="reel-card" key={`${r.name}-${idx}`}>
                <img src={r.img} alt={r.name} />
                <div className="play-btn">▶</div>
                <div className="reel-overlay">
                  <blockquote style={{ fontStyle: 'italic', fontSize: 14, marginBottom: 10 }}>{r.quote}</blockquote>
                  <div className="reel-user">
                    <div className="reel-avatar">{r.avatar}</div>
                    <div>
                      <strong style={{ fontSize: 13, display: 'block' }}>{r.name}</strong>
                      <span style={{ fontSize: 11, color: 'var(--gold)' }}>{r.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: 100 }}>
            <div className="section-label">#EventraMemories</div>
            <h2>Share Your <span>Memory</span></h2>
          </div>

          <div className="memory-wall">
            {wallPhotos.map((src, i) => (
              <div className="memory-item" key={i}>
                <img src={src} alt={`Memory ${i + 1}`} />
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/gallery" className="btn-gold">Open Full Event Gallery →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
