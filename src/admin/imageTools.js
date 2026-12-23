import { supa } from "../supabase/client.js";
import { SUPABASE_URL, BUCKET } from "../supabase/config.js";

// الصور تُرفع إلى Supabase Storage (مستودع عام) ويُحفظ رابطها في المحتوى
const PREFIX = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`;
const MAX_CHARS = 1800000; // ≈ 1.3MB بعد الضغط

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const isStorageUrl = (v) => typeof v === "string" && v.startsWith(PREFIX);
const pathOf = (url) => decodeURIComponent(url.slice(PREFIX.length).split("?")[0]);

function loadImg(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("تعذّر قراءة الصورة. جرّب صيغة JPG أو PNG أو WebP."));
    };
    img.src = url;
  });
}

// يصغّر الصورة ويضغطها ويرجع data URL (للمعاينة قبل الحفظ)
export async function processImage(file, { maxSide = 1400, keepAlpha = false } = {}) {
  if (file.type === "image/svg+xml") {
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(await file.text());
    if (url.length > MAX_CHARS) throw new Error("ملف SVG كبير جدًا.");
    return url;
  }
  const img = await loadImg(file);
  const base = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * base);
  const h = Math.round(img.naturalHeight * base);
  const type = keepAlpha ? "image/webp" : "image/jpeg";
  let q = 0.86;
  let scale = 1;
  for (let i = 0; i < 10; i++) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext("2d");
    if (!keepAlpha) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL(type, q);
    if (url.length <= MAX_CHARS) return url;
    if (q > 0.55) q -= 0.12;
    else scale *= 0.8;
  }
  throw new Error("الصورة كبيرة جدًا حتى بعد الضغط. اختر صورة أصغر.");
}

// يرفع data URL إلى Storage ويرجع الرابط العام
export async function uploadImage(dataUrl) {
  const blob = await (await fetch(dataUrl)).blob();
  const type = (blob.type || "image/jpeg").split(";")[0];
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/svg+xml": "svg", "image/gif": "gif" }[type] || "jpg";
  const path = `${uid()}.${ext}`;
  const { error } = await supa.storage.from(BUCKET).upload(path, blob, { contentType: type, cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return supa.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

// يحذف ملفات الصور (القائمة روابط) من Storage — يتجاهل أي رابط ليس من مستودعنا
export async function deleteStale(urls) {
  const paths = [...new Set(urls.filter(isStorageUrl).map(pathOf))];
  if (paths.length === 0) return;
  try {
    await supa.storage.from(BUCKET).remove(paths);
  } catch (e) {
    console.warn(e);
  }
}

// كل روابط الصور المستخدمة داخل أي كائن
export function collectUrls(v, set = new Set()) {
  if (typeof v === "string") {
    if (isStorageUrl(v)) set.add(v);
  } else if (Array.isArray(v)) v.forEach((x) => collectUrls(x, set));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => collectUrls(x, set));
  return set;
}

// كل ملفات المستودع (روابط عامة)
export async function listBucketUrls() {
  const { data, error } = await supa.storage.from(BUCKET).list("", { limit: 1000 });
  if (error) throw error;
  return (data || []).filter((f) => f.name && f.id).map((f) => supa.storage.from(BUCKET).getPublicUrl(f.name).data.publicUrl);
}

// يرفع الصور الجديدة (data:) ويستبدلها بروابطها، ويرجع الروابط القديمة المستبدلة لحذفها
export async function commitImages(schema, item, old = {}) {
  const out = { ...item };
  const stale = [];
  for (const f of schema) {
    if (f.type !== "image") continue;
    const nv = item[f.key] || "";
    const ov = old[f.key] || "";
    if (nv.startsWith("data:")) out[f.key] = await uploadImage(nv);
    if (isStorageUrl(ov) && out[f.key] !== ov) stale.push(ov);
  }
  return { value: out, stale };
}

export const imageIdsOf = (schema, item) =>
  schema
    .filter((f) => f.type === "image")
    .map((f) => item[f.key])
    .filter(isStorageUrl);
