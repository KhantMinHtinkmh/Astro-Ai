export const env = {
  supabaseUrl: import.meta.env?.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env?.VITE_SUPABASE_ANON_KEY || '',
  trialHours: Number(import.meta.env?.VITE_TRIAL_HOURS ?? 72),
};

export function supabaseConfigured() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey);
}
