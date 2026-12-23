import { useState } from "react";
import { useContentAdmin } from "../context/ContentContext.jsx";
import { SchemaForm, errMsg, normalize, useToast } from "./ui.jsx";
import { commitImages, deleteStale } from "./imageTools.js";

// محرر لكائنات مفردة (معلومات التواصل، الروابط، الصور). groups = [{ key, heading, schema }]
export default function ObjectEditor({ title, help, groups }) {
  const { raw, save } = useContentAdmin();
  const toast = useToast();
  const [draft, setDraft] = useState(() => Object.fromEntries(groups.map((g) => [g.key, JSON.parse(JSON.stringify(raw[g.key] || {}))])));
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      let stale = [];
      const next = {};
      for (const g of groups) {
        const clean = normalize(g.schema, draft[g.key]);
        const r = await commitImages(g.schema, clean, raw[g.key] || {});
        next[g.key] = r.value;
        stale = stale.concat(r.stale);
      }
      for (const g of groups) await save(g.key, next[g.key]);
      setDraft(JSON.parse(JSON.stringify(next)));
      await deleteStale(stale);
      toast("تم الحفظ");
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
          <h1>{title}</h1>
          {help && <p className="adm-muted">{help}</p>}
        </div>
        <button className="adm-btn adm-primary" onClick={submit} disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ التغييرات"}</button>
      </div>
      {groups.map((g) => (
        <div className="adm-card" key={g.key}>
          {g.heading && <h2>{g.heading}</h2>}
          <SchemaForm schema={g.schema} value={draft[g.key]} onChange={(v) => setDraft((d) => ({ ...d, [g.key]: v }))} />
        </div>
      ))}
    </section>
  );
}
