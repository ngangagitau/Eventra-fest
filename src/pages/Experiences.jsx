import { useState } from 'react';
import { Plane, Calendar, Users, Palette, Handshake, Globe } from 'lucide-react';
import EventCard from '../components/EventCard';
import Seo from '../components/Seo';
import { useAdmin } from '../context/AdminContext';

const filters = [
  { key: 'all', label: 'All', Icon: Globe },
  { key: 'travel', label: 'Travel', Icon: Plane },
  { key: 'events', label: 'Events', Icon: Calendar },
  { key: 'tours', label: 'Tours', Icon: Users },
  { key: 'experiences', label: 'Experiences', Icon: Palette },
  { key: 'networking', label: 'Networking', Icon: Handshake },
];

export default function Experiences() {
  const { events } = useAdmin();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? events
    : events.filter((e) => e.category.includes(filter));

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://eventrafest.com';
  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Upcoming Eventra Fest Experiences',
    itemListElement: events.map((ev, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${origin}/experiences/${ev.id}`,
      name: ev.title,
    })),
  };

  return (
    <div className="page">
      <Seo
        title="Upcoming Experiences & Festivals"
        description="Browse and book curated Kenyan festivals, mountain expeditions, coastal retreats, cultural tours, and creator networking events."
        structuredData={listJsonLd}
      />
      <section style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="section-head">
            <div className="section-label">Find Your Vibe</div>
            <h2>Upcoming <span>Experiences</span></h2>
          </div>

          <div className="pillar-filter">
            {filters.map(({ key, label, Icon }) => (
              <button
                key={key}
                className={`pillar-btn ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>

          <div className="bento-grid">
            {filtered.map((ev) => <EventCard key={ev.id} event={ev} />)}
            {filtered.length === 0 && (
              <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>
                No experiences match this filter yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}