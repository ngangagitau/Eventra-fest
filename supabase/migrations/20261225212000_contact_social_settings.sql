alter table public.site_settings
  add column if not exists available_hours text not null default 'Mon–Sat, 9:00 AM – 6:00 PM',
  add column if not exists location text not null default '',
  add column if not exists instagram text not null default '',
  add column if not exists facebook text not null default '',
  add column if not exists tiktok text not null default '',
  add column if not exists x_twitter text not null default '',
  add column if not exists youtube text not null default '',
  add column if not exists linkedin text not null default '';
