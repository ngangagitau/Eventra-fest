import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
  return (
    <Link to={`/experiences/${event.id}`} className={`event-card ${event.size || ''}`}>
      <div className="card-bg" style={{ backgroundImage: `url(${event.image})` }} />
      <div className="event-content">
        <div className="event-tags">
          {event.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        <h3>{event.title}</h3>
        <div className="event-meta">
          <span>📍 {event.location}</span>
          <span>📅 {event.dates}</span>
        </div>
        <div className="spots-bar">
          <div className="spots-fill" style={{ width: `${event.spotsPercent}%` }} />
        </div>
        <div className="spots-label">{event.spotsPercent}% Booked — {event.spotsLeft} Spots Left</div>
      </div>
    </Link>
  );
}