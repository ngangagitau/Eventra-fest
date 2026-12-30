import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Search, Image as ImageIcon, Star, Upload, Layers } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const emptyPhotoForm = {
  eventId: '',
  title: '',
  caption: '',
  imageUrl: '',
  photographer: 'Eventra Media',
  featured: false,
  sortOrder: 0,
};

export default function AdminGallery() {
  const {
    events,
    galleryPhotos,
    galleryReady,
    addGalleryPhoto,
    addGalleryPhotosBulk,
    updateGalleryPhoto,
    deleteGalleryPhoto,
    uploadGalleryFile,
  } = useAdmin();

  const [eventFilter, setEventFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyPhotoForm);
  const [batchForm, setBatchForm] = useState({ eventId: '', photographer: 'Eventra Media', urls: '' });
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const eventMap = Object.fromEntries(events.map((ev) => [ev.id, ev]));

  const openAdd = () => {
    setEditingId(null);
    setUploadError('');
    setForm({
      ...emptyPhotoForm,
      eventId: eventFilter !== 'all' && eventFilter !== 'unassigned' ? eventFilter : (events[0]?.id || ''),
    });
    setModalOpen(true);
  };

  const openEdit = (photo) => {
    setEditingId(photo.id);
    setUploadError('');
    setForm({
      eventId: photo.eventId || '',
      title: photo.title || '',
      caption: photo.caption || '',
      imageUrl: photo.imageUrl || '',
      photographer: photo.photographer || '',
      featured: Boolean(photo.featured),
      sortOrder: photo.sortOrder ?? 0,
    });
    setModalOpen(true);
  };

  const openBatch = () => {
    setBatchForm({
      eventId: eventFilter !== 'all' && eventFilter !== 'unassigned' ? eventFilter : (events[0]?.id || ''),
      photographer: 'Eventra Media',
      urls: '',
    });
    setBatchModalOpen(true);
  };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    setUploadError('');
    setUploadProgress('');
    try {
      if (files.length === 1 || editingId) {
        const file = files[0];
        setUploadProgress(`Uploading ${file.name}...`);
        const publicUrl = await uploadGalleryFile(file);
        setForm((prev) => ({
          ...prev,
          imageUrl: publicUrl,
          title: prev.title || file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
        }));
      } else {
        const uploaded = [];
        for (let i = 0; i < files.length; i += 1) {
          const file = files[i];
          setUploadProgress(`Uploading ${i + 1} of ${files.length}...`);
          const publicUrl = await uploadGalleryFile(file);
          uploaded.push({
            eventId: form.eventId,
            title: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
            caption: form.caption || '',
            imageUrl: publicUrl,
            photographer: form.photographer || 'Eventra Media',
            featured: Boolean(form.featured),
            sortOrder: (Number(form.sortOrder) || 0) + i,
          });
        }
        setUploadProgress(`Saving ${uploaded.length} photos...`);
        const ok = await addGalleryPhotosBulk(uploaded);
        if (ok) setModalOpen(false);
      }
    } catch (err) {
      setUploadError(err?.message || 'File upload failed. Make sure the gallery storage migration is applied, or paste an image URL.');
    } finally {
      setUploading(false);
      setUploadProgress('');
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.imageUrl.trim()) return;
    setSaving(true);
    const ok = editingId
      ? await updateGalleryPhoto(editingId, form)
      : await addGalleryPhoto(form);
    setSaving(false);
    if (ok) setModalOpen(false);
  };

  const handleBatchSubmit = async (e) => {
    e.preventDefault();
    const urls = batchForm.urls
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter(Boolean);
    if (urls.length === 0) return;

    setSaving(true);
    const payload = urls.map((imageUrl, idx) => ({
      eventId: batchForm.eventId,
      title: '',
      caption: '',
      imageUrl,
      photographer: batchForm.photographer,
      featured: false,
      sortOrder: idx,
    }));
    const ok = await addGalleryPhotosBulk(payload);
    setSaving(false);
    if (ok) setBatchModalOpen(false);
  };

  const toggleFeatured = (photo) => {
    updateGalleryPhoto(photo.id, { ...photo, featured: !photo.featured });
  };

  const q = query.trim().toLowerCase();
  const filtered = galleryPhotos.filter((p) => {
    if (eventFilter === 'unassigned' && p.eventId) return false;
    if (eventFilter !== 'all' && eventFilter !== 'unassigned' && p.eventId !== eventFilter) return false;
    if (!q) return true;
    const evTitle = eventMap[p.eventId]?.title || '';
    return `${p.title} ${p.caption} ${p.photographer} ${evTitle}`.toLowerCase().includes(q);
  });

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow">Management</div>
          <h1>Event Photo Gallery</h1>
          <p className="admin-subtitle">
            Upload and organize {galleryPhotos.length} {galleryPhotos.length === 1 ? 'photo' : 'photos'} by event.
          </p>
        </div>
        <div className="admin-topbar-actions">
          <div className="admin-search">
            <Search size={16} />
            <input
              placeholder="Search photos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button type="button" className="admin-btn ghost" onClick={openBatch}>
            <Layers size={16} /> Batch Add URLs
          </button>
          <button type="button" className="admin-btn gold" onClick={openAdd}>
            <Plus size={16} /> Add Photo
          </button>
        </div>
      </div>

      {!galleryReady && (
        <div className="admin-panel" style={{ borderColor: 'rgba(245, 166, 35, 0.5)', background: 'rgba(245, 166, 35, 0.08)' }}>
          <strong>Database migration needed:</strong> The <code>gallery_photos</code> table is not yet in your live Supabase database. Apply <code>supabase/migrations/20261230133000_god_mode_and_gallery.sql</code> in your Supabase SQL Editor to persist gallery changes.
        </div>
      )}

      <div className="admin-panel" style={{ padding: '14px 18px', marginBottom: 20 }}>
        <div className="admin-filter-row">
          <label htmlFor="gallery-event-filter" style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
            Filter by Event:
          </label>
          <select
            id="gallery-event-filter"
            className="admin-select"
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
          >
            <option value="all">All Events ({galleryPhotos.length})</option>
            {events.map((ev) => {
              const count = galleryPhotos.filter((p) => p.eventId === ev.id).length;
              return (
                <option key={ev.id} value={ev.id}>
                  {ev.title} ({count})
                </option>
              );
            })}
            <option value="unassigned">General / Unassigned</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="admin-panel">
          <div className="admin-empty">
            <ImageIcon size={32} />
            <p>No photos match this filter yet. Click "Add Photo" to upload or link event photos.</p>
          </div>
        </div>
      ) : (
        <div className="admin-gallery-grid">
          {filtered.map((photo) => {
            const ev = eventMap[photo.eventId];
            return (
              <div className="admin-gallery-card" key={photo.id}>
                <div className="admin-gallery-thumb">
                  <img src={photo.imageUrl} alt={photo.title || ev?.title || 'Gallery photo'} />
                  <span className="admin-gallery-event-badge">
                    {ev ? ev.title : 'General'}
                  </span>
                  <button
                    type="button"
                    className={`admin-gallery-star${photo.featured ? ' active' : ''}`}
                    title={photo.featured ? 'Featured on Homepage' : 'Mark as Featured'}
                    onClick={() => toggleFeatured(photo)}
                  >
                    <Star size={14} fill={photo.featured ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="admin-gallery-body">
                  <div className="admin-person-name">{photo.title || 'Untitled Moment'}</div>
                  {photo.caption && <p className="admin-gallery-caption">{photo.caption}</p>}
                  <div className="admin-gallery-footer">
                    <span className="admin-muted" style={{ fontSize: 12 }}>
                      {photo.photographer || 'Eventra Media'}
                    </span>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="admin-icon-btn"
                        aria-label="Edit photo"
                        onClick={() => openEdit(photo)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn danger"
                        aria-label="Delete photo"
                        onClick={() => {
                          if (window.confirm('Delete this photo from the gallery?')) {
                            deleteGalleryPhoto(photo.id);
                          }
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="admin-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h2>{editingId ? 'Edit Gallery Photo' : 'Add Gallery Photo'}</h2>
              <button type="button" className="admin-icon-btn" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <form className="admin-form" onSubmit={handleSubmit}>
              <div>
                <label>Event</label>
                <select
                  value={form.eventId}
                  onChange={(e) => setForm((p) => ({ ...p, eventId: e.target.value }))}
                >
                  <option value="">General / Unassigned</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>{ev.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>{editingId ? 'Replace Photo File (optional)' : 'Upload Photo(s) from Device (select 1 or many)'}</label>
                <label className="admin-upload-box">
                  <Upload size={16} />
                  <span>
                    {uploading
                      ? (uploadProgress || 'Uploading to Supabase...')
                      : editingId
                        ? 'Choose image file from device'
                        : 'Select one or multiple photos to upload'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple={!editingId}
                    onChange={handleFileChange}
                    hidden
                    disabled={uploading}
                  />
                </label>
                {!editingId && (
                  <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 6 }}>
                    Tip: Selecting multiple photos uploads and saves all of them under the selected Event automatically.
                  </p>
                )}
                {uploadError && <p style={{ color: '#ff6b6b', fontSize: 12, marginTop: 6 }}>{uploadError}</p>}
              </div>

              <div>
                <label>Image URL *</label>
                <input
                  value={form.imageUrl}
                  onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))}
                  placeholder="https://images.unsplash.com/..."
                  required
                />
              </div>

              {form.imageUrl && (
                <div className="admin-preview-box">
                  <img src={form.imageUrl} alt="Preview" style={{ maxHeight: 160, borderRadius: 10, objectFit: 'cover', width: '100%' }} />
                </div>
              )}

              <div className="form-row">
                <div>
                  <label>Photo Title</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Diani Sunrise Stage"
                  />
                </div>
                <div>
                  <label>Photographer / Credit</label>
                  <input
                    value={form.photographer}
                    onChange={(e) => setForm((p) => ({ ...p, photographer: e.target.value }))}
                    placeholder="Eventra Media"
                  />
                </div>
              </div>

              <div>
                <label>Caption</label>
                <textarea
                  rows={2}
                  value={form.caption}
                  onChange={(e) => setForm((p) => ({ ...p, caption: e.target.value }))}
                  placeholder="Short story behind this moment..."
                />
              </div>

              <div className="form-row">
                <div>
                  <label>Sort Order</label>
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))}
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 8 }}>
                  <label className="god-toggle-row">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                    />
                    <span>Feature on Homepage</span>
                  </label>
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="admin-btn ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn gold" disabled={saving || uploading}>
                  {saving ? 'Saving...' : editingId ? 'Save Photo' : 'Add to Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {batchModalOpen && (
        <div className="admin-modal-backdrop" onClick={() => setBatchModalOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h2>Batch Add Event Photos</h2>
              <button type="button" className="admin-icon-btn" onClick={() => setBatchModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <form className="admin-form" onSubmit={handleBatchSubmit}>
              <div>
                <label>Assign All Photos to Event</label>
                <select
                  value={batchForm.eventId}
                  onChange={(e) => setBatchForm((p) => ({ ...p, eventId: e.target.value }))}
                >
                  <option value="">General / Unassigned</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>{ev.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Photographer / Credit</label>
                <input
                  value={batchForm.photographer}
                  onChange={(e) => setBatchForm((p) => ({ ...p, photographer: e.target.value }))}
                />
              </div>
              <div>
                <label>Image URLs (one per line)</label>
                <textarea
                  rows={6}
                  value={batchForm.urls}
                  onChange={(e) => setBatchForm((p) => ({ ...p, urls: e.target.value }))}
                  placeholder={'https://...\nhttps://...\nhttps://...'}
                  required
                />
              </div>
              <div className="admin-modal-actions">
                <button type="button" className="admin-btn ghost" onClick={() => setBatchModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn gold" disabled={saving}>
                  {saving ? 'Adding...' : 'Add All Photos'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
