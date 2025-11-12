import { createClient } from "@supabase/supabase-js";

const supabaseUrl: string = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseApikey: string = (import.meta as any).env.VITE_SUPABASE_APIKEY;
export const supabase = createClient(supabaseUrl, supabaseApikey);
