import { useState } from 'react';
import { Search, Mail, Check, Trash2, Reply } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const initials = (name) =>
  (name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

const tabs = ['All', 'Unread', 'Read'];

export default function AdminMessages() {
  const { messages, markMessageRead, deleteMessage } = useAdmin();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const unreadCount = messages.filter((m) => !m.read).length;
  const readCount = messages.length - unreadCount;

  const countFor = (tab) => {
    if (tab === 'Unread') return unreadCount;
    if (tab === 'Read') return readCount;
    return messages.length;
  };

  const q = query.trim().toLowerCase();
  const filtered = messages.filter((m) => {
    const matchesTab = filter === 'All' || (filter === 'Unread' ? !m.read : m.read);
    const haystack = `${m.name} ${m.email} ${m.subject} ${m.body}`.toLowerCase();
    return matchesTab && (!q || haystack.includes(q));
  });

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow">Management</div>
          <h1>Messages & Inquiries</h1>
          <p className="admin-subtitle">
            {unreadCount > 0 ? `${unreadCount} unread ${unreadCount === 1 ? 'inquiry' : 'inquiries'} waiting for a reply.` : 'All caught up — no unread messages.'}
          </p>
        </div>
        <div className="admin-search">
          <Search size={16} />
          <input
            placeholder="Search messages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-filter-row" role="tablist" aria-label="Filter messages">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={filter === tab}
            className={`admin-filter-pill${filter === tab ? ' active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
            <span className="admin-filter-count">{countFor(tab)}</span>
          </button>
        ))}
      </div>

      <div className="admin-message-list">
        {filtered.map((m) => (
          <article key={m.id} className={`admin-message-card${m.read ? '' : ' unread'}`}>
            <div className="admin-message-head">
              <div className="admin-person">
                <span className="admin-avatar">{initials(m.name)}</span>
                <div>
                  <div className="admin-person-name">
                    {!m.read && <span className="admin-unread-dot" aria-label="Unread" />}
                    {m.name}
                  </div>
                  <div className="admin-person-sub">{m.email}</div>
                </div>
              </div>
              <div className="admin-message-meta">
                <span className="admin-date">{m.date}</span>
                <div className="admin-row-actions">
                  <a
                    className="admin-btn"
                    href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                  >
                    <Reply size={14} /> Reply
                  </a>
                  {!m.read && (
                    <button
                      type="button"
                      className="admin-btn success"
                      onClick={() => markMessageRead(m.id)}
                    >
                      <Check size={14} /> Mark Read
                    </button>
                  )}
                  <button
                    type="button"
                    className="admin-icon-btn danger"
                    aria-label="Delete message"
                    title="Delete message"
                    onClick={() => { if (window.confirm(`Delete message from "${m.name}"?`)) deleteMessage(m.id); }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className="admin-message-subject">{m.subject}</div>
            <p className="admin-message-body">{m.body}</p>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="admin-panel">
            <div className="admin-empty">
              <Mail size={28} />
              <p>{query ? 'No messages match your search.' : 'No messages in this view.'}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
