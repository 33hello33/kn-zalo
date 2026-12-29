import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || '';
const supabaseSchema = (process.env.SUPABASE_SCHEMA || 'ss').trim() || 'ss';

let supabase: SupabaseClient<any, string, any, any, any> | null = null;

if (supabaseUrl && supabaseKey && !supabaseUrl.includes('your-supabase-project')) {
  supabase = createClient(supabaseUrl, supabaseKey, {
    db: { schema: supabaseSchema },
  });
  console.log(`[Supabase] Initialized Supabase client successfully (schema: ${supabaseSchema}).`);
} else {
  console.warn('[Supabase] SUPABASE_URL or SUPABASE_KEY not configured in .env. Operating in fallback mode.');
}

export { supabase, supabaseSchema };
