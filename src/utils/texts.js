// أدوات تعديل نصوص الصفحات (translations) من لوحة التحكم
export const clone = (o) => JSON.parse(JSON.stringify(o));

export function flatten(obj, prefix = "", out = {}) {
  Object.entries(obj).forEach(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") out[p] = v;
    else if (v && typeof v === "object") flatten(v, p, out);
  });
  return out;
}

export function setPath(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur?.[parts[i]];
    if (cur == null) return;
  }
  const last = parts[parts.length - 1];
  if (typeof cur[last] === "string") cur[last] = value;
}

export function applyOverrides(base, overrides, lang) {
  if (!Array.isArray(overrides) || overrides.length === 0) return base;
  const out = clone(base);
  overrides.forEach((o) => {
    const v = o && o[lang];
    if (o && o.k && typeof v === "string" && v.trim() !== "") setPath(out, o.k, v);
  });
  return out;
}
