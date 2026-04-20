import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials missing! Authentication and data persistence will be disabled. Read .env.example for setup instructions.');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');
