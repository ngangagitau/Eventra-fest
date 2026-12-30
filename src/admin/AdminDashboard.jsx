import { Link } from 'react-router-dom';
import {
  Calendar,
  Ticket,
  Mail,
  TrendingUp,
  ArrowRight,
  Plus,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useAdmin } from '../context/AdminContext';

const shortId = (id) => (typeof id === 'string' && id.length > 10 ? `#${id.slice(0, 8)}` : id);

const initials = (name) =>
  (name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

export default function AdminDashboard() {
  const { events, bookings, messages, settings } = useAdmin();

  const confirmed = bookings.filter((b) => b.status === 'Confirmed').length;
  const pending = bookings.filter((b) => b.status === 'Pending').length;
  const unread = messages.filter((m) => !m.read).length;
  const avgCapacity = events.length
    ? Math.round(events.reduce((s, e) => s + (e.spotsPercent || 0), 0) / events.length)
    : 0;

  const chartData = events.slice(0, 6).map((e) => ({
    name: e.title.length > 14 ? `${e.title.slice(0, 14)}…` : e.title,
    fullName: e.title,
    booked: e.spotsPercent || 0,
  }));

  const topEvent = [...events].sort((a, b) => (b.spotsPercent || 0) - (a.spotsPercent || 0))[0];

  const kpis = [
    {
      label: 'Total Events',
      value: events.length,
      sub: 'Live experiences',
      icon: Calendar,
      to: '/admin/events',
    },
    {
      label: 'Total Bookings',
      value: bookings.length,
      sub: `${confirmed} confirmed · ${pending} pending`,
      icon: Ticket,
      to: '/admin/bookings',
    },
    {
      label: 'Unread Messages',
      value: unread,
      sub: `${messages.length} total inquiries`,
      icon: Mail,
      to: '/admin/messages',
    },
    {
      label: 'Avg. Capacity',
      value: `${avgCapacity}%`,
      sub: 'Across all events',
      icon: TrendingUp,
      to: '/admin/events',
    },
  ];

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow">Overview</div>
          <h1>Dashboard</h1>
          <p className="admin-subtitle">Snapshot of {settings.brandName} events, bookings, and inquiries.</p>
        </div>
        <div className="admin-topbar-actions">
          <Link to="/admin/bookings" className="admin-btn">
            <Ticket size={15} /> Review Bookings
          </Link>
          <Link to="/admin/events" className="admin-btn gold">
            <Plus size={15} /> Manage Events
          </Link>
        </div>
      </div>

      <div className="stat-grid">
        {kpis.map(({ label, value, sub, icon: Icon, to }) => (
          <Link to={to} className="stat-card" key={label}>
            <div className="stat-card-head">
              <span className="label">{label}</span>
              <span className="stat-icon"><Icon size={18} /></span>
            </div>
            <div className="value">{value}</div>
            <div className="sub">{sub}</div>
          </Link>
        ))}
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-panel">
          <div className="admin-panel-head">
            <div>
              <h3>Event Capacity Overview</h3>
              <p className="admin-panel-sub">Percentage booked across your top experiences</p>
            </div>
          </div>

          {chartData.length > 0 ? (
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="goldBarGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFD000" stopOpacity={1} />
                      <stop offset="100%" stopColor="#F5A623" stopOpacity={0.75} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="name" stroke="#8a8a93" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8a8a93" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} unit="%" />
                  <Tooltip
                    cursor={{ fill: 'rgba(245,166,35,0.06)' }}
                    contentStyle={{
                      background: '#141418',
                      border: '1px solid rgba(245,166,35,0.45)',
                      borderRadius: 12,
                      color: '#fff',
                      fontSize: 13,
                    }}
                    formatter={(val) => [`${val}% booked`, 'Capacity']}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
                  />
                  <Bar dataKey="booked" fill="url(#goldBarGrad)" radius={[8, 8, 0, 0]} maxBarSize={52} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="admin-empty">
              <Calendar size={28} />
              <p>No events yet. Add your first experience to see capacity trends.</p>
            </div>
          )}
        </div>

        <div className="admin-panel admin-attention-panel">
          <div className="admin-panel-head">
            <div>
              <h3>Needs Attention</h3>
              <p className="admin-panel-sub">Pending items to follow up on</p>
            </div>
          </div>

          <div className="admin-quick-list">
            <Link to="/admin/bookings" className="admin-quick-item">
              <span className="admin-quick-icon gold"><Clock size={18} /></span>
              <div className="admin-quick-body">
                <strong>{pending} pending {pending === 1 ? 'booking' : 'bookings'}</strong>
                <span>{confirmed} already confirmed</span>
              </div>
              <ArrowRight size={16} className="admin-quick-arrow" />
            </Link>

            <Link to="/admin/messages" className="admin-quick-item">
              <span className="admin-quick-icon blue"><Mail size={18} /></span>
              <div className="admin-quick-body">
                <strong>{unread} unread {unread === 1 ? 'message' : 'messages'}</strong>
                <span>From the contact form</span>
              </div>
              <ArrowRight size={16} className="admin-quick-arrow" />
            </Link>

            <Link to="/admin/events" className="admin-quick-item">
              <span className="admin-quick-icon green"><CheckCircle2 size={18} /></span>
              <div className="admin-quick-body">
                <strong>{topEvent ? topEvent.title : 'No events yet'}</strong>
                <span>
                  {topEvent ? `Top demand · ${topEvent.spotsPercent}% booked` : 'Create your first event'}
                </span>
              </div>
              <ArrowRight size={16} className="admin-quick-arrow" />
            </Link>
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <div>
            <h3>Recent Bookings</h3>
            <p className="admin-panel-sub">Latest 5 reservation requests</p>
          </div>
          <Link to="/admin/bookings" className="admin-panel-link">
            View all <ArrowRight size={14} />
          </Link>
        </div>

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
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 5).map((b) => {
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
                  </tr>
                );
              })}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="admin-empty compact">
                      <Ticket size={22} />
                      <p>No booking requests yet.</p>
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
