import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Ticket,
  Mail,
  Settings,
  Images,
  Crown,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminLayout() {
  const { logout, messages, bookings, settings } = useAdmin();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unread = messages.filter((m) => !m.read).length;
  const pending = bookings.filter((b) => b.status === 'Pending').length;

  const overviewLinks = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  ];

  const manageLinks = [
    { to: '/admin/events', label: 'Events', icon: Calendar },
    { to: '/admin/gallery', label: 'Gallery', icon: Images },
    { to: '/admin/bookings', label: 'Bookings', icon: Ticket, badge: pending, badgeTone: 'gold' },
    { to: '/admin/messages', label: 'Messages', icon: Mail, badge: unread, badgeTone: 'alert' },
    { to: '/admin/god-mode', label: 'God Mode', icon: Crown },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = async () => {
    if (await logout()) navigate('/admin/login');
  };

  const renderNavGroup = (label, items) => (
    <div className="admin-nav-group">
      <div className="admin-nav-label">{label}</div>
      {items.map(({ to, label: text, icon: Icon, badge, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={closeSidebar}
          className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
        >
          <Icon size={18} />
          <span>{text}</span>
          {badge > 0 && <span className="admin-nav-pill">{badge}</span>}
        </NavLink>
      ))}
    </div>
  );

  return (
    <div className="admin-shell">
      <header className="admin-mobile-bar">
        <Link to="/admin" className="admin-mobile-brand">
          <img src="/logo.jpeg" alt={settings.brandName} className="admin-logo" />
          <span className="admin-badge">Admin</span>
        </Link>
        <button
          type="button"
          className="admin-icon-btn"
          aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {sidebarOpen && <div className="admin-backdrop" onClick={closeSidebar} />}

      <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="admin-brand">
          <Link to="/admin" className="admin-brand-link" onClick={closeSidebar}>
            <img src="/logo.jpeg" alt={settings.brandName} className="admin-logo" />
          </Link>
          <span className="admin-badge">Admin</span>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          {renderNavGroup('Overview', overviewLinks)}
          {renderNavGroup('Management', manageLinks)}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-link" onClick={closeSidebar}>
            <ExternalLink size={17} />
            <span>View Public Site</span>
          </Link>
          <button type="button" className="admin-logout" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
