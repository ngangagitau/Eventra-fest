import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const jsonResponse = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

const createClients = () => {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return null;
  }

  return {
    adminClient: createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    }),
    authClient: createClient(supabaseUrl, anonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    }),
  };
};

let cachedClients: ReturnType<typeof createClients> = null;

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { status: 200, headers: corsHeaders });
  }
  if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed.' }, 405);

  if (!cachedClients) cachedClients = createClients();
  if (!cachedClients) {
    console.error('Admin login function is missing Supabase environment variables.', {
      hasUrl: Boolean(Deno.env.get('SUPABASE_URL')),
      hasAnonKey: Boolean(Deno.env.get('SUPABASE_ANON_KEY')),
      hasServiceRoleKey: Boolean(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')),
    });
    return jsonResponse({ error: 'Unable to sign in.' }, 500);
  }
  const { adminClient, authClient } = cachedClients;

  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid request.' }, 400);
  }

  const username = typeof credentials?.username === 'string' ? credentials.username.trim() : '';
  const password = typeof credentials?.password === 'string' ? credentials.password : '';
  if (!username || username.length > 32 || !password || password.length > 4096) {
    return jsonResponse({ error: 'Invalid username or password.' }, 401);
  }

  const { data: admin, error: adminError } = await adminClient
    .from('admin_users')
    .select('user_id')
    .eq('username', username)
    .maybeSingle();
  if (adminError) {
    console.error('Admin username lookup failed.', {
      code: adminError.code,
      message: adminError.message,
    });
    return jsonResponse({ error: 'Unable to sign in.' }, 500);
  }
  if (!admin) return jsonResponse({ error: 'Invalid username or password.' }, 401);

  const { data: userResult, error: userError } = await adminClient.auth.admin.getUserById(admin.user_id);
  if (userError || !userResult?.user?.email) {
    console.error('Admin account lookup failed.', {
      status: userError?.status,
      message: userError?.message,
      hasEmail: Boolean(userResult?.user?.email),
    });
    return jsonResponse({ error: 'Unable to sign in.' }, 500);
  }

  const { data, error: signInError } = await authClient.auth.signInWithPassword({
    email: userResult.user.email,
    password,
  });
  if (signInError || !data.session) {
    return jsonResponse({ error: 'Invalid username or password.' }, 401);
  }

  return jsonResponse({ session: data.session });
});
