import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import { isConfigured } from "../supabase/config.js";
import { sendMessage } from "../supabase/forms.js";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

export default function Contact() {
  const { t, L } = useApp();
  const { contact } = useContent();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", subject: 0, message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [trap, setTrap] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = c.required;
    if (!form.email.trim()) err.email = c.required;
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = c.invalidEmail;
    if (!form.message.trim()) err.message = c.required;
    setErrors(err);
    if (Object.keys(err).length === 0) {
      // حقل وهمي لصيد الروبوتات: إن امتلأ نتجاهل الرسالة بصمت
      if (trap || !isConfigured) return setSent(true);
      setBusy(true);
      setFailed(false);
      try {
        await sendMessage({ name: form.name, email: form.email, subject: c.subjects[form.subject], message: form.message });
        setSent(true);
      } catch (error) {
        console.error(error);
        setFailed(true);
      } finally {
        setBusy(false);
      }
    }
  };

  return (
    <>
      <PageHero title={c.title} sub={c.sub} />

      <section className="section">
        <div className="container contact-grid">
          {sent ? (
            <p className="notice"><Icon name="check" /> {c.sent}</p>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <label>
                {c.name}
                <input value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />
                {errors.name && <span className="err">{errors.name}</span>}
              </label>
              <label>
                {c.email}
                <input value={form.email} onChange={set("email")} type="email" dir="ltr" autoComplete="email" aria-invalid={!!errors.email} />
                {errors.email && <span className="err">{errors.email}</span>}
              </label>
              <label>
                {c.subject}
                <select value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: Number(e.target.value) }))}>
                  {c.subjects.map((s, i) => <option key={i} value={i}>{s}</option>)}
                </select>
              </label>
              <label>
                {c.message}
                <textarea rows="6" value={form.message} onChange={set("message")} aria-invalid={!!errors.message} />
                {errors.message && <span className="err">{errors.message}</span>}
              </label>
              <input className="hp" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex="-1" autoComplete="off" aria-hidden="true" />
              {failed && <p className="err">{c.sendError}</p>}
              <button type="submit" className="btn" disabled={busy}>{c.send}</button>
            </form>
          )}

          <aside className="info">
            <ul>
              <li><Icon name="mail" /><div><strong>{c.emailLabel}</strong><a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>
              <li><Icon name="call" /><div><strong>{c.phoneLabel}</strong><a href={`tel:${contact.phone.replace(/\s/g, "")}`} dir="ltr">{contact.phone}</a></div></li>
              <li><Icon name="pin" /><div><strong>{c.addressLabel}</strong><span>{L(contact.address)}</span></div></li>
              <li><Icon name="clock" /><div><strong>{c.hoursLabel}</strong><span>{L(contact.hours)}</span></div></li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container narrow">
          <h2 className="mb">{c.faqTitle}</h2>
          <div className="faq">
            {c.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<Icon name="plus" size={18} className="faq-plus" /></summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
