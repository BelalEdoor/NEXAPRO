import { uid } from "./imageTools.js";

const bi = (ar = "", en = "") => ({ ar, en });

export const DEPTS = [
  { v: "eng", l: "الهندسة" },
  { v: "ai", l: "الذكاء الاصطناعي" },
  { v: "design", l: "التصميم" },
  { v: "biz", l: "الأعمال" },
];
export const CATS = [
  { v: "web", l: "ويب" },
  { v: "mobile", l: "جوال" },
  { v: "ai", l: "ذكاء اصطناعي" },
  { v: "iot", l: "إنترنت الأشياء" },
];
export const ICONS = [
  { v: "code", l: "برمجة" },
  { v: "phone", l: "جوال" },
  { v: "brain", l: "ذكاء اصطناعي" },
  { v: "cloud", l: "سحابة" },
  { v: "pen", l: "تصميم" },
  { v: "compass", l: "استشارات" },
  { v: "briefcase", l: "أعمال" },
  { v: "globe", l: "عالمي" },
];

export const teamSchema = [
  { key: "img", type: "image", label: "الصورة الشخصية", maxSide: 900, aspect: "4 / 5", hint: "الأفضل صورة عمودية بنسبة 4:5." },
  { key: "name", type: "bi", label: "الاسم", required: true },
  { key: "role", type: "bi", label: "المسمى الوظيفي", required: true },
  { key: "bio", type: "bitext", label: "نبذة قصيرة", rows: 2 },
];

export const projectSchema = [
  { key: "img", type: "image", label: "صورة المشروع", maxSide: 1400, aspect: "3 / 2", hint: "الأفضل صورة بنسبة 3:2." },
  { key: "title", type: "bi", label: "اسم المشروع", required: true },
  { key: "client", type: "bi", label: "العميل" },
  { key: "desc", type: "bitext", label: "وصف المشروع", required: true },
  { key: "cat", type: "select", label: "التصنيف", options: CATS },
  { key: "year", type: "number", label: "السنة" },
  { key: "tags", type: "tags", label: "التقنيات المستخدمة", hint: "افصل بينها بفاصلة." },
];

export const serviceSchema = [
  { key: "icon", type: "select", label: "الأيقونة", options: ICONS },
  { key: "title", type: "bi", label: "اسم الخدمة", required: true },
  { key: "desc", type: "bitext", label: "وصف الخدمة", required: true },
];

export const jobSchema = [
  { key: "title", type: "bi", label: "المسمى الوظيفي", required: true },
  { key: "dept", type: "select", label: "القسم", options: DEPTS },
  { key: "type", type: "bi", label: "نوع الدوام", hint: "مثال: دوام كامل / Full-time" },
  { key: "place", type: "bi", label: "مكان العمل", hint: "مثال: عن بُعد / Remote" },
  { key: "level", type: "bi", label: "الخبرة المطلوبة", hint: "مثال: 3+ سنوات / 3+ years" },
  { key: "desc", type: "bitext", label: "وصف الوظيفة", required: true },
];

export const statSchema = [
  { key: "n", type: "text", label: "الرقم", required: true, ltr: true, hint: "مثال: 120+ أو 98%" },
  { key: "label", type: "bi", label: "الوصف", required: true },
];

export const timelineSchema = [
  { key: "year", type: "text", label: "السنة", required: true, ltr: true },
  { key: "ar", type: "textarea", label: "النص بالعربية", required: true, rows: 2 },
  { key: "en", type: "textarea", label: "النص بالإنجليزية", required: true, rows: 2, ltr: true },
];

export const testimonialSchema = [
  { key: "name", type: "bi", label: "اسم العميل", required: true },
  { key: "role", type: "bi", label: "منصبه وشركته", required: true },
  { key: "quote", type: "bitext", label: "الرأي", required: true },
];

export const contactSchema = [
  { key: "email", type: "text", label: "البريد الإلكتروني", ltr: true },
  { key: "phone", type: "text", label: "رقم الهاتف", ltr: true },
  { key: "address", type: "bi", label: "العنوان" },
  { key: "hours", type: "bi", label: "ساعات العمل" },
];

export const socialSchema = [
  { key: "facebook", type: "text", label: "Facebook", ltr: true, placeholder: "https://facebook.com/..." },
  { key: "instagram", type: "text", label: "Instagram", ltr: true, placeholder: "https://instagram.com/..." },
  { key: "linkedin", type: "text", label: "LinkedIn", ltr: true, placeholder: "https://linkedin.com/company/..." },
  { key: "x", type: "text", label: "X (Twitter)", ltr: true, placeholder: "https://x.com/..." },
  { key: "github", type: "text", label: "GitHub", ltr: true, placeholder: "https://github.com/..." },
  { key: "youtube", type: "text", label: "YouTube", ltr: true, placeholder: "https://youtube.com/@..." },
  { key: "whatsapp", type: "text", label: "WhatsApp", ltr: true, placeholder: "https://wa.me/970599000000" },
];

export const imagesSchema = [
  { key: "logo", type: "image", label: "شعار الموقع", maxSide: 512, aspect: "3 / 1", keepAlpha: true, hint: "يظهر في أعلى الموقع وأسفله بدل الشعار الافتراضي. الأفضل PNG/SVG بخلفية شفافة." },
  { key: "about1", type: "image", label: "صورة «من نحن» الكبيرة", maxSide: 1400, aspect: "4 / 3", fallback: "/images/about/office-1.svg" },
  { key: "about2", type: "image", label: "صورة «من نحن» الصغيرة", maxSide: 1400, aspect: "4 / 3", fallback: "/images/about/office-2.svg" },
];

export const newTeam = () => ({ id: uid(), img: "", name: bi(), role: bi(), bio: bi() });
export const newProject = () => ({ id: uid(), img: "", title: bi(), client: bi(), desc: bi(), cat: "web", year: new Date().getFullYear(), tags: [] });
export const newService = () => ({ id: uid(), icon: "code", title: bi(), desc: bi() });
export const newJob = () => ({ id: uid(), dept: "eng", title: bi(), type: bi("دوام كامل", "Full-time"), place: bi("عن بُعد", "Remote"), level: bi(), desc: bi() });
export const newStat = () => ({ id: uid(), n: "", label: bi() });
export const newTimeline = () => ({ id: uid(), year: String(new Date().getFullYear()), ar: "", en: "" });
export const newTestimonial = () => ({ id: uid(), name: bi(), role: bi(), quote: bi() });
