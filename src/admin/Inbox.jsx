import { useCallback, useEffect, useState } from "react";
import { supa } from "../supabase/client.js";
import { errMsg, useToast } from "./ui.jsx";

const fmt = (iso) => {
  try {
    return new Date(iso).toLocaleString("ar", { dateStyle: "medium", timeStyle: "short" });
  } catch (e) {
    return "";
  }
};

// صندوق الوارد: kind = "messages" (رسائل التواصل) أو "applications" (طلبات التوظيف)
export default function Inbox({ kind, onChange }) {
  const toast = useToast();
  const [items, setItems] = useState(null);
  const isMsg = kind === "messages";

  const load = useCallback(async () => {
    setItems(null);
    const { data, error } = await supa.from(kind).select("*").order("created_at", { ascending: false }).limit(300);
    if (error) {
      toast(errMsg(error), "error");
      setItems([]);
    } else setItems(data);
  }, [kind, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const setRead = async (it, read) => {
    const { error } = await supa.from(kind).update({ read }).eq("id", it.id);
    if (error) return toast(errMsg(error), "error");
    setItems((l) => l.map((x) => (x.id === it.id ? { ...x, read } : x)));
    onChange && onChange();
  };

  const remove = async (it) => {
    if (!window.confirm("حذف هذا العنصر نهائيًا؟")) return;
    const { error } = await supa.from(kind).delete().eq("id", it.id);
    if (error) return toast(errMsg(error), "error");
    setItems((l) => l.filter((x) => x.id !== it.id));
    onChange && onChange();
    toast("تم الحذف");
  };

  return (
    <section>
      <div className="adm-head">
        <div>
          <h1>{isMsg ? "رسائل التواصل" : "طلبات التوظيف"}</h1>
          <p className="adm-muted">{isMsg ? "الرسائل القادمة من صفحة «تواصل معنا»." : "الطلبات القادمة من زر «قدّم الآن» في صفحة الوظائف."}</p>
        </div>
        <button className="adm-btn" onClick={load}>تحديث</button>
      </div>

      {items === null && <p className="adm-empty">جارٍ التحميل…</p>}
      {items && items.length === 0 && <p className="adm-empty">لا توجد {isMsg ? "رسائل" : "طلبات"} حتى الآن.</p>}

      <ul className="adm-inbox">
        {(items || []).map((it) => (
          <li key={it.id} className={it.read ? "" : "unread"}>
            <div className="adm-inbox-top">
              <div>
                <strong>{it.name}</strong> {!it.read && <em className="adm-badge new">جديد</em>}
                <div className="adm-muted" dir="ltr" style={{ textAlign: "start" }}>
                  <a href={`mailto:${it.email}`}>{it.email}</a>
                </div>
              </div>
              <span className="adm-muted">{fmt(it.created_at)}</span>
            </div>
            {isMsg ? <p className="adm-pill">{it.subject}</p> : <p className="adm-pill">{it.job_title}</p>}
            {isMsg ? <p className="adm-msg">{it.message}</p> : (
              <>
                {it.link && <p dir="ltr" style={{ textAlign: "start" }}><a href={it.link} target="_blank" rel="noopener noreferrer">{it.link}</a></p>}
                {it.note && <p className="adm-msg">{it.note}</p>}
              </>
            )}
            <div className="adm-actions">
              <a className="adm-btn adm-sm" href={`mailto:${it.email}`}>رد بالبريد</a>
              <button className="adm-btn adm-sm adm-ghost" onClick={() => setRead(it, !it.read)}>{it.read ? "تعليم كغير مقروء" : "تعليم كمقروء"}</button>
              <button className="adm-btn adm-sm adm-danger" onClick={() => remove(it)}>حذف</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
