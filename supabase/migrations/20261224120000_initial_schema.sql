create table public.events (
  id text primary key,
  title text not null,
  location text not null,
  dates text not null,
  category text[] not null default '{}',
  tags text[] not null default '{}',
  spots_percent integer not null default 0 check (spots_percent between 0 and 100),
  spots_left integer not null default 0 check (spots_left >= 0),
  price text not null,
  image text not null,
  description text not null,
  size text not null default 'normal' check (size in ('normal', 'wide', 'tall')),
  created_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  event_id text references public.events(id) on delete set null,
  name text not null,
  email text not null,
  guests integer not null check (guests between 1 and 10),
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  body text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id boolean primary key default true check (id),
  brand_name text not null,
  tagline text not null,
  email text not null,
  phone text not null,
  whatsapp text not null,
  hero_stat_1 text not null,
  hero_stat_2 text not null,
  hero_stat_3 text not null,
  hero_stat_4 text not null
);

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9._-]{3,32}$')
);

create or replace function public.is_eventra_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_eventra_admin() from public, anon;
grant execute on function public.is_eventra_admin() to authenticated;

alter table public.events enable row level security;
alter table public.bookings enable row level security;
alter table public.messages enable row level security;
alter table public.site_settings enable row level security;
alter table public.admin_users enable row level security;

create policy "Public can read events"
  on public.events for select to anon, authenticated
  using (true);
create policy "Admins can manage events"
  on public.events for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

create policy "Public can request bookings"
  on public.bookings for insert to anon, authenticated
  with check (status = 'Pending');
create policy "Admins can manage bookings"
  on public.bookings for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

create policy "Public can send messages"
  on public.messages for insert to anon, authenticated
  with check (read = false);
create policy "Admins can manage messages"
  on public.messages for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

create policy "Public can read site settings"
  on public.site_settings for select to anon, authenticated
  using (true);
create policy "Admins can manage site settings"
  on public.site_settings for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

create policy "Admins can read admin allowlist"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()) or public.is_eventra_admin());
create policy "Admins can manage admin allowlist"
  on public.admin_users for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

grant usage on schema public to anon, authenticated;
grant select on public.events, public.site_settings to anon, authenticated;
grant insert, select, update, delete on public.events to authenticated;
grant insert on public.bookings, public.messages to anon;
grant select, insert, update, delete on public.bookings, public.messages to authenticated;
grant select, insert, update, delete on public.site_settings, public.admin_users to authenticated;

insert into public.events
  (id, title, location, dates, category, tags, spots_percent, spots_left, price, image, description, size)
values
  ('bali-summit', 'Sunrise Summit Festival — Bali', 'Uluwatu, Indonesia', 'Aug 14–18, 2026',
   array['events', 'travel'], array['Mega Event', 'Music & Culture'], 82, 14, '$1,299',
   'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
   'Five days of sunrise sets, cliffside stages, and cultural workshops in Uluwatu. Includes premium camp lodging, airport transfers, and community dinners.', 'wide'),
  ('swiss-alps', 'Alpine High Expedition — Swiss Alps', 'Zermatt, Switzerland', 'Sep 2–9, 2026',
   array['travel', 'tours'], array['Mountain Tour'], 64, 18, '$1,899',
   'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
   'A guided high-alpine trek with certified mountain leaders, glacier hikes, and cozy mountain hut stays. Perfect for adventure seekers.', 'tall'),
  ('desert-soundscape', 'Desert Soundscape Retreat — Morocco', 'Merzouga, Morocco', 'Oct 10–14, 2026',
   array['experiences'], array['Unique Experience'], 90, 6, '$1,150',
   'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
   'Sahara dunes, starlit ambient music, and Berber hospitality. A sensory reset unlike any other.', 'normal'),
  ('dubai-nomads', 'Global Nomads Summit — Dubai', 'Dubai, UAE', 'Nov 5–8, 2026',
   array['networking', 'events'], array['Networking', 'Creators'], 48, 52, '$950',
   'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
   'Connect with founders, remote workers, and creators. Keynotes, desert networking nights, and mastermind sessions.', 'normal'),
  ('aegean-hop', 'Aegean Island Hop — Greece', 'Santorini & Mykonos', 'Jul 18–25, 2026',
   array['tours', 'travel'], array['Island Tour'], 74, 12, '$1,550',
   'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
   'Sail between iconic islands, sunset dinners, and hidden coves. Small-group curated tour.', 'normal')
on conflict (id) do nothing;

insert into public.site_settings
  (id, brand_name, tagline, email, phone, whatsapp, hero_stat_1, hero_stat_2, hero_stat_3, hero_stat_4)
values
  (true, 'Eventra Fest', 'More Than Events... We Create Memories!', 'hello@eventrafest.com',
   '+1 (555) 014-2026', '15550142026', '120+', '28', '45K+', '4.9★')
on conflict (id) do nothing;

insert into public.admin_users (user_id, username)
select id, 'Admin'
from auth.users
where lower(email) = lower('shonnetworkingtechnologies@gmail.com')
on conflict (user_id) do nothing;
