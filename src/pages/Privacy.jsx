import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import SupportNav from '../components/SupportNav';
import Seo from '../components/Seo';

export default function Privacy() {
  const { settings } = useAdmin();

  return (
    <div className="page">
      <Seo
        title="Privacy Policy"
        description={`How ${settings.brandName} collects, uses, and protects your personal information.`}
      />
      <section>
        <div className="container support-wrap">
          <div className="section-head">
            <div className="section-label">Support</div>
            <h2>Privacy <span>Policy</span></h2>
            <p className="support-intro">
              How {settings.brandName} collects, uses, and protects your information when you browse experiences, request bookings, or contact our team.
            </p>
            <div className="support-updated">Last updated: December 2026</div>
          </div>

          <SupportNav />

          <div className="support-content">
            <article className="support-section">
              <h3>1. Information We Collect</h3>
              <p>We only collect information you choose to provide when interacting with our website:</p>
              <ul>
                <li><strong>Booking requests:</strong> Your full name, email address, selected experience, guest count, and booking status.</li>
                <li><strong>Contact inquiries:</strong> Your name, email address, subject/topic, and message contents.</li>
                <li><strong>Admin accounts:</strong> Authentication details for authorized {settings.brandName} administrators only.</li>
              </ul>
            </article>

            <article className="support-section">
              <h3>2. How We Use Your Information</h3>
              <ul>
                <li>To review, respond to, and manage your booking requests and event inquiries.</li>
                <li>To send confirmation details, itinerary updates, and important safety or schedule notices.</li>
                <li>To maintain, secure, and improve our experiences and website functionality.</li>
              </ul>
              <p>We do <strong>not</strong> sell or rent your personal information to third parties.</p>
            </article>

            <article className="support-section">
              <h3>3. Storage, Security & Service Providers</h3>
              <p>
                Submitted bookings and contact messages are stored securely using managed cloud database infrastructure (Supabase) with role-based access controls and row-level security so only authorized {settings.brandName} administrators can view or manage submissions.
              </p>
              <p>
                When coordinating confirmed experiences, we share only the minimum details necessary with trusted travel, venue, or hospitality partners required to fulfill your trip.
              </p>
            </article>

            <article className="support-section">
              <h3>4. Cookies & Local Storage</h3>
              <p>
                Our public site avoids invasive tracking cookies. Browser storage is used only where technically needed — for example, to maintain an authenticated session for administrators or to keep core site features working smoothly.
              </p>
            </article>

            <article className="support-section">
              <h3>5. Data Retention</h3>
              <p>
                We retain booking and inquiry records only as long as needed to support your event, respond to follow-ups, resolve disputes, or meet applicable legal and accounting obligations.
              </p>
            </article>

            <article className="support-section">
              <h3>6. Your Privacy Rights</h3>
              <p>
                Depending on your location, you may request access to, correction of, or deletion of the personal information we hold about you. To make a request, contact us at <a href={`mailto:${settings.email}`}>{settings.email}</a> and we will respond promptly.
              </p>
            </article>

            <article className="support-section">
              <h3>7. Policy Updates</h3>
              <p>
                We may update this Privacy Policy from time to time to reflect new experiences, tools, or legal requirements. Changes take effect when posted on this page with an updated revision date.
              </p>
            </article>
          </div>

          <div className="support-cta">
            <h3>Need a copy or deletion of your data?</h3>
            <p>Email our team at {settings.email} and we will handle your request.</p>
            <div className="support-cta-actions">
              <Link to="/contact" className="btn-gold">Contact Us →</Link>
              <Link to="/terms" className="btn-ghost">View Terms</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
