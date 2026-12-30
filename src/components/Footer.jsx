import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function Footer() {
  const { settings, siteConfig } = useAdmin();

  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <div className="brand-mark">{(settings.brandName || 'E').charAt(0)}</div>
            <div className="brand-text">{settings.brandName}</div>
          </Link>
          <p>{settings.tagline} {siteConfig?.footerDescription || 'Travel, explore, experience — and connect with a global community of explorers.'}</p>
        </div>
        <div className="footer-col">
          <h5>Explore</h5>
          <Link to="/experiences">Upcoming Events</Link>
          <Link to="/gallery">Event Gallery</Link>
          <Link to="/experiences">Mountain Tours</Link>
          <Link to="/experiences">Festivals</Link>
        </div>
        <div className="footer-col">
          <h5>Company</h5>
          <Link to="/about">About Us</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/memories">Memories</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h5>Support</h5>
          <Link to="/faqs">FAQs</Link>
          <Link to="/booking-policy">Booking Policy</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
      <div className="footer-bottom">
        {siteConfig?.footerCopyright || `© 2026 ${settings.brandName}. All rights reserved. Crafted for memory-makers.`}
      </div>
    </footer>
  );
}
