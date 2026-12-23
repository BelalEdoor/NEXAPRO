import { useState } from "react";
import { useContentAdmin } from "../context/ContentContext.jsx";
import { SUPABASE_URL } from "../supabase/config.js";
import { authMessage, changePassword } from "./auth.js";
import { collectUrls, deleteStale, listBucketUrls } from "./imageTools.js";
import { errMsg, useToast } from "./ui.jsx";

export default function Settings() {
  const { raw, replaceAll } = useContentAdmin();
  const toast = useToast();
  const [pw, setPw] = useState({ cur: "", next: "", again: "" });
  const [busy, setBusy] = useState("");

  const run = async (name, fn) => {
    setBusy(name);
    try {
      await fn();
    } catch (e) {
      toast(errMsg(e), "error");
    } finally {
      setBusy("");
    }
  };

  const doPassword = (e) => {
    e.preventDefault();
    if (pw.next.length < 6) return toast("كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.", "error");
    if (pw.next !== pw.again) return toast("كلمتا المرور غير متطابقتين.", "error");
    run("pw", async () => {
      try {
        await changePassword(pw.cur, pw.next);
        setPw({ cur: "", next: "", again: "" });
        toast("تم تغيير كلمة المرور");
      } catch (err) {
        toast(authMessage(err), "error");
      }
    });
  };

  const doExport = () =>
    run("export", async () => {
      const blob = new Blob([JSON.stringify({ app: "nexa-pro", version: 2, exportedAt: new Date().toISOString(), content: raw }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `nexa-pro-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast("تم تنزيل النسخة الاحتياطية");
    });

  const doImport = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    run("import", async () => {
      let data;
      try {
        data = JSON.parse(await file.text());
      } catch (err) {
        return toast("الملف ليس نسخة احتياطية صالحة.", "error");
      }
      if (!data || data.app !== "nexa-pro" || !data.content) return toast("الملف ليس نسخة احتياطية من هذا الموقع.", "error");
      if (!window.confirm("سيتم استبدال كل محتوى الموقع الحالي بمحتوى النسخة الاحتياطية. هل أنت متأكد؟")) return;
      await replaceAll(data.content);
      toast("تمت استعادة النسخة الاحتياطية");
    });
  };

  const doCleanup = () =>
    run("clean", async () => {
      const used = collectUrls(raw);
      const unused = (await listBucketUrls()).filter((u) => !used.has(u));
      if (unused.length === 0) return toast("لا توجد صور غير مستخدمة.");
      if (!window.confirm(`سيتم حذف ${unused.length} صورة غير مستخدمة. متابعة؟`)) return;
      await deleteStale(unused);
      toast(`تم حذف ${unused.length} صورة`);
    });

  const doReset = () =>
    run("reset", async () => {
      if (window.prompt("هذا الإجراء يحذف كل التعديلات ويعيد الموقع للمحتوى الافتراضي.\nاكتب كلمة: حذف") !== "حذف") return;
      await replaceAll({});
      toast("تمت إعادة الموقع للمحتوى الافتراضي");
    });

  let host = SUPABASE_URL;
  try {
    host = new URL(SUPABASE_URL).host;
  } catch (e) {}

  return (
    <section>
      <div className="adm-head">
        <div>
          <h1>الإعدادات</h1>
          <p className="adm-muted">حساب المسؤول، النسخ الاحتياطي، وصيانة البيانات.</p>
        </div>
      </div>

      <div className="adm-card">
        <h2>تغيير كلمة المرور</h2>
        <form className="adm-form" onSubmit={doPassword}>
          <label className="adm-field"><span className="adm-label">كلمة المرور الحالية</span><input type="password" dir="ltr" autoComplete="current-password" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} required /></label>
          <label className="adm-field"><span className="adm-label">كلمة المرور الجديدة</span><input type="password" dir="ltr" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required /></label>
          <label className="adm-field"><span className="adm-label">تأكيد كلمة المرور الجديدة</span><input type="password" dir="ltr" autoComplete="new-password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} required /></label>
          <div><button className="adm-btn adm-primary" disabled={busy === "pw"}>تغيير كلمة المرور</button></div>
        </form>
      </div>

      <div className="adm-card">
        <h2>نسخة احتياطية</h2>
        <p className="adm-muted">نزّل نسخة من كل نصوص الموقع وبياناته لتحتفظ بها، أو استعد نسخة سابقة. الصور تبقى محفوظة في Supabase Storage.</p>
        <div className="adm-row">
          <button className="adm-btn" onClick={doExport} disabled={!!busy}>تنزيل نسخة احتياطية</button>
          <label className="adm-btn adm-ghost">
            استعادة من ملف
            <input type="file" accept="application/json,.json" hidden onChange={doImport} />
          </label>
        </div>
      </div>

      <div className="adm-card">
        <h2>صيانة</h2>
        <div className="adm-row">
          <button className="adm-btn" onClick={doCleanup} disabled={!!busy}>حذف الصور غير المستخدمة</button>
          <button className="adm-btn adm-danger" onClick={doReset} disabled={!!busy}>إعادة الموقع للمحتوى الافتراضي</button>
        </div>
        <p className="adm-muted">مشروع Supabase: <code dir="ltr">{host}</code></p>
      </div>
    </section>
  );
}
