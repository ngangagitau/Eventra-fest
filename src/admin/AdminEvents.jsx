import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Search, Calendar, MapPin, Upload } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const emptyForm = {
  title: '',
  location: '',
  dates: '',
  category: 'travel',
  tags: '',
  spotsPercent: 20,
  spotsLeft: 20,
  price: 'KES 25,000',
  image: '',
  description: '',
  size: 'normal',
};

export default function AdminEvents() {
  const { events, addEvent, updateEvent, deleteEvent, uploadGalleryFile } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const openAdd = () => {
    setEditingId(null);
    setUploadError('');
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (ev) => {
    setEditingId(ev.id);
    setUploadError('');
    setForm({
      ...ev,
      tags: Array.isArray(ev.tags) ? ev.tags.join(', ') : '',
      category: Array.isArray(ev.category) ? ev.category.join(', ') : '',
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const publicUrl = await uploadGalleryFile(file);
      setForm((prev) => ({ ...prev, image: publicUrl }));
    } catch (err) {
      setUploadError(err?.message || 'Photo upload failed. Make sure the gallery storage bucket exists, or paste an Image URL.');
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: ['spotsPercent', 'spotsLeft'].includes(name) ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      category: form.category.split(',').map((c) => c.trim()).filter(Boolean),
    };
    const saved = editingId
      ? await updateEvent(editingId, payload)
      : await addEvent(payload);
    setSaving(false);
    if (saved) setModalOpen(false);
  };

  const q = query.trim().toLowerCase();
  const filtered = q
    ? events.filter((ev) =>
        `${ev.title} ${ev.location} ${ev.dates} ${(ev.tags || []).join(' ')}`
          .toLowerCase()
          .includes(q)
      )
    : events;

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow">Management</div>
          <h1>Events Manager</h1>
          <p className="admin-subtitle">{events.length} curated {events.length === 1 ? 'experience' : 'experiences'} published on your site.</p>
        </div>
        <div className="admin-topbar-actions">
          <div className="admin-search">
            <Search size={16} />
            <input
              placeholder="Search events..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button type="button" className="admin-btn gold" onClick={openAdd}>
            <Plus size={16} /> Add Event
          </button>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Experience</th>
                <th>Location</th>
                <th>Dates</th>
                <th>Price</th>
                <th>Capacity</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ev) => (
                <tr key={ev.id}>
                  <td>
                    <div className="admin-event-cell">
                      <img
                        src={ev.image}
                        alt=""
                        className="admin-event-thumb"
                        onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                      />
                      <div>
                        <div className="admin-person-name">{ev.title}</div>
                        <div className="admin-tag-row">
                          {(ev.tags || []).slice(0, 2).map((tag) => (
                            <span className="admin-mini-tag" key={tag}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="admin-inline-meta"><MapPin size={13} /> {ev.location}</span>
                  </td>
                  <td className="admin-muted">{ev.dates}</td>
                  <td><strong className="admin-price">{ev.price}</strong></td>
                  <td>
                    <div className="admin-capacity">
                      <div className="admin-capacity-bar">
                        <span style={{ width: `${Math.min(100, Math.max(0, ev.spotsPercent || 0))}%` }} />
                      </div>
                      <span className="admin-capacity-label">{ev.spotsPercent}% · {ev.spotsLeft} left</span>
                    </div>
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="admin-icon-btn"
                        aria-label={`Edit ${ev.title}`}
                        title="Edit event"
                        onClick={() => openEdit(ev)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn danger"
                        aria-label={`Delete ${ev.title}`}
                        title="Delete event"
                        onClick={() => { if (window.confirm(`Delete "${ev.title}"?`)) deleteEvent(ev.id); }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="admin-empty compact">
                      <Calendar size={24} />
                      <p>{query ? 'No events match your search.' : 'No events yet. Click "Add Event" to create one.'}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <div>
                <h3>{editingId ? 'Edit Event' : 'Add New Event'}</h3>
                <p className="admin-panel-sub">Changes reflect immediately on the public Experiences page.</p>
              </div>
              <button
                type="button"
                className="admin-icon-btn"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
              <div>
                <label>Title</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Sunrise Beach Festival — Diani" required />
              </div>
              <div className="form-row">
                <div><label>Location</label><input name="location" value={form.location} onChange={handleChange} placeholder="Diani Beach, Kwale" required /></div>
                <div><label>Dates</label><input name="dates" value={form.dates} onChange={handleChange} placeholder="Aug 14–18, 2026" required /></div>
              </div>
              <div className="form-row">
                <div><label>Price (KES)</label><input name="price" value={form.price} onChange={handleChange} placeholder="KES 45,000" required /></div>
                <div>
                  <label>Layout Size</label>
                  <select name="size" value={form.size} onChange={handleChange}>
                    <option value="normal">Normal</option>
                    <option value="wide">Wide</option>
                    <option value="tall">Tall</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div><label>Spots % Booked</label><input type="number" min="0" max="100" name="spotsPercent" value={form.spotsPercent} onChange={handleChange} /></div>
                <div><label>Spots Left</label><input type="number" min="0" name="spotsLeft" value={form.spotsLeft} onChange={handleChange} /></div>
              </div>
              <div>
                <label>Categories (comma separated: travel, events, tours, experiences, networking)</label>
                <input name="category" value={form.category} onChange={handleChange} />
              </div>
              <div>
                <label>Tags (comma separated)</label>
                <input name="tags" value={form.tags} onChange={handleChange} placeholder="Mega Event, Music & Culture" />
              </div>
              <div>
                <label>Event Cover Photo (Upload or URL)</label>
                <label className="admin-upload-box" style={{ marginBottom: 10 }}>
                  <Upload size={16} />
                  <span>{uploading ? 'Uploading photo...' : 'Upload photo from device'}</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} hidden disabled={uploading} />
                </label>
                {uploadError && <p style={{ color: '#ff6b6b', fontSize: 12, marginBottom: 8 }}>{uploadError}</p>}
                <input name="image" value={form.image} onChange={handleChange} placeholder="Or paste Image URL: https://..." required />
                {form.image && (
                  <div className="admin-image-preview">
                    <img src={form.image} alt="Event preview" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                )}
              </div>
              <div>
                <label>Description</label>
                <textarea rows="3" name="description" value={form.description} onChange={handleChange} required />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="admin-btn" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-gold admin-submit-btn" disabled={saving || uploading}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
