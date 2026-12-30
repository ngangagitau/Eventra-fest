alter table public.admin_users
  add column if not exists username text;

insert into public.admin_users (user_id, username)
select id, 'Admin'
from auth.users
where lower(email) = lower('shonnetworkingtechnologies@gmail.com')
on conflict (user_id) do update
set username = excluded.username;

create unique index if not exists admin_users_username_key
  on public.admin_users (username);
