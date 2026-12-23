// ============================================================
//  إعدادات Supabase — من لوحة Supabase: Project Settings ← API
//  هذه القيم ليست سرية (مفتاح anon/publishable مخصص للمتصفح)، الحماية الفعلية في supabase.sql
// ============================================================
export const SUPABASE_URL = "https://vquosbxgcfemsqdcmrzq.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_fg1M57y8x-h1nv9WwpzBCQ_53FmMX9U";
// (اختياري) بريد المسؤول الوحيد. إن كتبته فلن تفتح لوحة التحكم إلا لهذا البريد.
export const ADMIN_EMAIL = "";

// اسم مستودع الصور (لا تغيّره إلا إذا غيّرته في supabase.sql)
export const BUCKET = "site-images";

// لا تعدّل هذا السطر
export const isConfigured = /^https?:\/\//.test(SUPABASE_URL) && !String(SUPABASE_ANON_KEY).startsWith("YOUR_");
