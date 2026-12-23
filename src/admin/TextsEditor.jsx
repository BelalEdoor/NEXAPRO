import { useMemo, useState } from "react";
import translations from "../i18n/translations.js";
import { flatten } from "../utils/texts.js";
import { useContentAdmin } from "../context/ContentContext.jsx";
import { errMsg, useToast } from "./ui.jsx";

const AR = flatten(translations.ar);
const EN = flatten(translations.en);

const GROUPS = [
  { id: "home", label: "الرئيسية", keys: ["home"] },
  { id: "about", label: "من نحن", keys: ["about"] },
  { id: "services", label: "الخدمات", keys: ["services"] },
  { id: "team", label: "الفريق", keys: ["team"] },
  { id: "projects", label: "المشاريع", keys: ["projects"] },
  { id: "careers", label: "الوظائف", keys: ["careers"] },
  { id: "contact", label: "تواصل معنا", keys: ["contact"] },
  { id: "general", label: "عام (القائمة والتذييل)", keys: ["meta", "brand", "nav", "ui", "footer"] },
  { id: "notFound", label: "صفحة 404", keys: ["notFound"] },
];

// أسماء عربية مبسطة لمفاتيح النصوص (إن لم يوجد اسم يظهر المفتاح كما هو)
const NAMES = {
  home: "الرئيسية", about: "من نحن", services: "الخدمات", team: "الفريق", projects: "المشاريع", careers: "الوظائف", contact: "التواصل",
  notFound: "404", footer: "التذييل", nav: "القائمة", ui: "الواجهة", meta: "عنوان التبويب", brand: "اسم الشركة",
  title: "العنوان", sub: "الوصف", cta1: "الزر الأول", cta2: "الزر الثاني", t: "العنوان", d: "الوصف", q: "السؤال", a: "الجواب",
  servicesTitle: "عنوان قسم الخدمات", servicesSub: "وصف قسم الخدمات", allServices: "رابط كل الخدمات",
  projectsTitle: "عنوان قسم الأعمال", allProjects: "رابط كل المشاريع", whyTitle: "عنوان «كيف نعمل»", why: "خطوات العمل",
  testimonialsTitle: "عنوان آراء العملاء", ctaTitle: "عنوان الدعوة للتواصل", ctaSub: "وصف الدعوة للتواصل",
  story: "القصة", storyTitle: "عنوان القصة", missionTitle: "عنوان الرسالة", mission: "الرسالة", visionTitle: "عنوان الرؤية", vision: "الرؤية",
  valuesTitle: "عنوان القيم", values: "القيم", timelineTitle: "عنوان الرحلة", teamCta: "رابط الفريق",
  processTitle: "عنوان مراحل العمل", process: "مراحل العمل", join: "دعوة الانضمام", joinCta: "زر الوظائف",
  filters: "التصنيفات", client: "كلمة «العميل»", year: "كلمة «السنة»", empty: "رسالة عدم وجود نتائج",
  apply: "زر التقديم", perksTitle: "عنوان المزايا", perks: "المزايا", modalTitle: "عنوان نافذة التقديم", name: "حقل الاسم", email: "حقل البريد",
  link: "حقل الرابط", note: "حقل الملاحظة", send: "زر الإرسال", sent: "رسالة النجاح", sendError: "رسالة الخطأ", cancel: "زر الإلغاء", noJob: "نص «لم تجد وظيفة»",
  subject: "حقل نوع الطلب", subjects: "أنواع الطلب", message: "حقل الرسالة", required: "رسالة الحقل المطلوب", invalidEmail: "رسالة البريد الخاطئ",
  emailLabel: "عنوان البريد", phoneLabel: "عنوان الهاتف", addressLabel: "عنوان العنوان", hoursLabel: "عنوان ساعات العمل", faqTitle: "عنوان الأسئلة الشائعة", faq: "الأسئلة الشائعة",
  back: "زر العودة", tagline: "الشعار النصي", links: "عنوان الروابط", rights: "حقوق النشر", theme: "تبديل الوضع", lang: "زر اللغة", menu: "القائمة", close: "إغلاق", dark: "الوضع الداكن", light: "الوضع الفاتح",
  all: "الكل", web: "ويب", mobile: "جوال", ai: "ذكاء اصطناعي", iot: "إنترنت الأشياء", eng: "الهندسة", design: "التصميم", biz: "الأعمال",
};
const labelOf = (path) =>
  path
    .split(".")
    .map((p) => (/^\d+$/.test(p) ? `#${+p + 1}` : NAMES[p] || p))
    .join(" ← ");

export default function TextsEditor() {
  const { raw, save } = useContentAdmin();
  const toast = useToast();
  const [gid, setGid] = useState("home");
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState({}); // path -> { ar, en }
  const [busy, setBusy] = useState(false);

  const saved = useMemo(() => Object.fromEntries((raw.texts || []).map((o) => [o.k, o])), [raw.texts]);
  const group = GROUPS.find((g) => g.id === gid);
  const paths = Object.keys(AR).filter((p) => group.keys.includes(p.split(".")[0]));
  const shown = q.trim()
    ? paths.filter((p) => (AR[p] + EN[p] + labelOf(p) + p).toLowerCase().includes(q.trim().toLowerCase()))
    : paths;

  const cur = (p) => {
    const d = draft[p];
    const s = saved[p];
    return { ar: d?.ar ?? s?.ar ?? AR[p], en: d?.en ?? s?.en ?? EN[p] };
  };
  const set = (p, lang, v) => setDraft((d) => ({ ...d, [p]: { ...cur(p), ...(d[p] || {}), [lang]: v } }));
  const reset = (p) => setDraft((d) => ({ ...d, [p]: { ar: AR[p], en: EN[p] } }));
  const changedCount = Object.keys(draft).length;

  const submit = async () => {
    setBusy(true);
    try {
      const map = { ...saved };
      Object.entries(draft).forEach(([p, v]) => {
        const ar = (v.ar ?? AR[p]).trim();
        const en = (v.en ?? EN[p]).trim();
        if (ar === AR[p] && en === EN[p]) delete map[p];
        else map[p] = { k: p, ar: ar || AR[p], en: en || EN[p] };
      });
      await save("texts", Object.values(map));
      setDraft({});
      toast("تم حفظ النصوص");
    } catch (e) {
      toast(errMsg(e), "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <div className="adm-head">
        <div>
          <h1>نصوص الصفحات</h1>
          <p className="adm-muted">عدّل أي نص في الموقع بالعربية والإنجليزية. اترك الحقل كما هو أو اضغط «الأصل» للعودة للنص الافتراضي.</p>
        </div>
        <button className="adm-btn adm-primary" onClick={submit} disabled={busy || changedCount === 0}>
          {busy ? "جارٍ الحفظ…" : `حفظ التغييرات${changedCount ? ` (${changedCount})` : ""}`}
        </button>
      </div>

      <div className="adm-tabs" role="tablist">
        {GROUPS.map((g) => (
          <button key={g.id} role="tab" aria-selected={gid === g.id} className={gid === g.id ? "on" : ""} onClick={() => setGid(g.id)}>{g.label}</button>
        ))}
      </div>
      <input className="adm-search" placeholder="ابحث في النصوص…" value={q} onChange={(e) => setQ(e.target.value)} />

      <div className="adm-texts">
        {shown.map((p) => {
          const v = cur(p);
          const changed = v.ar !== AR[p] || v.en !== EN[p];
          const long = AR[p].length > 70 || EN[p].length > 70;
          const Tag = long ? "textarea" : "input";
          const extra = long ? { rows: 3 } : { type: "text" };
          return (
            <div key={p} className={`adm-text ${changed ? "changed" : ""}`}>
              <div className="adm-text-head">
                <strong>{labelOf(p)}</strong>
                {changed && <button type="button" className="adm-link" onClick={() => reset(p)}>الأصل</button>}
              </div>
              <div className="adm-bi">
                <label><small>العربية</small><Tag dir="rtl" value={v.ar} onChange={(e) => set(p, "ar", e.target.value)} {...extra} /></label>
                <label><small>English</small><Tag dir="ltr" value={v.en} onChange={(e) => set(p, "en", e.target.value)} {...extra} /></label>
              </div>
            </div>
          );
        })}
        {shown.length === 0 && <p className="adm-empty">لا توجد نتائج.</p>}
      </div>
    </section>
  );
}
