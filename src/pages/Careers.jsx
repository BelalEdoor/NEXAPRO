import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import { isConfigured } from "../supabase/config.js";
import { sendApplication } from "../supabase/forms.js";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

const depts = ["all", "eng", "ai", "design", "biz"];

function ApplyModal({ job, onClose }) {
  const { t, L } = useApp();
  const c = t.careers;
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const first = useRef(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // حقل وهمي لصيد الروبوتات: إن امتلأ نتجاهل الطلب بصمت
    if (fd.get("website")) return setSent(true);
    if (!isConfigured) return setSent(true);
    setBusy(true);
    setFailed(false);
    try {
      await sendApplication({
        jobId: job.id,
        jobTitle: `${job.title.ar} / ${job.title.en}`,
        name: fd.get("name"),
        email: fd.get("email"),
        link: fd.get("link"),
        note: fd.get("note"),
      });
      setSent(true);
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={c.modalTitle}>
        <button className="icon-btn modal-x" onClick={onClose} aria-label={t.ui.close}><Icon name="x" /></button>
        <h2>{L(job.title)}</h2>
        <p className="muted">{c.modalTitle}</p>
        {sent ? (
          <p className="notice"><Icon name="check" /> {c.sent}</p>
        ) : (
          <form onSubmit={submit} className="form">
            <label>{c.name}<input ref={first} required name="name" autoComplete="name" /></label>
            <label>{c.email}<input required type="email" name="email" autoComplete="email" dir="ltr" /></label>
            <label>{c.link}<input required type="url" name="link" placeholder="https://" dir="ltr" /></label>
            <label>{c.note}<textarea rows="4" name="note" /></label>
            <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            {failed && <p className="err">{c.sendError}</p>}
            <div className="form-actions">
              <button type="submit" className="btn" disabled={busy}>{c.send}</button>
              <button type="button" className="btn btn-ghost" onClick={onClose}>{c.cancel}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Careers() {
  const { t, L } = useApp();
  const c = t.careers;
  const { jobs, contact } = useContent();
  const [dept, setDept] = useState("all");
  const [active, setActive] = useState(null);
  const list = dept === "all" ? jobs : jobs.filter((j) => j.dept === dept);

  return (
    <>
      <PageHero title={c.title} sub={c.sub} />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist">
            {depts.map((d) => (
              <button key={d} role="tab" aria-selected={dept === d} className={dept === d ? "chip on" : "chip"} onClick={() => setDept(d)}>
                {c.filters[d]}
              </button>
            ))}
          </div>

          <ul className="jobs">
            {list.length === 0 && <li className="muted">{c.empty}</li>}
            {list.map((j) => (
              <li key={j.id} className="job">
                <div className="job-main">
                  <h3>{L(j.title)}</h3>
                  <p className="muted">{L(j.desc)}</p>
                </div>
                <ul className="job-meta">
                  <li><Icon name="briefcase" size={16} />{L(j.type)}</li>
                  <li><Icon name="pin" size={16} />{L(j.place)}</li>
                  <li><Icon name="clock" size={16} />{L(j.level)}</li>
                </ul>
                <button className="btn btn-sm" onClick={() => setActive(j)}>{c.apply}</button>
              </li>
            ))}
          </ul>

          <p className="muted nojob">
            {c.noJob} <a href={`mailto:${contact.email}`} className="text-link">{contact.email}</a>
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="mb">{c.perksTitle}</h2>
          <ul className="values">
            {c.perks.map((p) => (
              <li key={p.t}>
                <h3>{p.t}</h3>
                <p className="muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {active && <ApplyModal job={active} onClose={() => setActive(null)} />}
    </>
  );
}
