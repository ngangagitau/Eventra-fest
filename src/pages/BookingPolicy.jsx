import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import SupportNav from '../components/SupportNav';
import Seo from '../components/Seo';

export default function BookingPolicy() {
  const { settings } = useAdmin();

  return (
    <div className="page">
      <Seo
        title="Booking Policy"
        description={`Reservation, confirmation, payment, and cancellation guidelines for ${settings.brandName} experiences.`}
      />
      <section>
        <div className="container support-wrap">
          <div className="section-head">
            <div className="section-label">Support</div>
            <h2>Booking <span>Policy</span></h2>
            <p className="support-intro">
              Clear guidelines on how reservations, confirmations, changes, and cancellations work for {settings.brandName} experiences.
            </p>
            <div className="support-updated">Last updated: December 2026</div>
          </div>

          <SupportNav />

          <div className="support-content">
            <article className="support-section">
              <h3>1. Booking Requests & Confirmation</h3>
              <p>
                Submitting a booking form on an experience page creates a <strong>pending request</strong> — it does not automatically charge you or guarantee a spot. Our team checks live capacity and confirms availability by email, typically within 24 hours.
              </p>
              <p>
                Your reservation is considered confirmed only after you receive written confirmation from {settings.brandName} and complete any required payment or deposit instructions included in that message.
              </p>
            </article>

            <article className="support-section">
              <h3>2. Pricing & Payment Schedule</h3>
              <p>
                Prices displayed on {settings.brandName} are in Kenyan Shillings (<strong>KES</strong>) per person unless stated otherwise and cover the inclusions listed on the specific experience page. Because each festival, tour, and expedition involves local venues and suppliers, final payment instructions (such as M-Pesa or bank transfer) are shared with your confirmation notice.
              </p>
              <ul>
                <li>Deposits, when required, secure your spot and supplier allocations.</li>
                <li>Remaining balances must be settled by the deadline stated in your confirmation email.</li>
                <li>Personal flights, park fees for non-residents, personal spending, and travel insurance are excluded unless explicitly listed.</li>
              </ul>
            </article>

            <article className="support-section">
              <h3>3. Changes, Guest Updates & Transfers</h3>
              <p>
                We understand plans can shift. If you need to adjust your guest count, update attendee details, or transfer your confirmed spot to another person, contact us as soon as possible.
              </p>
              <ul>
                <li>Guest name transfers are generally accommodated at no extra charge when requested well before supplier deadlines, subject to partner rules.</li>
                <li>Additional guests are subject to remaining capacity and the prevailing rate at the time of the request.</li>
                <li>Date or experience switches are treated based on availability and any price difference.</li>
              </ul>
            </article>

            <article className="support-section">
              <h3>4. Cancellations & Refunds</h3>
              <p>
                Standard cancellation windows are measured from the scheduled start date of your experience (specific high-demand events may note custom terms on your confirmation):
              </p>
              <ul>
                <li><strong>60+ days before start:</strong> Full refund of refundable amounts paid, minus any non-refundable third-party processing fees.</li>
                <li><strong>30–59 days before start:</strong> 50% refund of the experience fee, or option to convert eligible funds into event credit.</li>
                <li><strong>Under 30 days before start:</strong> Non-refundable, as venue, lodging, and logistics commitments are finalized; eligible spots may still be transferred to another attendee with prior approval.</li>
              </ul>
              <p>
                To request a cancellation, email us directly at <a href={`mailto:${settings.email}`}>{settings.email}</a> using the same email address listed on your booking.
              </p>
            </article>

            <article className="support-section">
              <h3>5. Event Changes or Cancellations by Us</h3>
              <p>
                In rare situations — such as severe weather, safety restrictions, or venue emergencies — {settings.brandName} may reschedule, adjust an itinerary, or cancel an experience. If we cancel an experience outright, you will be offered either a full refund of payments made to us or credit toward an upcoming experience.
              </p>
            </article>

            <article className="support-section">
              <h3>6. Group Bookings & Traveler Readiness</h3>
              <p>
                Standard online booking requests support 1 to 10 guests. For larger groups or private charters, please reach out through our <Link to="/contact">Contact</Link> page. Every attendee is responsible for carrying a valid Kenyan National ID or passport (and any required visas for international visitors) plus appropriate travel/medical insurance before departure.
              </p>
            </article>
          </div>

          <div className="support-cta">
            <h3>Questions about a reservation?</h3>
            <p>Reach us at {settings.email} or call {settings.phone}.</p>
            <div className="support-cta-actions">
              <Link to="/contact" className="btn-gold">Message Our Team →</Link>
              <Link to="/faqs" className="btn-ghost">Read FAQs</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
