import { createClient } from '@supabase/supabase-js';

// 👉 STEP 1: put these two values in .env (see .env.example)
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;
// When false the app runs in DEMO MODE (mock AI + browser storage) so you can always present it.
export const isLive = Boolean(supabase);
