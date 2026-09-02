import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://aiyeqtlywazxdoquuvfl.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_waQ88_LCVDV9WQ4PojL4_A_04HPgruY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
