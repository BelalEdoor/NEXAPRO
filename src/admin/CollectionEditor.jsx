import { useState } from "react";
import Img from "../components/Img.jsx";
import { useContentAdmin } from "../context/ContentContext.jsx";
import { Modal, SchemaForm, errMsg, normalize, useToast, validate } from "./ui.jsx";
import { commitImages, deleteStale, imageIdsOf } from "./imageTools.js";

// محرر عام لقائمة عناصر (فريق، مشاريع، وظائف…)
export default function CollectionEditor({ title, help, contentKey, schema, makeNew, itemTitle, itemSub, thumbKey, addLabel = "إضافة عنصر", ltrTitle = false }) {
  const { raw, save } = useContentAdmin();
  const toast = useToast();
  const list = raw[contentKey];
  const [editing, setEditing] = useState(null); // { item, index }  (index = -1 للعنصر الجديد)
  const [busy, setBusy] = useState(false);

  const persist = async (next, okMsg = "تم الحفظ") => {
    try {
      await save(contentKey, next);
      toast(okMsg);
      return true;
    } catch (e) {
      toast(errMsg(e), "error");
      return false;
    }
  };

  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    persist(next, "تم تغيير الترتيب");
  };

  const toggle = (i) => {
    const next = list.map((x, k) => (k === i ? { ...x, hidden: !x.hidden } : x));
    persist(next, next[i].hidden ? "تم إخفاء العنصر من الموقع" : "تم إظهار العنصر في الموقع");
  };

  const remove = async (i) => {
    if (!window.confirm("حذف هذا العنصر نهائيًا؟")) return;
    const item = list[i];
    if (await persist(list.filter((_, k) => k !== i), "تم الحذف")) await deleteStale(imageIdsOf(schema, item));
  };

  const submit = async () => {
    const { item, index } = editing;
    const clean = normalize(schema, item);
    const problem = validate(schema, clean);
    if (problem) return toast(problem, "error");
    setBusy(true);
    try {
      const old = index >= 0 ? list[index] : {};
      const { value, stale } = await commitImages(schema, clean, old);
      const next = index >= 0 ? list.map((x, k) => (k === index ? value : x)) : [...list, value];
      if (await persist(next, index >= 0 ? "تم حفظ التعديلات" : "تمت الإضافة")) {
        await deleteStale(stale);
        setEditing(null);
      }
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
        <button className="adm-btn adm-primary" onClick={() => setEditing({ item: makeNew(), index: -1 })}>+ {addLabel}</button>
      </div>

      {list.length === 0 && <p className="adm-empty">لا توجد عناصر بعد.</p>}

      <ul className="adm-list">
        {list.map((item, i) => (
          <li key={item.id ?? i} className={item.hidden ? "is-hidden" : ""}>
            {thumbKey && <Img src={item[thumbKey]} alt="" className="adm-thumb" />}
            <div className="adm-list-main">
              <strong dir={ltrTitle ? "ltr" : undefined}>{itemTitle(item) || "(بدون عنوان)"}</strong>
              {itemSub && <span className="adm-muted">{itemSub(item)}</span>}
              {item.hidden && <em className="adm-badge">مخفي عن الموقع</em>}
            </div>
            <div className="adm-actions">
              <button className="adm-icon" title="أعلى" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
              <button className="adm-icon" title="أسفل" onClick={() => move(i, 1)} disabled={i === list.length - 1}>↓</button>
              <button className="adm-btn adm-sm adm-ghost" onClick={() => toggle(i)}>{item.hidden ? "إظهار" : "إخفاء"}</button>
              <button className="adm-btn adm-sm" onClick={() => setEditing({ item: JSON.parse(JSON.stringify(item)), index: i })}>تعديل</button>
              <button className="adm-btn adm-sm adm-danger" onClick={() => remove(i)}>حذف</button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <Modal
          title={editing.index >= 0 ? "تعديل العنصر" : addLabel}
          onClose={() => !busy && setEditing(null)}
          footer={
            <>
              <button className="adm-btn adm-primary" onClick={submit} disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ"}</button>
              <button className="adm-btn adm-ghost" onClick={() => setEditing(null)} disabled={busy}>إلغاء</button>
            </>
          }
        >
          <SchemaForm schema={schema} value={editing.item} onChange={(item) => setEditing((e) => ({ ...e, item }))} />
        </Modal>
      )}
    </section>
  );
}
