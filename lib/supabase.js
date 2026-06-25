import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Membuat satu instance client Supabase yang akan kita pakai berulang kali
export const supabase = createClient(supabaseUrl, supabaseKey)