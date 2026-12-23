import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isConfigured } from "../supabase/config.js";
import { getRows } from "../supabase/rest.js";
import * as D from "../data/data.js";

// المحتوى القادم من لوحة التحكم (جدول content في Supabase). إن لم يوجد يُستخدم src/data/data.js
const CACHE_KEY = "nexa-content-v1";
const LISTS = ["team", "projects", "services", "jobs", "stats", "timeline", "testimonials"];

export const DEFAULTS = {
  team: D.team,
  projects: D.projects,
  services: D.services,
  jobs: D.jobs,
  stats: D.stats,
  timeline: D.timeline,
  testimonials: D.testimonials,
  contact: D.contact,
  social: {},
  images: {},
  texts: [],
};

function readCache() {
  try {
    const s = localStorage.getItem(CACHE_KEY);
    return s ? JSON.parse(s) : null;
  } catch (e) {
    return null;
  }
}
function writeCache(v) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(v));
  } catch (e) {}
}

function merge(remote) {
  const out = {};
  Object.keys(DEFAULTS).forEach((k) => {
    const r = remote ? remote[k] : undefined;
    if (LISTS.includes(k) || k === "texts") out[k] = Array.isArray(r) ? r : DEFAULTS[k];
    else out[k] = r && typeof r === "object" ? { ...DEFAULTS[k], ...r } : DEFAULTS[k];
  });
  return out;
}

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [remote, setRemote] = useState(readCache);
  const [ready, setReady] = useState(!isConfigured || readCache() !== null);

  const reload = useCallback(async () => {
    if (!isConfigured) return;
    try {
      const rows = await getRows("content", "key,value");
      const data = Object.fromEntries(rows.map((r) => [r.key, r.value]));
      setRemote(data);
      writeCache(data);
    } catch (e) {
      console.warn("NEXA PRO: تعذّر تحميل المحتوى، سيتم استخدام البيانات الافتراضية.", e);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const save = useCallback(async (key, value) => {
    const clean = JSON.parse(JSON.stringify(value));
    const { supa } = await import("../supabase/client.js");
    const { error } = await supa.from("content").upsert({ key, value: clean, updated_at: new Date().toISOString() });
    if (error) throw error;
    setRemote((r) => {
      const n = { ...(r || {}), [key]: clean };
      writeCache(n);
      return n;
    });
  }, []);

  const replaceAll = useCallback(async (data) => {
    const clean = JSON.parse(JSON.stringify(data || {}));
    const { supa } = await import("../supabase/client.js");
    const del = await supa.from("content").delete().neq("key", "");
    if (del.error) throw del.error;
    const rows = Object.entries(clean).map(([key, value]) => ({ key, value }));
    if (rows.length) {
      const { error } = await supa.from("content").upsert(rows);
      if (error) throw error;
    }
    setRemote(clean);
    writeCache(clean);
  }, []);

  const raw = useMemo(() => merge(remote), [remote]);
  const pub = useMemo(() => {
    const out = { ...raw };
    LISTS.forEach((k) => {
      out[k] = raw[k].filter((x) => !x.hidden);
    });
    return out;
  }, [raw]);

  const value = useMemo(() => ({ raw, pub, ready, save, replaceAll, reload }), [raw, pub, ready, save, replaceAll, reload]);

  if (!ready) return <div className="boot" aria-busy="true" />;
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

// للموقع العام (العناصر المخفية مستبعدة)
export const useContent = () => useContext(ContentContext).pub;
// للوحة التحكم (كل العناصر + دوال الحفظ)
export const useContentAdmin = () => useContext(ContentContext);
