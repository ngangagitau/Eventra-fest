import { useState } from 'react';
import { Search, Check, Clock, XCircle, Trash2, Ticket } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const shortId = (id) => (typeof id === 'string' && id.length > 10 ? `#${id.slice(0, 8)}` : id);

const initials = (name) =>
  (name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

const statuses = ['All', 'Pending', 'Confirmed', 'Cancelled'];

export default function AdminBookings() {
  const { bookings, events, updateBookingStatus, deleteBooking } = useAdmin();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const countByStatus = (status) =>
    status === 'All' ? bookings.length : bookings.filter((b) => b.status === status).length;

  const q = query.trim().toLowerCase();
  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const ev = events.find((e) => e.id === b.eventId);
    const haystack = `${b.name} ${b.email} ${b.id} ${ev ? ev.title : b.eventId || ''}`.toLowerCase();
    return matchesStatus && (!q || haystack.includes(q));
  });

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow">Management</div>
          <h1>Bookings</h1>
          <p className="admin-subtitle">Review, confirm, or cancel guest reservation requests.</p>
        </div>
        <div className="admin-search">
          <Search size={16} />
          <input
            placeholder="Search name, email, event..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-filter-row" role="tablist" aria-label="Filter bookings by status">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={statusFilter === status}
            className={`admin-filter-pill${statusFilter === status ? ' active' : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
            <span className="admin-filter-count">{countByStatus(status)}</span>
          </button>
        ))}
      </div>

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Guest</th>
                <th>Event</th>
                <th>Guests</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const ev = events.find((e) => e.id === b.eventId);
                return (
                  <tr key={b.id}>
                    <td className="admin-mono">{shortId(b.id)}</td>
                    <td>
                      <div className="admin-person">
                        <span className="admin-avatar">{initials(b.name)}</span>
                        <div>
                          <div className="admin-person-name">{b.name}</div>
                          <div className="admin-person-sub">{b.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{ev ? ev.title : b.eventId || '—'}</td>
                    <td><span className="admin-count-pill">{b.guests}</span></td>
                    <td className="admin-muted">{b.date}</td>
                    <td><span className={`status ${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td>
                      <div className="admin-row-actions">
                        {b.status !== 'Confirmed' && (
                          <button
                            type="button"
                            className="admin-btn success"
                            title="Confirm booking"
                            onClick={() => updateBookingStatus(b.id, 'Confirmed')}
                          >
                            <Check size={14} /> Confirm
                          </button>
                        )}
                        {b.status !== 'Pending' && (
                          <button
                            type="button"
                            className="admin-btn"
                            title="Mark pending"
                            onClick={() => updateBookingStatus(b.id, 'Pending')}
                          >
                            <Clock size={14} /> Pending
                          </button>
                        )}
                        {b.status !== 'Cancelled' && (
                          <button
                            type="button"
                            className="admin-btn danger"
                            title="Cancel booking"
                            onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                          >
                            <XCircle size={14} /> Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          className="admin-icon-btn danger"
                          aria-label="Delete booking"
                          title="Delete booking"
                          onClick={() => { if (window.confirm('Delete this booking permanently?')) deleteBooking(b.id); }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="admin-empty compact">
                      <Ticket size={24} />
                      <p>No bookings match the current filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
