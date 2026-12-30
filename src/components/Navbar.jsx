import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Navbar() {
  const { settings, siteConfig } = useAdmin();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/experiences', label: 'Experiences' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'Why Us' },
    { to: '/memories', label: 'Memories' },
    { to: '/contact', label: 'Contact' },
  ];

  const hasBanner = Boolean(siteConfig?.announcementEnabled && siteConfig?.announcementText);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}${hasBanner && !scrolled ? ' with-banner' : ''}`}>
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <img className="brand-logo" src={siteConfig?.logoUrl || '/logo.jpeg'} alt={settings.brandName} />
      </Link>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <Link to={siteConfig?.navCtaLink || '/experiences'} className="nav-cta">
        {siteConfig?.navCtaLabel || 'Book Now →'}
      </Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
