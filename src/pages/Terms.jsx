import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import SupportNav from '../components/SupportNav';
import Seo from '../components/Seo';

export default function Terms() {
  const { settings } = useAdmin();

  return (
    <div className="page">
      <Seo
        title="Terms of Service"
        description={`Terms of Service for using the ${settings.brandName} website and booking experiences.`}
      />
      <section>
        <div className="container support-wrap">
          <div className="section-head">
            <div className="section-label">Support</div>
            <h2>Terms of <span>Service</span></h2>
            <p className="support-intro">
              Please review these terms before using the {settings.brandName} website or submitting a booking request.
            </p>
            <div className="support-updated">Last updated: December 2026</div>
          </div>

          <SupportNav />

          <div className="support-content">
            <article className="support-section">
              <h3>1. Acceptance of Terms</h3>
              <p>
                By accessing or using the {settings.brandName} website, submitting an inquiry, or requesting a reservation, you agree to be bound by these Terms of Service along with our <Link to="/booking-policy">Booking Policy</Link> and <Link to="/privacy">Privacy Policy</Link>.
              </p>
            </article>

            <article className="support-section">
              <h3>2. Experience Listings & Booking Requests</h3>
              <p>
                We make every effort to keep dates, locations, descriptions, capacity indicators, and pricing accurate. However, experience details remain subject to update prior to written confirmation. Submitting a booking request does not form a binding contract until confirmed by {settings.brandName}.
              </p>
            </article>

            <article className="support-section">
              <h3>3. Participant Conduct & Safety</h3>
              <p>
                Our community is built on respect, safety, and shared memories. All attendees agree to:
              </p>
              <ul>
                <li>Follow instructions from event leaders, certified guides, and local venue staff.</li>
                <li>Respect local laws, cultural customs, fellow travelers, and natural environments.</li>
                <li>Avoid disruptive, unlawful, or unsafe behavior. We reserve the right to remove participants who jeopardize safety or group enjoyment without refund.</li>
              </ul>
            </article>

            <article className="support-section">
              <h3>4. Travel Documents, Health & Insurance</h3>
              <p>
                Participants are solely responsible for carrying valid identification (Kenyan National ID or passport), any required visas for cross-border or visiting guests, vaccinations, and adequate travel, medical, and cancellation insurance suitable for the destination and activity level of the chosen experience.
              </p>
            </article>

            <article className="support-section">
              <h3>5. Intellectual Property & Event Media</h3>
              <p>
                All brand elements, designs, text, and curated media on this site belong to {settings.brandName} or its licensors and may not be reused commercially without written permission. Photography and video captured during public {settings.brandName} events may be featured in our galleries and promotional channels unless you notify our on-site team before participating.
              </p>
            </article>

            <article className="support-section">
              <h3>6. Third-Party Services & Limitation of Liability</h3>
              <p>
                Certain experiences incorporate transportation, accommodation, excursions, or venues operated by independent third parties. To the fullest extent permitted by law, {settings.brandName} is not liable for indirect or consequential losses, personal travel delays, or acts outside our reasonable control, including weather, natural events, or carrier disruptions.
              </p>
            </article>

            <article className="support-section">
              <h3>7. Updates & Contact</h3>
              <p>
                We may revise these Terms of Service as our offerings grow. Continued use of the website after updates are posted indicates acceptance of the revised terms. If you have questions, reach us at <a href={`mailto:${settings.email}`}>{settings.email}</a> or {settings.phone}.
              </p>
            </article>
          </div>

          <div className="support-cta">
            <h3>Have questions about these terms?</h3>
            <p>Our team is available at {settings.email} for clarifications before you book.</p>
            <div className="support-cta-actions">
              <Link to="/contact" className="btn-gold">Get In Touch →</Link>
              <Link to="/booking-policy" className="btn-ghost">Booking Policy</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
