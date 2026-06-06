import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  // Basic health: check essential envs and attempt a minimal DB request if possible
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const result: Record<string, unknown> = { ok: true, env: {} };

  result.env = {
    NEXT_PUBLIC_SUPABASE_URL: !!supabaseUrl,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: !!supabaseAnon,
  };

  if (supabaseUrl && supabaseAnon) {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnon);
      const { data, error } = await supabase.from('predictions').select('id').limit(1);
      result['db'] = { ok: !error, error: error?.message ?? null, sampleCount: Array.isArray(data) ? data.length : null };
    } catch (e) {
      result['db'] = { ok: false, error: e instanceof Error ? e.message : String(e) };
    }
  } else {
    result['db'] = { ok: false, error: 'Missing supabase envs' };
  }

  return NextResponse.json(result);
}
