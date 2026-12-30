import { useEffect, useState } from 'react';
import {
  Crown,
  Palette,
  LayoutTemplate,
  FileText,
  Code2,
  Save,
  Check,
  RotateCcw,
  Plus,
  Trash2,
  ExternalLink,
  Eye,
  EyeOff,
  Megaphone,
  ShieldAlert,
} from 'lucide-react';
import { useAdmin, defaultSiteConfig } from '../context/AdminContext';

const THEME_PRESETS = [
  { name: 'Eventra Gold', accentColor: '#F5A623', accentBrightColor: '#FFD000', bgColor: '#0A0A0A', surfaceColor: '#141414' },
  { name: 'Electric Emerald', accentColor: '#10B981', accentBrightColor: '#34D399', bgColor: '#07110D', surfaceColor: '#0E1F18' },
  { name: 'Royal Crimson', accentColor: '#E11D48', accentBrightColor: '#FB7185', bgColor: '#0C070A', surfaceColor: '#170E13' },
  { name: 'Midnight Cyan', accentColor: '#06B6D4', accentBrightColor: '#22D3EE', bgColor: '#060B12', surfaceColor: '#0F172A' },
];

const PILLAR_ICONS = ['plane', 'calendar', 'users', 'palette', 'handshake'];

export default function AdminGodMode() {
  const { siteConfig, updateSiteConfig, resetSiteConfig } = useAdmin();
  const [form, setForm] = useState(siteConfig || defaultSiteConfig);
  const [tab, setTab] = useState('theme');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(siteConfig || defaultSiteConfig);
  }, [siteConfig]);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setField(name, type === 'checkbox' ? checked : type === 'number' ? Number(value) : value);
  };

  const applyPreset = (preset) => {
    setForm((prev) => ({
      ...prev,
      accentColor: preset.accentColor,
      accentBrightColor: preset.accentBrightColor,
      bgColor: preset.bgColor,
      surfaceColor: preset.surfaceColor,
    }));
  };

  const updatePillar = (index, key, value) => {
    const next = [...(form.pillars || [])];
    next[index] = { ...next[index], [key]: value };
    setField('pillars', next);
  };

  const addPillar = () => {
    setField('pillars', [
      ...(form.pillars || []),
      { title: 'New Pillar', desc: 'Describe this experience pillar.', icon: 'palette' },
    ]);
  };

  const removePillar = (index) => {
    setField('pillars', (form.pillars || []).filter((_, i) => i !== index));
  };

  const updateReel = (index, key, value) => {
    const next = [...(form.memoriesReels || [])];
    next[index] = { ...next[index], [key]: value };
    setField('memoriesReels', next);
  };

  const addReel = () => {
    setField('memoriesReels', [
      ...(form.memoriesReels || []),
      {
        img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80',
        quote: '“An unforgettable experience with Eventra Fest.”',
        name: 'Guest Name',
        role: 'Event Attendee',
        avatar: 'G',
      },
    ]);
  };

  const removeReel = (index) => {
    setField('memoriesReels', (form.memoriesReels || []).filter((_, i) => i !== index));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    if (await updateSiteConfig(form)) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all God Mode visual and content overrides back to defaults?')) return;
    setSaving(true);
    await resetSiteConfig();
    setSaving(false);
  };

  return (
    <form onSubmit={handleSave}>
      <div className="admin-topbar">
        <div>
          <div className="admin-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Crown size={13} /> God Mode Studio
          </div>
          <h1>Site Control Center</h1>
          <p className="admin-subtitle">
            Manipulate theme colors, hero copy, section visibility, banners, pillars, reels, and custom CSS live.
          </p>
        </div>
        <div className="admin-topbar-actions">
          {saved && (
            <span className="admin-saved-badge">
              <Check size={14} /> Published Live
            </span>
          )}
          <a href="/" target="_blank" rel="noreferrer" className="admin-btn ghost">
            <ExternalLink size={15} /> Preview Site
          </a>
          <button type="button" className="admin-btn ghost" onClick={handleReset} disabled={saving}>
            <RotateCcw size={15} /> Reset Defaults
          </button>
          <button type="submit" className="admin-btn gold" disabled={saving}>
            <Save size={15} /> {saving ? 'Publishing...' : 'Publish Changes'}
          </button>
        </div>
      </div>

      <div className="god-tabs" role="tablist">
        <button type="button" className={`god-tab${tab === 'theme' ? ' active' : ''}`} onClick={() => setTab('theme')}>
          <Palette size={16} /> Theme & Controls
        </button>
        <button type="button" className={`god-tab${tab === 'home' ? ' active' : ''}`} onClick={() => setTab('home')}>
          <LayoutTemplate size={16} /> Homepage & Copy
        </button>
        <button type="button" className={`god-tab${tab === 'pages' ? ' active' : ''}`} onClick={() => setTab('pages')}>
          <FileText size={16} /> Nav, Footer & Pages
        </button>
        <button type="button" className={`god-tab${tab === 'css' ? ' active' : ''}`} onClick={() => setTab('css')}>
          <Code2 size={16} /> Custom CSS
        </button>
      </div>

      {tab === 'theme' && (
        <div className="admin-settings-grid">
          <section className="admin-panel">
            <div className="admin-section-title">
              <span className="admin-quick-icon gold"><Palette size={18} /></span>
              <div>
                <h3>Colors & Brand Visuals</h3>
                <p className="admin-panel-sub">Instant site-wide palette & hero imagery.</p>
              </div>
            </div>

            <div className="god-presets">
              {THEME_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  className="god-preset-btn"
                  onClick={() => applyPreset(p)}
                >
                  <span className="god-preset-swatch" style={{ background: p.accentColor }} />
                  {p.name}
                </button>
              ))}
            </div>

            <div className="admin-form" style={{ marginTop: 16 }}>
              <div className="form-row">
                <div>
                  <label>Primary Accent Color</label>
                  <div className="god-color-input">
                    <input type="color" name="accentColor" value={form.accentColor} onChange={handleChange} />
                    <input name="accentColor" value={form.accentColor} onChange={handleChange} />
                  </div>
                </div>
                <div>
                  <label>Bright Accent Color</label>
                  <div className="god-color-input">
                    <input type="color" name="accentBrightColor" value={form.accentBrightColor} onChange={handleChange} />
                    <input name="accentBrightColor" value={form.accentBrightColor} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div>
                  <label>Background Color</label>
                  <div className="god-color-input">
                    <input type="color" name="bgColor" value={form.bgColor} onChange={handleChange} />
                    <input name="bgColor" value={form.bgColor} onChange={handleChange} />
                  </div>
                </div>
                <div>
                  <label>Card / Surface Color</label>
                  <div className="god-color-input">
                    <input type="color" name="surfaceColor" value={form.surfaceColor} onChange={handleChange} />
                    <input name="surfaceColor" value={form.surfaceColor} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div>
                <label>Site Logo URL</label>
                <input name="logoUrl" value={form.logoUrl} onChange={handleChange} placeholder="/logo.jpeg" />
              </div>
              <div>
                <label>Hero Background Image URL</label>
                <input name="heroBgImage" value={form.heroBgImage} onChange={handleChange} placeholder="https://..." />
              </div>
            </div>
          </section>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <section className="admin-panel">
              <div className="admin-section-title">
                <span className="admin-quick-icon blue"><Megaphone size={18} /></span>
                <div>
                  <h3>Top Announcement Banner</h3>
                  <p className="admin-panel-sub">Display a clickable promo bar above the navbar.</p>
                </div>
              </div>
              <div className="admin-form">
                <label className="god-toggle-row">
                  <input type="checkbox" name="announcementEnabled" checked={Boolean(form.announcementEnabled)} onChange={handleChange} />
                  <span>Enable Announcement Banner</span>
                </label>
                <div>
                  <label>Banner Message</label>
                  <input name="announcementText" value={form.announcementText} onChange={handleChange} />
                </div>
                <div>
                  <label>Banner Link (path or URL)</label>
                  <input name="announcementLink" value={form.announcementLink} onChange={handleChange} placeholder="/experiences" />
                </div>
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-section-title">
                <span className="admin-quick-icon green">
                  {form.showFeaturedEvents ? <Eye size={18} /> : <EyeOff size={18} />}
                </span>
                <div>
                  <h3>Homepage Section Visibility</h3>
                  <p className="admin-panel-sub">Toggle sections on or off without touching code.</p>
                </div>
              </div>
              <div className="god-toggles-grid">
                <label className="god-toggle-row">
                  <input type="checkbox" name="showHeroStats" checked={Boolean(form.showHeroStats)} onChange={handleChange} />
                  <span>Hero Stats Row</span>
                </label>
                <label className="god-toggle-row">
                  <input type="checkbox" name="showFeaturedEvents" checked={Boolean(form.showFeaturedEvents)} onChange={handleChange} />
                  <span>Featured Experiences</span>
                </label>
                <label className="god-toggle-row">
                  <input type="checkbox" name="showPillars" checked={Boolean(form.showPillars)} onChange={handleChange} />
                  <span>Five Pillars Section</span>
                </label>
                <label className="god-toggle-row">
                  <input type="checkbox" name="showGalleryPreview" checked={Boolean(form.showGalleryPreview)} onChange={handleChange} />
                  <span>Event Gallery Preview</span>
                </label>
                <label className="god-toggle-row">
                  <input type="checkbox" name="showCtaBand" checked={Boolean(form.showCtaBand)} onChange={handleChange} />
                  <span>Bottom CTA Band</span>
                </label>
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-section-title">
                <span className="admin-quick-icon red"><ShieldAlert size={18} /></span>
                <div>
                  <h3>Maintenance / Coming Soon Mode</h3>
                  <p className="admin-panel-sub">Pause public pages while keeping /admin open.</p>
                </div>
              </div>
              <div className="admin-form">
                <label className="god-toggle-row">
                  <input type="checkbox" name="maintenanceMode" checked={Boolean(form.maintenanceMode)} onChange={handleChange} />
                  <span>Enable Maintenance Mode on Public Site</span>
                </label>
                <div>
                  <label>Maintenance Headline</label>
                  <input name="maintenanceTitle" value={form.maintenanceTitle} onChange={handleChange} />
                </div>
                <div>
                  <label>Maintenance Message</label>
                  <textarea rows={2} name="maintenanceMessage" value={form.maintenanceMessage} onChange={handleChange} />
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {tab === 'home' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="admin-panel">
            <div className="admin-section-title">
              <div>
                <h3>Hero Section Copy & CTAs</h3>
                <p className="admin-panel-sub">Control every headline, button, and stat label on the homepage hero.</p>
              </div>
            </div>
            <div className="admin-form">
              <div>
                <label>Hero Badge</label>
                <input name="heroBadge" value={form.heroBadge} onChange={handleChange} />
              </div>
              <div className="form-row">
                <div><label>Headline Line 1</label><input name="heroTitleLine1" value={form.heroTitleLine1} onChange={handleChange} /></div>
                <div><label>Highlighted Word (in Line 1)</label><input name="heroTitleHighlight" value={form.heroTitleHighlight} onChange={handleChange} /></div>
              </div>
              <div>
                <label>Headline Line 2</label>
                <input name="heroTitleLine2" value={form.heroTitleLine2} onChange={handleChange} />
              </div>
              <div>
                <label>Hero Subtitle</label>
                <textarea rows={2} name="heroSubtitle" value={form.heroSubtitle} onChange={handleChange} />
              </div>
              <div className="form-row">
                <div><label>Primary CTA Label</label><input name="heroCtaPrimaryLabel" value={form.heroCtaPrimaryLabel} onChange={handleChange} /></div>
                <div><label>Primary CTA Link</label><input name="heroCtaPrimaryLink" value={form.heroCtaPrimaryLink} onChange={handleChange} /></div>
              </div>
              <div className="form-row">
                <div><label>Secondary CTA Label</label><input name="heroCtaSecondaryLabel" value={form.heroCtaSecondaryLabel} onChange={handleChange} /></div>
                <div><label>Secondary CTA Link</label><input name="heroCtaSecondaryLink" value={form.heroCtaSecondaryLink} onChange={handleChange} /></div>
              </div>
              <div className="admin-stats-inputs">
                <div><label>Stat 1 Label</label><input name="heroStat1Label" value={form.heroStat1Label} onChange={handleChange} /></div>
                <div><label>Stat 2 Label</label><input name="heroStat2Label" value={form.heroStat2Label} onChange={handleChange} /></div>
                <div><label>Stat 3 Label</label><input name="heroStat3Label" value={form.heroStat3Label} onChange={handleChange} /></div>
                <div><label>Stat 4 Label</label><input name="heroStat4Label" value={form.heroStat4Label} onChange={handleChange} /></div>
              </div>
            </div>
          </section>

          <div className="admin-settings-grid">
            <section className="admin-panel">
              <h3>Featured Experiences & Gallery Preview</h3>
              <div className="admin-form" style={{ marginTop: 14 }}>
                <div className="form-row">
                  <div><label>Featured Eyebrow</label><input name="featuredEyebrow" value={form.featuredEyebrow} onChange={handleChange} /></div>
                  <div><label>Featured Title</label><input name="featuredTitle" value={form.featuredTitle} onChange={handleChange} /></div>
                </div>
                <div>
                  <label>Number of Featured Events on Home</label>
                  <input type="number" min="1" max="12" name="featuredCount" value={form.featuredCount} onChange={handleChange} />
                </div>
                <div className="form-row">
                  <div><label>Gallery Preview Eyebrow</label><input name="galleryPreviewEyebrow" value={form.galleryPreviewEyebrow} onChange={handleChange} /></div>
                  <div><label>Gallery Preview Title</label><input name="galleryPreviewTitle" value={form.galleryPreviewTitle} onChange={handleChange} /></div>
                </div>
              </div>
            </section>

            <section className="admin-panel">
              <h3>Bottom CTA Band</h3>
              <div className="admin-form" style={{ marginTop: 14 }}>
                <div className="form-row">
                  <div><label>CTA Eyebrow</label><input name="ctaEyebrow" value={form.ctaEyebrow} onChange={handleChange} /></div>
                  <div><label>CTA Title</label><input name="ctaTitle" value={form.ctaTitle} onChange={handleChange} /></div>
                </div>
                <div><label>CTA Subtitle</label><textarea rows={2} name="ctaSubtitle" value={form.ctaSubtitle} onChange={handleChange} /></div>
                <div className="form-row">
                  <div><label>Primary Button</label><input name="ctaPrimaryLabel" value={form.ctaPrimaryLabel} onChange={handleChange} /></div>
                  <div><label>Primary Link</label><input name="ctaPrimaryLink" value={form.ctaPrimaryLink} onChange={handleChange} /></div>
                </div>
                <div className="form-row">
                  <div><label>Secondary Button</label><input name="ctaSecondaryLabel" value={form.ctaSecondaryLabel} onChange={handleChange} /></div>
                  <div><label>Secondary Link</label><input name="ctaSecondaryLink" value={form.ctaSecondaryLink} onChange={handleChange} /></div>
                </div>
              </div>
            </section>
          </div>

          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <h3>Experience Pillars</h3>
                <p className="admin-panel-sub">Shown on Home & Why Us pages.</p>
              </div>
              <button type="button" className="admin-btn ghost" onClick={addPillar}>
                <Plus size={15} /> Add Pillar
              </button>
            </div>
            <div className="admin-form" style={{ marginBottom: 16 }}>
              <div className="form-row">
                <div><label>Section Eyebrow</label><input name="pillarsEyebrow" value={form.pillarsEyebrow} onChange={handleChange} /></div>
                <div><label>Section Title</label><input name="pillarsTitle" value={form.pillarsTitle} onChange={handleChange} /></div>
              </div>
            </div>
            <div className="god-items-list">
              {(form.pillars || []).map((pillar, i) => (
                <div className="god-item-card" key={i}>
                  <div className="form-row">
                    <div>
                      <label>Title</label>
                      <input value={pillar.title} onChange={(e) => updatePillar(i, 'title', e.target.value)} />
                    </div>
                    <div>
                      <label>Icon</label>
                      <select value={pillar.icon} onChange={(e) => updatePillar(i, 'icon', e.target.value)}>
                        {PILLAR_ICONS.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <label>Description</label>
                    <input value={pillar.desc} onChange={(e) => updatePillar(i, 'desc', e.target.value)} />
                  </div>
                  <button type="button" className="admin-btn danger" style={{ marginTop: 10 }} onClick={() => removePillar(i)}>
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'pages' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="admin-settings-grid">
            <section className="admin-panel">
              <h3>Navbar & Footer</h3>
              <div className="admin-form" style={{ marginTop: 14 }}>
                <div className="form-row">
                  <div><label>Navbar CTA Label</label><input name="navCtaLabel" value={form.navCtaLabel} onChange={handleChange} /></div>
                  <div><label>Navbar CTA Link</label><input name="navCtaLink" value={form.navCtaLink} onChange={handleChange} /></div>
                </div>
                <div><label>Footer Description</label><textarea rows={2} name="footerDescription" value={form.footerDescription} onChange={handleChange} /></div>
                <div><label>Footer Copyright Line</label><input name="footerCopyright" value={form.footerCopyright} onChange={handleChange} /></div>
              </div>
            </section>

            <section className="admin-panel">
              <h3>About / Why Us Page</h3>
              <div className="admin-form" style={{ marginTop: 14 }}>
                <div className="form-row">
                  <div><label>About Eyebrow</label><input name="aboutEyebrow" value={form.aboutEyebrow} onChange={handleChange} /></div>
                  <div><label>About Title</label><input name="aboutTitle" value={form.aboutTitle} onChange={handleChange} /></div>
                </div>
                <div><label>About Story Paragraph</label><textarea rows={4} name="aboutDescription" value={form.aboutDescription} onChange={handleChange} /></div>
              </div>
            </section>
          </div>

          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <h3>Memories Reels / Testimonials</h3>
                <p className="admin-panel-sub">Manage story cards featured on the Memories page.</p>
              </div>
              <button type="button" className="admin-btn ghost" onClick={addReel}>
                <Plus size={15} /> Add Story Card
              </button>
            </div>
            <div className="god-items-list">
              {(form.memoriesReels || []).map((reel, i) => (
                <div className="god-item-card" key={i}>
                  <div className="form-row">
                    <div><label>Name</label><input value={reel.name} onChange={(e) => updateReel(i, 'name', e.target.value)} /></div>
                    <div><label>Role / Event</label><input value={reel.role} onChange={(e) => updateReel(i, 'role', e.target.value)} /></div>
                  </div>
                  <div className="form-row" style={{ marginTop: 10 }}>
                    <div><label>Avatar Initial</label><input value={reel.avatar} onChange={(e) => updateReel(i, 'avatar', e.target.value)} /></div>
                    <div><label>Image URL</label><input value={reel.img} onChange={(e) => updateReel(i, 'img', e.target.value)} /></div>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <label>Quote</label>
                    <textarea rows={2} value={reel.quote} onChange={(e) => updateReel(i, 'quote', e.target.value)} />
                  </div>
                  <button type="button" className="admin-btn danger" style={{ marginTop: 10 }} onClick={() => removeReel(i)}>
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'css' && (
        <section className="admin-panel">
          <div className="admin-section-title">
            <span className="admin-quick-icon gold"><Code2 size={18} /></span>
            <div>
              <h3>Custom CSS Override (God Mode)</h3>
              <p className="admin-panel-sub">
                Inject custom CSS rules directly onto the public website for full layout and styling control.
              </p>
            </div>
          </div>
          <div className="admin-form">
            <textarea
              name="customCss"
              rows={14}
              value={form.customCss || ''}
              onChange={handleChange}
              placeholder={`/* Example:\n.hero h1 { letter-spacing: -1px; }\n.bento-card { border-radius: 28px; }\n*/`}
              style={{ fontFamily: 'monospace', fontSize: 13 }}
            />
          </div>
        </section>
      )}
    </form>
  );
}
