import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isConfigured } from "./config.js";

// عميل Supabase الكامل — يُستخدم في لوحة التحكم فقط (يُحمَّل عند فتحها)
export const supa = isConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      // detectSessionInUrl=false حتى لا يتعارض مع روابط HashRouter (#/admin)
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    })
  : null;
