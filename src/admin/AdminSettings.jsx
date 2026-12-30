import { useState, useEffect } from 'react';
import { Building2, Share2, BarChart3, AlertTriangle, Check, Save } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminSettings() {
  const { settings, updateSettings, resetDemoData } = useAdmin();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => setForm(settings), [settings]);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    if (await updateSettings(form)) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="admin-topbar">
          <div>
            <div className="admin-eyebrow">Management</div>
            <h1>Site Settings</h1>
            <p className="admin-subtitle">Configure brand info, contact details, social links, and hero stats.</p>
          </div>
          <div className="admin-topbar-actions">
            {saved && (
              <span className="admin-saved-badge">
                <Check size={14} /> Saved
              </span>
            )}
            <button type="submit" className="admin-btn gold" disabled={saving}>
              <Save size={15} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="admin-settings-grid">
          <section className="admin-panel">
            <div className="admin-section-title">
              <span className="admin-quick-icon gold"><Building2 size={18} /></span>
              <div>
                <h3>Brand & Contact Details</h3>
                <p className="admin-panel-sub">Displayed on the Contact, Footer, and Support pages.</p>
              </div>
            </div>

            <div className="admin-form">
              <div className="form-row">
                <div><label>Brand Name</label><input name="brandName" value={form.brandName} onChange={handleChange} /></div>
                <div><label>Tagline</label><input name="tagline" value={form.tagline} onChange={handleChange} /></div>
              </div>
              <div className="form-row">
                <div><label>Email</label><input name="email" type="email" value={form.email} onChange={handleChange} /></div>
                <div><label>Phone Number</label><input name="phone" value={form.phone} onChange={handleChange} placeholder="+254 700 000 000" /></div>
              </div>
              <div className="form-row">
                <div>
                  <label>WhatsApp Number (digits only)</label>
                  <input name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="254700000000" />
                </div>
                <div>
                  <label>Available Hours</label>
                  <input name="availableHours" value={form.availableHours ?? ''} onChange={handleChange} placeholder="Mon–Sat, 8:00 AM – 6:00 PM EAT" />
                </div>
              </div>
              <div>
                <label>Location / Office (optional)</label>
                <input name="location" value={form.location ?? ''} onChange={handleChange} placeholder="Westlands, Nairobi, Kenya" />
              </div>
            </div>
          </section>

          <section className="admin-panel">
            <div className="admin-section-title">
              <span className="admin-quick-icon blue"><Share2 size={18} /></span>
              <div>
                <h3>Social Links</h3>
                <p className="admin-panel-sub">Leave any field blank to hide it from the Contact page.</p>
              </div>
            </div>

            <div className="admin-form">
              <div className="form-row">
                <div><label>Instagram URL</label><input name="instagram" value={form.instagram ?? ''} onChange={handleChange} placeholder="https://instagram.com/yourhandle" /></div>
                <div><label>Facebook URL</label><input name="facebook" value={form.facebook ?? ''} onChange={handleChange} placeholder="https://facebook.com/yourpage" /></div>
              </div>
              <div className="form-row">
                <div><label>TikTok URL</label><input name="tiktok" value={form.tiktok ?? ''} onChange={handleChange} placeholder="https://tiktok.com/@yourhandle" /></div>
                <div><label>X / Twitter URL</label><input name="xTwitter" value={form.xTwitter ?? ''} onChange={handleChange} placeholder="https://x.com/yourhandle" /></div>
              </div>
              <div className="form-row">
                <div><label>YouTube URL</label><input name="youtube" value={form.youtube ?? ''} onChange={handleChange} placeholder="https://youtube.com/@yourchannel" /></div>
                <div><label>LinkedIn URL</label><input name="linkedin" value={form.linkedin ?? ''} onChange={handleChange} placeholder="https://linkedin.com/company/yourpage" /></div>
              </div>
            </div>
          </section>
        </div>

        <section className="admin-panel">
          <div className="admin-section-title">
            <span className="admin-quick-icon green"><BarChart3 size={18} /></span>
            <div>
              <h3>Homepage Hero Stats</h3>
              <p className="admin-panel-sub">Four headline metrics featured in the homepage hero section.</p>
            </div>
          </div>

          <div className="admin-form admin-stats-inputs">
            <div><label>Stat 1</label><input name="heroStat1" value={form.heroStat1} onChange={handleChange} /></div>
            <div><label>Stat 2</label><input name="heroStat2" value={form.heroStat2} onChange={handleChange} /></div>
            <div><label>Stat 3</label><input name="heroStat3" value={form.heroStat3} onChange={handleChange} /></div>
            <div><label>Stat 4</label><input name="heroStat4" value={form.heroStat4} onChange={handleChange} /></div>
          </div>
        </section>
      </form>

      <section className="admin-panel admin-danger-panel">
        <div className="admin-danger-row">
          <div className="admin-section-title" style={{ marginBottom: 0 }}>
            <span className="admin-quick-icon red"><AlertTriangle size={18} /></span>
            <div>
              <h3>Danger Zone</h3>
              <p className="admin-panel-sub">
                Restore built-in events and default site settings. Existing bookings and messages are preserved.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="admin-btn danger"
            onClick={() => { if (window.confirm('Restore built-in events and site settings?')) resetDemoData(); }}
          >
            Restore Defaults
          </button>
        </div>
      </section>
    </>
  );
}
