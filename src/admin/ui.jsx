import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Img from "../components/Img.jsx";
import { processImage } from "./imageTools.js";

/* ---------- Toasts ---------- */
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((msg, type = "ok") => {
    const id = Math.random();
    setItems((l) => [...l, { id, msg, type }]);
    setTimeout(() => setItems((l) => l.filter((x) => x.id !== id)), type === "error" ? 6000 : 2800);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {items.map((i) => (
          <div key={i.id} className={`adm-toast ${i.type}`}>{i.msg}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function errMsg(e) {
  const m = String((e && e.message) || "");
  if (e && (e.code === "42501" || e.statusCode === "403" || e.status === 401 || e.status === 403 || /row-level security|violates|not authorized|unauthorized/i.test(m)))
    return "لا تملك صلاحية الكتابة. تأكد من تشغيل ملف supabase.sql وأن بريد المسؤول فيه يطابق بريد حسابك.";
  if (e && e.code === "42P01") return "الجداول غير موجودة. شغّل ملف supabase.sql في Supabase ← SQL Editor.";
  if (/failed to fetch|network/i.test(m)) return "تعذّر الاتصال بخادم Supabase.";
  return m || "حدث خطأ غير متوقع.";
}

/* ---------- Modal ---------- */
export function Modal({ title, onClose, children, footer }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="adm-modal-back">
      <div className="adm-modal" role="dialog" aria-modal="true" aria-label={title}>
        <header>
          <h3>{title}</h3>
          <button type="button" className="adm-x" onClick={onClose} aria-label="إغلاق">×</button>
        </header>
        <div className="adm-modal-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </div>
    </div>
  );
}

/* ---------- Image picker ---------- */
export function ImagePicker({ value, onChange, maxSide = 1400, aspect = "3 / 2", keepAlpha = false, fallback = "", hint }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const pick = async (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast("اختر ملف صورة فقط.", "error");
    setBusy(true);
    try {
      onChange(await processImage(f, { maxSide, keepAlpha }));
    } catch (err) {
      toast(err.message || "تعذّرت معالجة الصورة.", "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-img">
      <div className="adm-img-preview" style={{ aspectRatio: aspect }}>
        <Img src={value || fallback} alt="" />
      </div>
      <div className="adm-img-actions">
        <button type="button" className="adm-btn" onClick={() => input.current.click()} disabled={busy}>
          {busy ? "جارٍ المعالجة…" : "رفع صورة"}
        </button>
        {value && (
          <button type="button" className="adm-btn adm-ghost" onClick={() => onChange("")}>
            {fallback ? "استعادة الافتراضية" : "إزالة الصورة"}
          </button>
        )}
        <input ref={input} type="file" accept="image/*" hidden onChange={pick} />
      </div>
      {hint && <small className="adm-hint">{hint}</small>}
    </div>
  );
}

/* ---------- Schema-driven form ---------- */
export function validate(schema, item) {
  for (const f of schema) {
    if (!f.required) continue;
    const v = item[f.key];
    if (f.type === "bi" || f.type === "bitext") {
      if (!v || !String(v.ar || "").trim() || !String(v.en || "").trim()) return `الحقل «${f.label}» مطلوب بالعربية والإنجليزية.`;
    } else if (v === undefined || v === null || String(v).trim() === "") return `الحقل «${f.label}» مطلوب.`;
  }
  return null;
}

// ينظّف القيم قبل الحفظ (حذف الفراغات، تحويل الوسوم)
export function normalize(schema, item) {
  const out = { ...item };
  schema.forEach((f) => {
    const v = out[f.key];
    if (f.type === "tags") out[f.key] = (Array.isArray(v) ? v : []).map((s) => String(s).trim()).filter(Boolean);
    else if (f.type === "bi" || f.type === "bitext") out[f.key] = { ar: String((v && v.ar) || "").trim(), en: String((v && v.en) || "").trim() };
    else if (typeof v === "string") out[f.key] = v.trim();
  });
  return out;
}

export function SchemaForm({ schema, value, onChange }) {
  const set = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className="adm-form">
      {schema.map((f) => {
        const label = (
          <span className="adm-label">
            {f.label}
            {f.required && <b> *</b>}
          </span>
        );
        const hint = f.hint ? <small className="adm-hint">{f.hint}</small> : null;
        const v = value[f.key];

        if (f.type === "image")
          return (
            <div className="adm-field" key={f.key}>
              {label}
              <ImagePicker value={v || ""} onChange={(x) => set(f.key, x)} maxSide={f.maxSide} aspect={f.aspect} keepAlpha={f.keepAlpha} fallback={f.fallback} hint={f.hint} />
            </div>
          );

        if (f.type === "bi" || f.type === "bitext") {
          const bv = v || { ar: "", en: "" };
          const Tag = f.type === "bitext" ? "textarea" : "input";
          const extra = f.type === "bitext" ? { rows: f.rows || 3 } : { type: "text" };
          return (
            <div className="adm-field" key={f.key}>
              {label}
              <div className="adm-bi">
                <label>
                  <small>العربية</small>
                  <Tag dir="rtl" value={bv.ar || ""} onChange={(e) => set(f.key, { ...bv, ar: e.target.value })} {...extra} />
                </label>
                <label>
                  <small>English</small>
                  <Tag dir="ltr" value={bv.en || ""} onChange={(e) => set(f.key, { ...bv, en: e.target.value })} {...extra} />
                </label>
              </div>
              {hint}
            </div>
          );
        }

        let control;
        if (f.type === "textarea") control = <textarea rows={f.rows || 4} dir={f.ltr ? "ltr" : undefined} value={v || ""} onChange={(e) => set(f.key, e.target.value)} />;
        else if (f.type === "select")
          control = (
            <select value={v ?? ""} onChange={(e) => set(f.key, e.target.value)}>
              {f.options.map((o) => (
                <option key={o.v} value={o.v}>{o.l}</option>
              ))}
            </select>
          );
        else if (f.type === "number") control = <input type="number" dir="ltr" value={v ?? ""} onChange={(e) => set(f.key, e.target.value === "" ? "" : Number(e.target.value))} />;
        else if (f.type === "tags") control = <input type="text" dir="ltr" placeholder="React, Node.js, AWS" value={(Array.isArray(v) ? v : []).join(", ")} onChange={(e) => set(f.key, e.target.value.split(",").map((s) => s.replace(/^\s+/, "")))} />;
        else control = <input type="text" dir={f.ltr ? "ltr" : undefined} placeholder={f.placeholder} value={v || ""} onChange={(e) => set(f.key, e.target.value)} />;

        return (
          <label className="adm-field" key={f.key}>
            {label}
            {control}
            {hint}
          </label>
        );
      })}
    </div>
  );
}
