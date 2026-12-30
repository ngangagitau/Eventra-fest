import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AdminProvider, useAdmin } from './context/AdminContext';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Seo from './components/Seo';

import Home from './pages/Home';
import Experiences from './pages/Experiences';
import EventDetail from './pages/EventDetail';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Memories from './pages/Memories';
import Contact from './pages/Contact';
import Faqs from './pages/Faqs';
import BookingPolicy from './pages/BookingPolicy';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminEvents from './admin/AdminEvents';
import AdminGallery from './admin/AdminGallery';
import AdminBookings from './admin/AdminBookings';
import AdminMessages from './admin/AdminMessages';
import AdminGodMode from './admin/AdminGodMode';
import AdminSettings from './admin/AdminSettings';

function AppRoutes() {
  const location = useLocation();
  const { error, clearError, siteConfig, settings } = useAdmin();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const root = document.documentElement;
    if (siteConfig?.accentColor) root.style.setProperty('--gold', siteConfig.accentColor);
    if (siteConfig?.accentBrightColor) root.style.setProperty('--gold-bright', siteConfig.accentBrightColor);
    if (siteConfig?.bgColor) root.style.setProperty('--bg', siteConfig.bgColor);
    if (siteConfig?.surfaceColor) root.style.setProperty('--bg-2', siteConfig.surfaceColor);
  }, [siteConfig]);

  if (!isAdmin && siteConfig?.maintenanceMode) {
    return (
      <div className="maintenance-screen">
        <div className="maintenance-card">
          <img src={siteConfig.logoUrl || '/logo.jpeg'} alt={settings.brandName} className="maintenance-logo" />
          <div className="section-label">Scheduled Update</div>
          <h1>{siteConfig.maintenanceTitle || 'We’ll Be Right Back'}</h1>
          <p>{siteConfig.maintenanceMessage}</p>
          <Link to="/admin/login" className="maintenance-admin-link">Admin Access</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {isAdmin && <Seo title="Admin Portal" noindex />}
      {!isAdmin && siteConfig?.customCss && (
        <style id="god-mode-custom-css">{siteConfig.customCss}</style>
      )}

      {error && (
        <div
          role="alert"
          style={{
            position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)',
            zIndex: 2000, maxWidth: '90vw', padding: '12px 16px', borderRadius: 10,
            background: '#391d18', color: '#fff', border: '1px solid #d66',
          }}
        >
          {error}
          <button onClick={clearError} aria-label="Dismiss error" style={{ marginLeft: 12, color: 'inherit' }}>×</button>
        </div>
      )}

      {!isAdmin && siteConfig?.announcementEnabled && siteConfig?.announcementText && (
        <div className="announcement-bar">
          {siteConfig.announcementLink ? (
            <Link to={siteConfig.announcementLink}>{siteConfig.announcementText} →</Link>
          ) : (
            <span>{siteConfig.announcementText}</span>
          )}
        </div>
      )}

      {!isAdmin && <CursorGlow />}
      {!isAdmin && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:id" element={<EventDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/booking-policy" element={<BookingPolicy />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="god-mode" element={<AdminGodMode />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>

      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <ScrollToTop />
        <AppRoutes />
      </AdminProvider>
    </BrowserRouter>
  );
}
