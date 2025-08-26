import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseclient';
import { signJwt, setAuthCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const { data, error } = await supabase.from('users').insert([{ email, password }]).select('id, email').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  const token = signJwt({ id: data.id, email: data.email });
  setAuthCookie(token);
  return NextResponse.json({ user: { id: data.id, email: data.email } });
}
