import { NavLink } from 'react-router-dom';

const supportLinks = [
  { to: '/faqs', label: 'FAQs' },
  { to: '/booking-policy', label: 'Booking Policy' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

export default function SupportNav() {
  return (
    <nav className="support-nav" aria-label="Support pages">
      {supportLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => `pillar-btn${isActive ? ' active' : ''}`}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
