-- Replace original international demo seed rows with Kenyan experiences (leaves any custom events untouched)
delete from public.events
where id in ('bali-summit', 'swiss-alps', 'desert-soundscape', 'dubai-nomads', 'aegean-hop');

insert into public.events
  (id, title, location, dates, category, tags, spots_percent, spots_left, price, image, description, size)
values
  ('diani-summit', 'Sunrise Beach Festival — Diani', 'Diani Beach, Kwale', 'Aug 14–18, 2026',
   array['events', 'travel'], array['Mega Event', 'Music & Culture'], 82, 14, 'KES 45,000',
   'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
   'Five days of sunrise sets, beachfront stages, and Swahili cultural workshops in Diani. Includes boutique camp stays, SGR & airport transfers, and community dinners.', 'wide'),
  ('mt-kenya-expedition', 'Alpine Peak Expedition — Mt. Kenya', 'Nanyuki, Laikipia', 'Sep 2–7, 2026',
   array['travel', 'tours'], array['Mountain Tour'], 64, 18, 'KES 65,000',
   'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
   'A guided summit trek with certified Kenyan mountain leaders, Point Lenana sunrise hikes, and cozy highland camp stays. Ideal for thrill-seekers.', 'tall'),
  ('samburu-soundscape', 'Savannah Soundscape Retreat — Samburu', 'Samburu, Kenya', 'Oct 10–14, 2026',
   array['experiences'], array['Unique Experience'], 90, 6, 'KES 52,000',
   'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
   'Wild savannah sunsets, starlit ambient sessions, and warm Samburu hospitality. A restorative escape under open Kenyan skies.', 'normal'),
  ('nairobi-creators', 'Founders & Creators Summit — Nairobi', 'Westlands, Nairobi', 'Nov 5–8, 2026',
   array['networking', 'events'], array['Networking', 'Creators'], 48, 52, 'KES 18,500',
   'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
   'Connect with Kenyan founders, creatives, and tech builders. Keynotes, rooftop networking nights, and curated mastermind sessions in Westlands.', 'normal'),
  ('lamu-island-hop', 'Dhow & Island Hop — Lamu', 'Lamu & Shela, Kenya', 'Jul 18–23, 2026',
   array['tours', 'travel'], array['Island Tour'], 74, 12, 'KES 58,000',
   'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
   'Sail historic wooden dhows between Lamu Old Town and Shela Beach, with sunset seafood dinners and hidden coves. Small-group curated tour.', 'normal')
on conflict (id) do update set
  title = excluded.title,
  location = excluded.location,
  dates = excluded.dates,
  category = excluded.category,
  tags = excluded.tags,
  spots_percent = excluded.spots_percent,
  spots_left = excluded.spots_left,
  price = excluded.price,
  image = excluded.image,
  description = excluded.description,
  size = excluded.size;

update public.site_settings
set
  phone = case when phone = '+1 (555) 014-2026' then '+254 700 000 000' else phone end,
  whatsapp = case when whatsapp = '15550142026' then '254700000000' else whatsapp end,
  available_hours = case when available_hours in ('', 'Mon–Sat, 9:00 AM – 6:00 PM') then 'Mon–Sat, 8:00 AM – 6:00 PM EAT' else available_hours end,
  location = case when location = '' then 'Westlands, Nairobi, Kenya' else location end,
  hero_stat_2 = case when hero_stat_2 = '28' then '20+' else hero_stat_2 end
where id = true;
