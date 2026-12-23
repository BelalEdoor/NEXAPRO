import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, Route, Routes, useOutletContext } from "react-router-dom";
import "./admin.css";
import Logo from "../components/Logo.jsx";
import { useApp } from "../context/AppContext.jsx";
import { useContentAdmin } from "../context/ContentContext.jsx";
import { ADMIN_EMAIL, isConfigured } from "../supabase/config.js";
import { supa, authMessage, login, logout, watchAuth } from "./auth.js";
import { ToastProvider } from "./ui.jsx";
import CollectionEditor from "./CollectionEditor.jsx";
import ObjectEditor from "./ObjectEditor.jsx";
import TextsEditor from "./TextsEditor.jsx";
import Inbox from "./Inbox.jsx";
import Settings from "./Settings.jsx";
import * as S from "./schemas.js";

const catLabel = (v) => (S.CATS.find((c) => c.v === v) || {}).l || v;
const deptLabel = (v) => (S.DEPTS.find((c) => c.v === v) || {}).l || v;

/* ---------------- شاشة الإعداد (قبل ضبط Supabase) ---------------- */
function SetupNeeded() {
  return (
    <div className="admin adm-center" dir="rtl" lang="ar">
      <div className="adm-card adm-narrow">
        <h1>لوحة التحكم غير مفعّلة بعد</h1>
        <p>لتفعيلها اتبع الخطوات التالية (مرة واحدة فقط):</p>
        <ol className="adm-steps">
          <li>أنشئ مشروعًا مجانيًا في <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">Supabase</a>.</li>
          <li>شغّل محتوى الملف <code dir="ltr">supabase.sql</code> في <b>SQL Editor</b> (بعد كتابة بريدك فيه).</li>
          <li>أنشئ مستخدمًا واحدًا في <b>Authentication ← Users</b> وأوقف التسجيل الجديد.</li>
          <li>انسخ <b>Project URL</b> و<b>anon key</b> إلى الملف <code dir="ltr">src/supabase/config.js</code>.</li>
          <li>ارفع التعديلات إلى GitHub ثم افتح هذه الصفحة من جديد.</li>
        </ol>
        <p className="adm-muted">الشرح التفصيلي موجود في ملف <code dir="ltr">README.md</code>. إلى ذلك الحين يعمل الموقع بالبيانات الافتراضية.</p>
        <Link className="adm-btn" to="/">العودة للموقع</Link>
      </div>
    </div>
  );
}

/* ---------------- تسجيل الدخول ---------------- */
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(authMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin adm-center" dir="rtl" lang="ar">
      <form className="adm-card adm-narrow" onSubmit={submit}>
        <div className="adm-login-logo"><Logo size={44} /></div>
        <h1>تسجيل دخول المسؤول</h1>
        <label className="adm-field"><span className="adm-label">البريد الإلكتروني</span><input type="email" dir="ltr" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></label>
        <label className="adm-field"><span className="adm-label">كلمة المرور</span><input type="password" dir="ltr" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {error && <p className="adm-error">{error}</p>}
        <button className="adm-btn adm-primary" disabled={busy}>{busy ? "جارٍ الدخول…" : "دخول"}</button>
        <small className="adm-hint">نسيت كلمة المرور؟ غيّرها من Supabase ← Authentication ← Users.</small>
        <Link className="adm-link" to="/">العودة للموقع</Link>
      </form>
    </div>
  );
}

/* ---------------- لوحة المعلومات ---------------- */
function Dashboard() {
  const { raw } = useContentAdmin();
  const { counts } = useOutletContext();
  const hid = (k) => raw[k].filter((x) => x.hidden).length;
  const cards = [
    ["/admin/messages", "رسائل جديدة", counts.messages, "unread"],
    ["/admin/applications", "طلبات توظيف جديدة", counts.applications, "unread"],
    ["/admin/team", "أعضاء الفريق", raw.team.length, ""],
    ["/admin/projects", "المشاريع", raw.projects.length, ""],
    ["/admin/jobs", "الوظائف", raw.jobs.length - hid("jobs"), hid("jobs") ? `${hid("jobs")} مخفية` : "منشورة"],
    ["/admin/services", "الخدمات", raw.services.length, ""],
  ];
  const quick = [
    ["/admin/team", "إضافة موظف"],
    ["/admin/jobs", "إضافة وظيفة"],
    ["/admin/projects", "إضافة مشروع"],
    ["/admin/texts", "تعديل نصوص الصفحات"],
    ["/admin/images", "تغيير الصور والشعار"],
    ["/admin/contact", "بيانات التواصل"],
  ];
  return (
    <section>
      <div className="adm-head">
        <div>
          <h1>لوحة التحكم</h1>
          <p className="adm-muted">أدر محتوى موقع NEXA PRO بدون الرجوع للكود. التعديلات تظهر في الموقع فورًا (قد تحتاج المتصفحات تحديث الصفحة).</p>
        </div>
        <Link className="adm-btn" to="/">فتح الموقع</Link>
      </div>
      <div className="adm-cards">
        {cards.map(([to, label, n, note]) => (
          <Link key={to} to={to} className={`adm-stat ${note === "unread" && n > 0 ? "alert" : ""}`}>
            <b>{n ?? "…"}</b>
            <span>{label}</span>
            {note && note !== "unread" && <small>{note}</small>}
          </Link>
        ))}
      </div>
      <div className="adm-card">
        <h2>إجراءات سريعة</h2>
        <div className="adm-row">
          {quick.map(([to, label]) => (
            <Link key={to} to={to} className="adm-btn adm-ghost">{label}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- الهيكل العام ---------------- */
const NAV = [
  { to: "/admin", label: "لوحة التحكم", end: true },
  { to: "/admin/messages", label: "رسائل التواصل", badge: "messages" },
  { to: "/admin/applications", label: "طلبات التوظيف", badge: "applications" },
  { group: "المحتوى" },
  { to: "/admin/team", label: "الفريق" },
  { to: "/admin/projects", label: "المشاريع" },
  { to: "/admin/jobs", label: "الوظائف" },
  { to: "/admin/services", label: "الخدمات" },
  { to: "/admin/testimonials", label: "آراء العملاء" },
  { to: "/admin/stats", label: "الأرقام والإحصائيات" },
  { to: "/admin/timeline", label: "رحلة الشركة" },
  { group: "الموقع" },
  { to: "/admin/texts", label: "نصوص الصفحات" },
  { to: "/admin/images", label: "الصور والشعار" },
  { to: "/admin/contact", label: "التواصل والروابط" },
  { to: "/admin/settings", label: "الإعدادات" },
];

function Layout({ user }) {
  const { theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState({ messages: null, applications: null });

  const refreshCounts = useCallback(async () => {
    const one = async (k) => {
      const { count } = await supa.from(k).select("id", { count: "exact", head: true }).eq("read", false);
      return count || 0;
    };
    setCounts({ messages: await one("messages"), applications: await one("applications") });
  }, []);

  useEffect(() => {
    refreshCounts();
  }, [refreshCounts]);

  useEffect(() => {
    const prev = document.title;
    document.title = "لوحة التحكم — NEXA PRO";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="admin" dir="rtl" lang="ar">
      <header className="adm-top">
        <button className="adm-icon adm-menu" onClick={() => setOpen((o) => !o)} aria-label="القائمة">☰</button>
        <Link to="/admin" className="adm-brand"><Logo size={30} /><span>لوحة التحكم</span></Link>
        <div className="adm-top-end">
          <span className="adm-muted adm-user" dir="ltr">{user.email}</span>
          <button className="adm-btn adm-sm adm-ghost" onClick={toggleTheme}>{theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}</button>
          <button className="adm-btn adm-sm adm-ghost" onClick={logout}>خروج</button>
        </div>
      </header>
      <div className="adm-body">
        <nav className={`adm-nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {NAV.map((n, i) =>
            n.group ? (
              <p key={i} className="adm-group">{n.group}</p>
            ) : (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? "active" : "")}>
                {n.label}
                {n.badge && counts[n.badge] > 0 && <em className="adm-count">{counts[n.badge]}</em>}
              </NavLink>
            )
          )}
        </nav>
        <main className="adm-main">
          <Outlet context={{ counts, refreshCounts }} />
        </main>
      </div>
    </div>
  );
}

function InboxRoute({ kind }) {
  const { refreshCounts } = useOutletContext();
  return <Inbox kind={kind} onChange={refreshCounts} />;
}

/* ---------------- البوابة ---------------- */
function Gate() {
  const [user, setUser] = useState(undefined);
  useEffect(() => watchAuth(setUser), []);

  if (user === undefined) return <div className="boot" aria-busy="true" />;
  if (!user) return <Login />;
  if (ADMIN_EMAIL && (user.email || "").toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return (
      <div className="admin adm-center" dir="rtl" lang="ar">
        <div className="adm-card adm-narrow">
          <h1>غير مصرّح</h1>
          <p>هذا الحساب ليس حساب مسؤول الموقع.</p>
          <button className="adm-btn" onClick={logout}>تسجيل الخروج</button>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/admin" element={<Layout user={user} />}>
        <Route index element={<Dashboard />} />
        <Route path="messages" element={<InboxRoute kind="messages" />} />
        <Route path="applications" element={<InboxRoute kind="applications" />} />
        <Route
          path="team"
          element={<CollectionEditor key="team" title="الفريق" help="أضف أعضاء الفريق أو عدّلهم أو احذفهم. الترتيب هنا هو ترتيب الظهور في الموقع." contentKey="team" schema={S.teamSchema} makeNew={S.newTeam} addLabel="إضافة موظف" thumbKey="img" itemTitle={(x) => x.name?.ar || x.name?.en} itemSub={(x) => x.role?.ar} />}
        />
        <Route
          path="projects"
          element={<CollectionEditor key="projects" title="المشاريع" help="تظهر أول 3 مشاريع في الصفحة الرئيسية." contentKey="projects" schema={S.projectSchema} makeNew={S.newProject} addLabel="إضافة مشروع" thumbKey="img" itemTitle={(x) => x.title?.ar || x.title?.en} itemSub={(x) => `${catLabel(x.cat)} · ${x.year ?? ""}`} />}
        />
        <Route
          path="jobs"
          element={<CollectionEditor key="jobs" title="الوظائف" help="استخدم «إخفاء» لإيقاف وظيفة مؤقتًا بدون حذفها (مثلًا بعد اكتمال التوظيف)." contentKey="jobs" schema={S.jobSchema} makeNew={S.newJob} addLabel="إضافة وظيفة" itemTitle={(x) => x.title?.ar || x.title?.en} itemSub={(x) => `${deptLabel(x.dept)} · ${x.type?.ar ?? ""} · ${x.place?.ar ?? ""}`} />}
        />
        <Route
          path="services"
          element={<CollectionEditor key="services" title="الخدمات" contentKey="services" schema={S.serviceSchema} makeNew={S.newService} addLabel="إضافة خدمة" itemTitle={(x) => x.title?.ar || x.title?.en} itemSub={(x) => x.desc?.ar} />}
        />
        <Route
          path="testimonials"
          element={<CollectionEditor key="testimonials" title="آراء العملاء" contentKey="testimonials" schema={S.testimonialSchema} makeNew={S.newTestimonial} addLabel="إضافة رأي" itemTitle={(x) => x.name?.ar || x.name?.en} itemSub={(x) => x.role?.ar} />}
        />
        <Route
          path="stats"
          element={<CollectionEditor key="stats" title="الأرقام والإحصائيات" help="الأرقام الظاهرة تحت العنوان الرئيسي وفي صفحة «من نحن»." contentKey="stats" schema={S.statSchema} makeNew={S.newStat} addLabel="إضافة رقم" ltrTitle itemTitle={(x) => x.n} itemSub={(x) => x.label?.ar} />}
        />
        <Route
          path="timeline"
          element={<CollectionEditor key="timeline" title="رحلة الشركة" help="المحطات الظاهرة في صفحة «من نحن»." contentKey="timeline" schema={S.timelineSchema} makeNew={S.newTimeline} addLabel="إضافة محطة" ltrTitle itemTitle={(x) => x.year} itemSub={(x) => x.ar} />}
        />
        <Route path="texts" element={<TextsEditor />} />
        <Route
          path="images"
          element={<ObjectEditor key="images" title="الصور والشعار" help="صور الفريق والمشاريع تُغيَّر من صفحتيهما. هنا شعار الموقع وصور صفحة «من نحن»." groups={[{ key: "images", schema: S.imagesSchema }]} />}
        />
        <Route
          path="contact"
          element={<ObjectEditor key="contact" title="التواصل والروابط" help="تظهر في صفحة «تواصل معنا» وفي أسفل الموقع. اترك رابط الشبكة فارغًا لإخفائها." groups={[{ key: "contact", heading: "بيانات التواصل", schema: S.contactSchema }, { key: "social", heading: "حسابات التواصل الاجتماعي", schema: S.socialSchema }]} />}
        />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}

export default function AdminApp() {
  if (!isConfigured || !supa) return <SetupNeeded />;
  return (
    <ToastProvider>
      <Gate />
    </ToastProvider>
  );
}
