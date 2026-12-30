import { useState } from 'react';
import { Mail, Phone, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import Seo from '../components/Seo';

const safeHttpUrl = (value) => {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) return `https://${trimmed}`;
  return '';
};

const whatsappUrl = (value) => {
  const digits = (value || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
};

const telHref = (value) => {
  const cleaned = (value || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
};

const SocialIcon = ({ name }) => {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'whatsapp') return <MessageCircle size={18} />;
  if (name === 'instagram') {
    return (
      <svg {...common}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (name === 'facebook') {
    return (
      <svg {...common}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (name === 'tiktok') {
    return (
      <svg {...common}>
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    );
  }
  if (name === 'x') {
    return (
      <svg {...common}>
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </svg>
    );
  }
  if (name === 'youtube') {
    return (
      <svg {...common}>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
};

export default function Contact() {
  const { addMessage, events, settings } = useAdmin();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '' });

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    if (await addMessage(form)) setSent(true);
    setSubmitting(false);
  };

  const waHref = whatsappUrl(settings.whatsapp);
  const phoneLink = telHref(settings.phone);

  const socialLinks = [
    { key: 'whatsapp', label: 'WhatsApp', href: waHref },
    { key: 'instagram', label: 'Instagram', href: safeHttpUrl(settings.instagram) },
    { key: 'facebook', label: 'Facebook', href: safeHttpUrl(settings.facebook) },
    { key: 'tiktok', label: 'TikTok', href: safeHttpUrl(settings.tiktok) },
    { key: 'x', label: 'X / Twitter', href: safeHttpUrl(settings.xTwitter) },
    { key: 'youtube', label: 'YouTube', href: safeHttpUrl(settings.youtube) },
    { key: 'linkedin', label: 'LinkedIn', href: safeHttpUrl(settings.linkedin) },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="page">
      <Seo
        title="Contact & Bookings"
        description={`Reach ${settings.brandName} for event bookings, group trips, partnerships, and inquiries in Kenya.`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${settings.brandName}`,
          email: settings.email,
          telephone: settings.phone,
        }}
      />
      <section>
        <div className="container">
          <div className="section-head">
            <div className="section-label">Get In Touch</div>
            <h2>Let’s Create Your <span>Memory</span></h2>
            <p className="support-intro">
              Reach out directly using the details below or send us an inquiry and our team will reply within 24 hours.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="detail-panel">
                <h3>Contact Details</h3>
                <div className="contact-detail-list">
                  {settings.email && (
                    <a className="contact-detail-item" href={`mailto:${settings.email}`}>
                      <span className="contact-detail-icon"><Mail size={18} /></span>
                      <div>
                        <div className="contact-detail-label">Email</div>
                        <div className="contact-detail-value">{settings.email}</div>
                      </div>
                    </a>
                  )}

                  {settings.phone && (
                    <a className="contact-detail-item" href={phoneLink || undefined}>
                      <span className="contact-detail-icon"><Phone size={18} /></span>
                      <div>
                        <div className="contact-detail-label">Phone</div>
                        <div className="contact-detail-value">{settings.phone}</div>
                      </div>
                    </a>
                  )}

                  {waHref && (
                    <a className="contact-detail-item" href={waHref} target="_blank" rel="noopener noreferrer">
                      <span className="contact-detail-icon"><MessageCircle size={18} /></span>
                      <div>
                        <div className="contact-detail-label">WhatsApp</div>
                        <div className="contact-detail-value">+{settings.whatsapp.replace(/\D/g, '')}</div>
                      </div>
                    </a>
                  )}

                  {settings.availableHours && (
                    <div className="contact-detail-item">
                      <span className="contact-detail-icon"><Clock size={18} /></span>
                      <div>
                        <div className="contact-detail-label">Available Time</div>
                        <div className="contact-detail-value">{settings.availableHours}</div>
                      </div>
                    </div>
                  )}

                  {settings.location && (
                    <div className="contact-detail-item">
                      <span className="contact-detail-icon"><MapPin size={18} /></span>
                      <div>
                        <div className="contact-detail-label">Location</div>
                        <div className="contact-detail-value">{settings.location}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="detail-panel">
                  <h3>Follow & Connect</h3>
                  <div className="social-links-grid">
                    {socialLinks.map((social) => (
                      <a
                        key={social.key}
                        className="social-link-btn"
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <SocialIcon name={social.key} />
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="detail-panel">
              {sent ? (
                <div style={{ textAlign: 'center', padding: '50px 16px' }}>
                  <h3>Thank you! 🎉</h3>
                  <p>Our team will reach out within 24 hours at {form.email}.</p>
                </div>
              ) : (
                <>
                  <h3>Send an Inquiry</h3>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
                    <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
                    <select name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="" disabled>Select an experience or topic</option>
                      {events.map((ev) => (
                        <option key={ev.id} value={ev.title}>{ev.title}</option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Partnership">Partnership</option>
                    </select>
                    <textarea
                      name="body"
                      rows="5"
                      placeholder="Tell us about your dream experience..."
                      value={form.body}
                      onChange={handleChange}
                      required
                    />
                    <button type="submit" className="btn-gold" style={{ justifyContent: 'center' }} disabled={submitting}>
                      {submitting ? 'Sending...' : 'Send Inquiry →'}
                    </button>
                    <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', margin: 0 }}>
                      Or email us directly at {settings.email}
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
