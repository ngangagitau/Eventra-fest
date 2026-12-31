import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { events as seedEvents, pillars as seedPillars } from '../data/events';

const AdminContext = createContext(null);

export const defaultSiteConfig = {
  accentColor: '#F5A623',
  accentBrightColor: '#FFD000',
  bgColor: '#0A0A0A',
  surfaceColor: '#141414',
  logoUrl: '/logo.jpeg',
  heroBgImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80',
  announcementEnabled: false,
  announcementText: 'Early-bird passes for Sunrise Beach Festival — Diani are now open!',
  announcementLink: '/experiences',
  maintenanceMode: false,
  maintenanceTitle: 'We’re Crafting Something Extraordinary',
  maintenanceMessage: 'Eventra Fest is currently undergoing scheduled updates. Check back shortly for new curated experiences.',
  heroBadge: 'Travel • Explore • Experience',
  heroTitleLine1: 'More Than Events',
  heroTitleHighlight: 'Events',
  heroTitleLine2: 'We Create Memories!',
  heroSubtitle: 'Join curated Kenyan festivals, mountain escapes, coastal getaways, cultural tours, and high-impact networking retreats — designed for people who collect moments, not things.',
  heroCtaPrimaryLabel: 'Explore Upcoming Experiences →',
  heroCtaPrimaryLink: '/experiences',
  heroCtaSecondaryLabel: '▶ Watch Our Story',
  heroCtaSecondaryLink: '/memories',
  heroStat1Label: 'Curated Events',
  heroStat2Label: 'Destinations',
  heroStat3Label: 'Memories Made',
  heroStat4Label: 'Community Rating',
  featuredEyebrow: 'Find Your Vibe',
  featuredTitle: 'Featured Experiences',
  featuredCount: 4,
  pillarsEyebrow: 'The Eventra DNA',
  pillarsTitle: 'One Brand, Five Pillars',
  pillars: seedPillars,
  galleryPreviewEyebrow: 'Captured Moments',
  galleryPreviewTitle: 'Event Gallery',
  ctaEyebrow: 'Your Next Chapter Starts Here',
  ctaTitle: 'Ready to Create Your Memory?',
  ctaSubtitle: 'Join 45,000+ explorers receiving early access to secret drops, exclusive tours, and member-only networking nights.',
  ctaPrimaryLabel: 'Book Your Experience →',
  ctaPrimaryLink: '/experiences',
  ctaSecondaryLabel: 'Join the Community',
  ctaSecondaryLink: '/contact',
  navCtaLabel: 'Book Now →',
  navCtaLink: '/experiences',
  footerDescription: 'Travel, explore, experience — and connect with a global community of explorers.',
  footerCopyright: '© 2026 Eventra Fest. All rights reserved. Crafted for memory-makers.',
  showHeroStats: true,
  showFeaturedEvents: true,
  showPillars: true,
  showGalleryPreview: true,
  showCtaBand: true,
  aboutEyebrow: 'Our Story',
  aboutTitle: 'More Than Events, We Create Memories',
  aboutDescription: 'Eventra Fest was born from a simple belief: travel and events should transform you. We combine adventure, culture, and community into curated experiences across Kenya — from Nairobi to Diani, Mt. Kenya, Samburu, and Lamu.',
  memoriesReels: [
    {
      img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80',
      quote: '“I came solo for the Diani festival and left with 20 lifelong friends. Eventra Fest is unmatched.”',
      name: 'Amina M.',
      role: 'Diani Summit Attendee',
      avatar: 'A',
    },
    {
      img: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=700&q=80',
      quote: '“The Mt. Kenya expedition was pure magic. Every detail was handled so we could just be present.”',
      name: 'Brian K.',
      role: 'Mt. Kenya Expedition',
      avatar: 'B',
    },
    {
      img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=700&q=80',
      quote: '“Met my co-founder at the Nairobi Creators Summit. This isn’t just events — it’s a launchpad.”',
      name: 'Wanjiku N.',
      role: 'Nairobi Summit',
      avatar: 'W',
    },
  ],
  customCss: '',
};

const seedGalleryPhotos = [
  {
    id: 'seed-1',
    eventId: 'diani-summit',
    title: 'Diani Sunrise Stage',
    caption: 'Golden hour sets right on the white sands of Diani Beach.',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 1,
    createdAt: '2026-12-24',
  },
  {
    id: 'seed-2',
    eventId: 'diani-summit',
    title: 'Coastal Crew Vibes',
    caption: 'Unforgettable connections and sunset energy by the Indian Ocean.',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 2,
    createdAt: '2026-12-24',
  },
  {
    id: 'seed-3',
    eventId: 'mt-kenya-expedition',
    title: 'Point Lenana Ascent',
    caption: 'Above the clouds on the Mt. Kenya ridge at dawn.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 3,
    createdAt: '2026-12-24',
  },
  {
    id: 'seed-4',
    eventId: 'samburu-soundscape',
    title: 'Savannah Dusk Session',
    caption: 'Starlit ambient soundscapes in the heart of Samburu.',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 4,
    createdAt: '2026-12-24',
  },
  {
    id: 'seed-5',
    eventId: 'nairobi-creators',
    title: 'Westlands Rooftop Mixer',
    caption: 'Founders, creators, and builders connecting over Nairobi’s skyline.',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 5,
    createdAt: '2026-12-24',
  },
  {
    id: 'seed-6',
    eventId: 'lamu-island-hop',
    title: 'Shela Dhow Sunset',
    caption: 'Traditional wooden dhow sailing into the Lamu horizon.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    photographer: 'Eventra Media',
    featured: true,
    sortOrder: 6,
    createdAt: '2026-12-24',
  },
];

const seedSettings = {
  brandName: 'Eventra Fest',
  tagline: 'More Than Events... We Create Memories!',
  email: 'hello@eventrafest.com',
  phone: '+254 700 000 000',
  whatsapp: '254700000000',
  availableHours: 'Mon–Sat, 8:00 AM – 6:00 PM EAT',
  location: 'Westlands, Nairobi, Kenya',
  instagram: '',
  facebook: '',
  tiktok: '',
  xTwitter: '',
  youtube: '',
  linkedin: '',
  heroStat1: '120+',
  heroStat2: '20+',
  heroStat3: '45K+',
  heroStat4: '4.9★',
  siteConfig: defaultSiteConfig,
};

const LOCAL_CONFIG_KEY = 'eventra_god_mode_config';

const readLocalConfig = () => {
  try {
    const raw = localStorage.getItem(LOCAL_CONFIG_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const writeLocalConfig = (cfg) => {
  try {
    localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore storage quota issues
  }
};

const toEvent = (row) => ({
  id: row.id,
  title: row.title,
  location: row.location,
  dates: row.dates,
  category: row.category,
  tags: row.tags,
  spotsPercent: row.spots_percent,
  spotsLeft: row.spots_left,
  price: row.price,
  image: row.image,
  description: row.description,
  size: row.size,
});

const toEventRow = (event) => ({
  id: event.id,
  title: event.title,
  location: event.location,
  dates: event.dates,
  category: event.category,
  tags: event.tags,
  spots_percent: event.spotsPercent,
  spots_left: event.spotsLeft,
  price: event.price,
  image: event.image,
  description: event.description,
  size: event.size,
});

const toBooking = (row) => ({
  id: row.id,
  eventId: row.event_id,
  name: row.name,
  email: row.email,
  guests: row.guests,
  status: row.status,
  date: row.created_at.slice(0, 10),
});

const toMessage = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  subject: row.subject,
  body: row.body,
  date: row.created_at.slice(0, 10),
  read: row.read,
});

const toGalleryPhoto = (row) => ({
  id: row.id,
  eventId: row.event_id || '',
  title: row.title || '',
  caption: row.caption || '',
  imageUrl: row.image_url,
  photographer: row.photographer || '',
  featured: Boolean(row.featured),
  sortOrder: row.sort_order ?? 0,
  createdAt: row.created_at ? row.created_at.slice(0, 10) : '',
});

const toGalleryRow = (photo) => ({
  event_id: photo.eventId || null,
  title: photo.title || '',
  caption: photo.caption || '',
  image_url: photo.imageUrl,
  photographer: photo.photographer || '',
  featured: Boolean(photo.featured),
  sort_order: Number(photo.sortOrder) || 0,
});

const toSettings = (row) => ({
  brandName: row.brand_name,
  tagline: row.tagline,
  email: row.email,
  phone: row.phone,
  whatsapp: row.whatsapp,
  availableHours: row.available_hours ?? seedSettings.availableHours,
  location: row.location ?? '',
  instagram: row.instagram ?? '',
  facebook: row.facebook ?? '',
  tiktok: row.tiktok ?? '',
  xTwitter: row.x_twitter ?? '',
  youtube: row.youtube ?? '',
  linkedin: row.linkedin ?? '',
  heroStat1: row.hero_stat_1,
  heroStat2: row.hero_stat_2,
  heroStat3: row.hero_stat_3,
  heroStat4: row.hero_stat_4,
  siteConfig: {
    ...defaultSiteConfig,
    ...readLocalConfig(),
    ...(row.site_config && typeof row.site_config === 'object' ? row.site_config : {}),
  },
});

const toSettingsRow = (settings, includeSiteConfig = true) => {
  const base = {
    id: true,
    brand_name: settings.brandName,
    tagline: settings.tagline,
    email: settings.email,
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    available_hours: settings.availableHours ?? '',
    location: settings.location ?? '',
    instagram: settings.instagram ?? '',
    facebook: settings.facebook ?? '',
    tiktok: settings.tiktok ?? '',
    x_twitter: settings.xTwitter ?? '',
    youtube: settings.youtube ?? '',
    linkedin: settings.linkedin ?? '',
    hero_stat_1: settings.heroStat1,
    hero_stat_2: settings.heroStat2,
    hero_stat_3: settings.heroStat3,
    hero_stat_4: settings.heroStat4,
  };
  if (includeSiteConfig && settings.siteConfig) {
    base.site_config = settings.siteConfig;
  }
  return base;
};

const errorMessage = (error) => error?.message || 'Supabase request failed.';

async function fetchAdminData() {
  const [bookingsResult, messagesResult] = await Promise.all([
    supabase.from('bookings').select('*').order('created_at', { ascending: false }),
    supabase.from('messages').select('*').order('created_at', { ascending: false }),
  ]);
  if (bookingsResult.error) throw bookingsResult.error;
  if (messagesResult.error) throw messagesResult.error;
  return {
    bookings: bookingsResult.data.map(toBooking),
    messages: messagesResult.data.map(toMessage),
  };
}

export function AdminProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState(seedGalleryPhotos);
  const [galleryReady, setGalleryReady] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [settings, setSettings] = useState(() => ({
    ...seedSettings,
    siteConfig: { ...defaultSiteConfig, ...readLocalConfig() },
  }));
  const [isAuthed, setIsAuthed] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadCatalog = async () => {
      try {
        const [eventsResult, settingsResult, galleryResult] = await Promise.all([
          supabase.from('events').select('*').order('created_at', { ascending: true }),
          supabase.from('site_settings').select('*').eq('id', true).maybeSingle(),
          supabase.from('gallery_photos').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
        ]);
        if (eventsResult.error) throw eventsResult.error;
        if (settingsResult.error) throw settingsResult.error;
        if (!active) return;

        setEvents(eventsResult.data.map(toEvent));
        if (settingsResult.data) setSettings(toSettings(settingsResult.data));

        if (galleryResult.error) {
          setGalleryReady(false);
        } else {
          setGalleryReady(true);
          setGalleryPhotos(galleryResult.data.map(toGalleryPhoto));
        }
        setError('');
      } catch (loadError) {
        if (active) setError(errorMessage(loadError));
      } finally {
        if (active) setDataLoading(false);
      }
    };

    loadCatalog();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        if (!data.session) return;

        const { data: admin, error: adminError } = await supabase
          .from('admin_users')
          .select('user_id')
          .eq('user_id', data.session.user.id)
          .maybeSingle();
        if (adminError) throw adminError;
        if (!admin) {
          await supabase.auth.signOut();
          if (active) setError('This account is not authorized to access the admin portal.');
          return;
        }

        const adminData = await fetchAdminData();
        if (!active) return;
        setBookings(adminData.bookings);
        setMessages(adminData.messages);
        setIsAuthed(true);
      } catch (sessionError) {
        if (active) setError(errorMessage(sessionError));
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT' && active) {
        setIsAuthed(false);
        setBookings([]);
        setMessages([]);
      }
    });

    restoreSession();
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const persist = async (request, onSuccess) => {
    try {
      const { data, error: requestError } = await request;
      if (requestError) throw requestError;
      onSuccess(data);
      setError('');
      return true;
    } catch (requestError) {
      setError(errorMessage(requestError));
      return false;
    }
  };

  const login = async (email, password) => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      throw new Error('Enter your email and password.');
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });
    if (signInError) {
      if (signInError.message?.toLowerCase().includes('invalid login credentials')) {
        throw new Error('Invalid email or password.');
      }
      throw new Error(signInError.message || 'Unable to sign in.');
    }
    if (!data?.session?.user?.id) {
      throw new Error('Unable to sign in.');
    }

    const { data: admin, error: adminError } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', data.session.user.id)
      .maybeSingle();
    if (adminError || !admin) {
      await supabase.auth.signOut();
      throw adminError || new Error('This account is not authorized to access the admin portal.');
    }

    try {
      const adminData = await fetchAdminData();
      setBookings(adminData.bookings);
      setMessages(adminData.messages);
      setIsAuthed(true);
      setError('');
      return true;
    } catch (loadError) {
      await supabase.auth.signOut();
      throw loadError;
    }
  };

  const logout = async () => {
    const { error: logoutError } = await supabase.auth.signOut();
    if (logoutError) {
      setError(errorMessage(logoutError));
      return false;
    }
    setIsAuthed(false);
    setBookings([]);
    setMessages([]);
    return true;
  };

  const addEvent = (event) => {
    const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'event';
    const row = toEventRow({ ...event, id: `${slug}-${crypto.randomUUID()}` });
    return persist(
      supabase.from('events').insert(row).select().single(),
      (data) => setEvents((prev) => [...prev, toEvent(data)])
    );
  };

  const updateEvent = (id, patch) => persist(
    supabase.from('events').update(toEventRow({ ...patch, id })).eq('id', id).select().single(),
    (data) => setEvents((prev) => prev.map((event) => event.id === id ? toEvent(data) : event))
  );

  const deleteEvent = (id) => persist(
    supabase.from('events').delete().eq('id', id),
    () => setEvents((prev) => prev.filter((event) => event.id !== id))
  );

  const triggerBookingEmail = async (payload, notifyAdminOnFailure = false) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const headers = session?.access_token
        ? { Authorization: `Bearer ${session.access_token}` }
        : undefined;
      const { data, error: fnError } = await supabase.functions.invoke('send-booking-email', {
        body: payload,
        headers,
      });
      if (fnError) {
        if (notifyAdminOnFailure) {
          setError(`Booking updated, but email failed: ${fnError.message || 'Edge Function not deployed.'}`);
        }
        return;
      }
      if (data?.skipped && notifyAdminOnFailure) {
        setError(`Booking updated, but email was skipped: ${data.reason || 'RESEND_API_KEY not set.'}`);
      }
    } catch (err) {
      if (notifyAdminOnFailure) {
        setError(`Booking updated, but email failed: ${err?.message || 'Unknown error'}`);
      }
    }
  };

  const addBooking = async (booking) => {
    const ok = await persist(
      supabase.from('bookings').insert({
        event_id: booking.eventId,
        name: booking.name,
        email: booking.email,
        guests: booking.guests,
        status: 'Pending',
      }),
      () => {}
    );
    if (ok) {
      const ev = events.find((e) => e.id === booking.eventId);
      triggerBookingEmail({
        type: 'new_booking',
        eventId: booking.eventId,
        eventTitle: ev?.title || '',
        eventLocation: ev?.location || '',
        eventDates: ev?.dates || '',
        eventPrice: ev?.price || '',
        guestName: booking.name,
        guestEmail: booking.email,
        guests: booking.guests,
        brandName: settings.brandName,
      });
    }
    return ok;
  };

  const updateBookingStatus = async (id, status) => {
    const targetBooking = bookings.find((b) => b.id === id);
    const ok = await persist(
      supabase.from('bookings').update({ status }).eq('id', id),
      () => setBookings((prev) => prev.map((booking) => booking.id === id ? { ...booking, status } : booking))
    );
    if (ok && status === 'Confirmed' && targetBooking && targetBooking.status !== 'Confirmed') {
      const ev = events.find((e) => e.id === targetBooking.eventId);
      triggerBookingEmail({
        type: 'booking_confirmed',
        eventId: targetBooking.eventId,
        eventTitle: ev?.title || '',
        eventLocation: ev?.location || '',
        eventDates: ev?.dates || '',
        eventPrice: ev?.price || '',
        guestName: targetBooking.name,
        guestEmail: targetBooking.email,
        guests: targetBooking.guests,
        brandName: settings.brandName,
      }, true);
    }
    return ok;
  };

  const deleteBooking = (id) => persist(
    supabase.from('bookings').delete().eq('id', id),
    () => setBookings((prev) => prev.filter((booking) => booking.id !== id))
  );

  const addMessage = (message) => persist(
    supabase.from('messages').insert({
      name: message.name,
      email: message.email,
      subject: message.subject,
      body: message.body,
      read: false,
    }),
    () => {}
  );

  const markMessageRead = (id) => persist(
    supabase.from('messages').update({ read: true }).eq('id', id),
    () => setMessages((prev) => prev.map((message) => message.id === id ? { ...message, read: true } : message))
  );

  const deleteMessage = (id) => persist(
    supabase.from('messages').delete().eq('id', id),
    () => setMessages((prev) => prev.filter((message) => message.id !== id))
  );

  const updateSettings = async (patch) => {
    const nextSettings = {
      ...settings,
      ...patch,
      siteConfig: patch.siteConfig
        ? { ...settings.siteConfig, ...patch.siteConfig }
        : settings.siteConfig,
    };

    if (nextSettings.siteConfig) {
      writeLocalConfig(nextSettings.siteConfig);
    }

    try {
      const { error: upsertError } = await supabase
        .from('site_settings')
        .upsert(toSettingsRow(nextSettings, true));

      if (upsertError) {
        if (upsertError.message?.toLowerCase().includes('site_config')) {
          const { error: fallbackError } = await supabase
            .from('site_settings')
            .upsert(toSettingsRow(nextSettings, false));
          if (fallbackError) throw fallbackError;
        } else {
          throw upsertError;
        }
      }

      setSettings(nextSettings);
      setError('');
      return true;
    } catch (requestError) {
      setError(errorMessage(requestError));
      return false;
    }
  };

  const updateSiteConfig = (configPatch) =>
    updateSettings({
      siteConfig: {
        ...settings.siteConfig,
        ...configPatch,
      },
    });

  const resetSiteConfig = () => updateSettings({ siteConfig: defaultSiteConfig });

  const uploadGalleryFile = async (file) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `events/${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from('gallery').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });
    if (uploadError) throw uploadError;
    const { data } = supabase.storage.from('gallery').getPublicUrl(path);
    return data.publicUrl;
  };

  const addGalleryPhoto = (photo) => persist(
    supabase.from('gallery_photos').insert(toGalleryRow(photo)).select().single(),
    (data) => setGalleryPhotos((prev) => [toGalleryPhoto(data), ...prev])
  );

  const addGalleryPhotosBulk = (photos) => persist(
    supabase.from('gallery_photos').insert(photos.map(toGalleryRow)).select(),
    (data) => setGalleryPhotos((prev) => [...data.map(toGalleryPhoto), ...prev])
  );

  const updateGalleryPhoto = (id, patch) => persist(
    supabase.from('gallery_photos').update(toGalleryRow(patch)).eq('id', id).select().single(),
    (data) => setGalleryPhotos((prev) => prev.map((p) => (p.id === id ? toGalleryPhoto(data) : p)))
  );

  const deleteGalleryPhoto = (id) => persist(
    supabase.from('gallery_photos').delete().eq('id', id),
    () => setGalleryPhotos((prev) => prev.filter((p) => p.id !== id))
  );

  const resetDemoData = async () => {
    try {
      const eventsResult = await supabase
        .from('events')
        .upsert(seedEvents.map(toEventRow), { onConflict: 'id' })
        .select();
      if (eventsResult.error) throw eventsResult.error;

      let settingsResult = await supabase
        .from('site_settings')
        .upsert(toSettingsRow(seedSettings, true))
        .select()
        .single();

      if (settingsResult.error && settingsResult.error.message?.toLowerCase().includes('site_config')) {
        settingsResult = await supabase
          .from('site_settings')
          .upsert(toSettingsRow(seedSettings, false))
          .select()
          .single();
      }
      if (settingsResult.error) throw settingsResult.error;

      writeLocalConfig(defaultSiteConfig);
      const seededIds = new Set(seedEvents.map((event) => event.id));
      setEvents((prev) => [
        ...prev.filter((event) => !seededIds.has(event.id)),
        ...eventsResult.data.map(toEvent),
      ]);
      setSettings(toSettings(settingsResult.data));
      setError('');
      return true;
    } catch (resetError) {
      setError(errorMessage(resetError));
      return false;
    }
  };

  return (
    <AdminContext.Provider value={{
      events,
      galleryPhotos,
      galleryReady,
      bookings,
      messages,
      settings,
      siteConfig: settings.siteConfig || defaultSiteConfig,
      isAuthed,
      authLoading,
      dataLoading,
      error,
      clearError: () => setError(''),
      login,
      logout,
      addEvent,
      updateEvent,
      deleteEvent,
      addGalleryPhoto,
      addGalleryPhotosBulk,
      updateGalleryPhoto,
      deleteGalleryPhoto,
      uploadGalleryFile,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      addMessage,
      markMessageRead,
      deleteMessage,
      updateSettings,
      updateSiteConfig,
      resetSiteConfig,
      resetDemoData,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
