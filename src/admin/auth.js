import { supa } from "../supabase/client.js";

export { supa };

export function watchAuth(cb) {
  let alive = true;
  supa.auth.getSession().then(({ data }) => alive && cb(data.session ? data.session.user : null));
  const { data } = supa.auth.onAuthStateChange((_e, session) => cb(session ? session.user : null));
  return () => {
    alive = false;
    data.subscription.unsubscribe();
  };
}

export async function login(email, password) {
  const { error } = await supa.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export const logout = () => supa.auth.signOut();

export async function changePassword(current, next) {
  const { data } = await supa.auth.getUser();
  const email = data && data.user && data.user.email;
  // نتأكد من كلمة المرور الحالية أولًا
  const check = await supa.auth.signInWithPassword({ email, password: current });
  if (check.error) throw check.error;
  const { error } = await supa.auth.updateUser({ password: next });
  if (error) throw error;
}

export function authMessage(e) {
  const m = String((e && e.message) || "");
  if (/invalid login credentials|invalid_credentials/i.test(m) || (e && e.code === "invalid_credentials"))
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  if (/email not confirmed/i.test(m)) return "البريد غير مؤكَّد. فعّل خيار Auto Confirm عند إنشاء المستخدم في Supabase.";
  if (/rate limit|too many/i.test(m) || (e && e.status === 429)) return "محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.";
  if (/failed to fetch|network/i.test(m)) return "تعذّر الاتصال بالإنترنت أو بخادم Supabase.";
  if (/password should be|weak/i.test(m)) return "كلمة المرور ضعيفة (6 أحرف على الأقل).";
  return m || "حدث خطأ غير متوقع.";
}
