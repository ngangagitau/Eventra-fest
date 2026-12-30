# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Supabase setup

1. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the project URL and an anon or publishable key. Never put a secret/service-role key in a `VITE_` variable.
2. Create the administrator in Supabase Authentication using the email `shonnetworkingtechnologies@gmail.com` and a new private password. Do not reuse a password shared in chat or commit it to the project.
3. Run `supabase/migrations/20261224120000_initial_schema.sql` and `supabase/migrations/20261224130000_admin_username.sql` in the Supabase SQL Editor, in order. These create the schema, RLS policies, seed data, and the `Admin` username for that Auth user.
4. If the Auth user was created after the migrations, allowlist it in the SQL Editor:

   ```sql
   insert into public.admin_users (user_id, username)
   select id, 'Admin'
   from auth.users
   where email = 'shonnetworkingtechnologies@gmail.com'
   on conflict (user_id) do update set username = excluded.username;
   ```

5. Link the Supabase CLI to the project and deploy the username login function:

   ```sh
   supabase login
   supabase link --project-ref zwpyjflknewtmfrjrvsu
   supabase functions deploy admin-login
   ```

   The function uses server-side `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`, and `SUPABASE_URL` values; keep privileged keys in Supabase Function secrets, never in `VITE_` variables.

The public site can submit bookings and contact messages. Only allowlisted administrator accounts can view and manage those submissions or change events and settings.
