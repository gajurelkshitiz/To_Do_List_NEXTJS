import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseclient';
import { signJwt, setAuthCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const { data, error } = await supabase.from('users').select('id, email, password').eq('email', email).single();
  if (error || !data || data.password !== password) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
  const token = signJwt({ id: data.id, email: data.email });
  setAuthCookie(token);
  return NextResponse.json({ user: { id: data.id, email: data.email } });
}

// app (router) app router
// dashboard /dashboard
// dashboard/test ->
// api/ /api

// ui
// dashboard
// page.tsx
// layout.tsx

// api
// route.ts
// (auth)
// auth login route.ts -> /api/auth/login
// (auth) login route.ts > /api/login
// (auth) register route.ts -> /api/register