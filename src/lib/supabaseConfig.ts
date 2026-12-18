const DEFAULT_SUPABASE_URL = 'https://unknmfxhuitptaeytzvf.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVua25tZnhodWl0cHRhZXl0enZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA1Nzk1NzksImV4cCI6MjEwNjE1NTU3OX0.aT1-aKYi9CgIAhjDCp6oqdTE7Tj5tFLTy7izsMuokcQ';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project-id.supabase.co' &&
  !supabaseUrl.includes('placeholder')
);

// Lightweight read-only PostgREST helper so public pages avoid downloading the 220 KB Supabase SDK
export async function publicSupabaseRest<T>(pathAndQuery: string): Promise<T> {
  const response = await fetch(`${supabaseUrl}/rest/v1/${pathAndQuery}`, {
    method: 'GET',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Supabase REST error ${response.status}`);
  }

  return response.json() as Promise<T>;
}
