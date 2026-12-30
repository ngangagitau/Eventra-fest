-- Add flexible God Mode site_config JSONB column to site_settings
alter table public.site_settings
  add column if not exists site_config jsonb not null default '{}'::jsonb;

-- Event-based Photo Gallery table
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  event_id text references public.events(id) on delete set null,
  title text not null default '',
  caption text not null default '',
  image_url text not null,
  photographer text not null default '',
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.gallery_photos enable row level security;

create policy "Public can read gallery photos"
  on public.gallery_photos for select to anon, authenticated
  using (true);

create policy "Admins can manage gallery photos"
  on public.gallery_photos for all to authenticated
  using (public.is_eventra_admin())
  with check (public.is_eventra_admin());

grant select on public.gallery_photos to anon, authenticated;
grant insert, update, delete on public.gallery_photos to authenticated;

-- Create public storage bucket for gallery uploads
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

create policy "Public can view gallery files"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'gallery');

create policy "Admins can upload gallery files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'gallery' and public.is_eventra_admin());

create policy "Admins can update gallery files"
  on storage.objects for update to authenticated
  using (bucket_id = 'gallery' and public.is_eventra_admin())
  with check (bucket_id = 'gallery' and public.is_eventra_admin());

create policy "Admins can delete gallery files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'gallery' and public.is_eventra_admin());

-- Seed initial gallery photos only when gallery_photos is empty;
-- links to matching events if present, otherwise NULL (Highlights) so FK never fails
insert into public.gallery_photos (event_id, title, caption, image_url, photographer, featured, sort_order)
select e.id, s.title, s.caption, s.image_url, s.photographer, s.featured, s.sort_order
from (
  values
    ('diani-summit', 'Diani Sunrise Stage', 'Golden hour sets right on the white sands of Diani Beach.', 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 1),
    ('diani-summit', 'Coastal Crew Vibes', 'Unforgettable connections and sunset energy by the Indian Ocean.', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 2),
    ('mt-kenya-expedition', 'Point Lenana Ascent', 'Above the clouds on the Mt. Kenya ridge at dawn.', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 3),
    ('mt-kenya-expedition', 'Highland Basecamp', 'Warm tea, mountain stories, and crisp alpine air.', 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', false, 4),
    ('samburu-soundscape', 'Savannah Dusk Session', 'Starlit ambient soundscapes in the heart of Samburu.', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 5),
    ('nairobi-creators', 'Westlands Rooftop Mixer', 'Founders, creators, and builders connecting over Nairobi’s skyline.', 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 6),
    ('lamu-island-hop', 'Shela Dhow Sunset', 'Traditional wooden dhow sailing into the Lamu horizon.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', 'Eventra Media', true, 7)
) as s(event_id, title, caption, image_url, photographer, featured, sort_order)
left join public.events e on e.id = s.event_id
where not exists (select 1 from public.gallery_photos);
