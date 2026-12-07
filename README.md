# NEXA PRO — موقع شركة ناشئة / Startup Website

React + Vite + React Router. عربي/إنجليزي (RTL/LTR) ووضع فاتح/داكن.

## التشغيل / Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # ناتج البناء في dist/
```

## الصفحات / Pages
الرئيسية `/` · من نحن `/about` · الخدمات `/services` · الفريق `/team` · المشاريع `/projects` · الوظائف `/careers` · تواصل `/contact`

## التعديل / Customize
| ماذا | أين |
|---|---|
| النصوص (عربي/إنجليزي) | `src/i18n/translations.js` |
| الفريق والمشاريع والوظائف والخدمات ومعلومات التواصل | `src/data/data.js` |
| الألوان والخطوط | المتغيرات أعلى `src/index.css` |
| الصور | `public/images/` — استبدل ملفات SVG بصورك (JPG/PNG/WebP) وغيّر المسار في `data.js` |

### الصور
- الفريق: `public/images/team/member-1..6.svg` (نسبة 4:5)
- المشاريع: `public/images/projects/project-1..6.svg` (نسبة 3:2)
- من نحن: `public/images/about/office-1..3.svg` (نسبة 4:3)

مثال: ضع `omar.jpg` في `public/images/team/` ثم غيّر `img` في `data.js` إلى `"/images/team/omar.jpg"`.

### النماذج
نموذج التواصل ونموذج التقديم على الوظائف لا يرسلان بيانات حاليًا (واجهة فقط). ابحث عن `TODO` في `pages/Contact.jsx` و`pages/Careers.jsx` واربطهما بخدمة مثل Formspree أو EmailJS أو الخادم الخاص بك.

> البيانات والأسماء والأرقام في الموقع أمثلة افتراضية، عدّلها لتناسب شركتك.
