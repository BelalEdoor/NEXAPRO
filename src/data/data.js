// كل البيانات ثنائية اللغة { ar, en } — عدّل النصوص والصور من هنا بسهولة.
// الصور في مجلد public/images ويمكنك استبدالها بنفس الاسم أو تغيير المسار هنا.

export const team = [
  { id: 1, name: { ar: "عمر حداد", en: "Omar Haddad" }, role: { ar: "الرئيس التنفيذي والمؤسس", en: "CEO & Founder" }, img: "/images/team/member-1.svg", bio: { ar: "بنى ثلاث شركات تقنية وقاد فرقًا في أربع دول.", en: "Built three tech companies and led teams across four countries." } },
  { id: 2, name: { ar: "لينا سعيد", en: "Lina Saeed" }, role: { ar: "المدير التقني", en: "Chief Technology Officer" }, img: "/images/team/member-2.svg", bio: { ar: "تشرف على البنية التقنية وجودة الكود.", en: "Owns our architecture and engineering quality." } },
  { id: 3, name: { ar: "يوسف خليل", en: "Yousef Khalil" }, role: { ar: "رئيس التصميم", en: "Head of Design" }, img: "/images/team/member-3.svg", bio: { ar: "يصمم تجارب يفهمها المستخدم من أول نظرة.", en: "Designs experiences people understand at first glance." } },
  { id: 4, name: { ar: "سارة ناصر", en: "Sara Nasser" }, role: { ar: "قائدة الذكاء الاصطناعي", en: "Lead AI Engineer" }, img: "/images/team/member-4.svg", bio: { ar: "تحوّل البيانات إلى قرارات قابلة للتنفيذ.", en: "Turns raw data into decisions teams can act on." } },
  { id: 5, name: { ar: "خالد منصور", en: "Khaled Mansour" }, role: { ar: "رئيس المنتج", en: "Head of Product" }, img: "/images/team/member-5.svg", bio: { ar: "يربط احتياج العميل بخارطة الطريق.", en: "Connects customer needs to the roadmap." } },
  { id: 6, name: { ar: "مايا عزيز", en: "Maya Aziz" }, role: { ar: "مديرة التسويق", en: "Marketing Lead" }, img: "/images/team/member-6.svg", bio: { ar: "تروي قصة الشركة وتبني علاقات مع العملاء.", en: "Tells our story and builds customer relationships." } },
];

export const projects = [
  { id: 1, cat: "web", title: { ar: "لوحة تحكم لوجستية", en: "Logistics Command Center" }, client: { ar: "شركة نقل إقليمية", en: "Regional freight company" }, year: 2025, img: "/images/projects/project-1.svg", desc: { ar: "لوحة لحظية تتابع 1,200 شاحنة وتقلل التأخير بنسبة 31%.", en: "A live dashboard tracking 1,200 trucks that cut delays by 31%." }, tags: ["React", "Node.js", "PostgreSQL"] },
  { id: 2, cat: "mobile", title: { ar: "تطبيق توصيل الطلبات", en: "Neighborhood Delivery App" }, client: { ar: "سلسلة مطاعم", en: "Restaurant group" }, year: 2025, img: "/images/projects/project-2.svg", desc: { ar: "تطبيق iOS وAndroid بأكثر من 80 ألف تحميل في أول ثلاثة أشهر.", en: "iOS and Android app with 80k+ downloads in its first three months." }, tags: ["React Native", "Firebase"] },
  { id: 3, cat: "iot", title: { ar: "خريطة تتبع الأصول", en: "Asset Tracking Map" }, client: { ar: "مصنع إلكترونيات", en: "Electronics manufacturer" }, year: 2024, img: "/images/projects/project-3.svg", desc: { ar: "حساسات IoT تعرض موقع كل أصل داخل المصنع على خريطة واحدة.", en: "IoT sensors show every asset's location on a single factory map." }, tags: ["ESP32", "MQTT", "Mapbox"] },
  { id: 4, cat: "ai", title: { ar: "مساعد دعم العملاء", en: "Customer Support Assistant" }, client: { ar: "بنك رقمي", en: "Digital bank" }, year: 2025, img: "/images/projects/project-4.svg", desc: { ar: "مساعد ذكي يجيب بالعربية والإنجليزية ويحل 64% من الطلبات تلقائيًا.", en: "A bilingual assistant that resolves 64% of requests automatically." }, tags: ["Python", "LLM", "FastAPI"] },
  { id: 5, cat: "ai", title: { ar: "تحليلات المبيعات التنبؤية", en: "Predictive Sales Analytics" }, client: { ar: "متجر إلكتروني", en: "E-commerce retailer" }, year: 2024, img: "/images/projects/project-5.svg", desc: { ar: "نماذج تتوقع الطلب الأسبوعي وتقلل المخزون الراكد.", en: "Models forecast weekly demand and reduce dead stock." }, tags: ["Python", "scikit-learn", "Power BI"] },
  { id: 6, cat: "web", title: { ar: "منصة تسوق متعددة البائعين", en: "Multi-vendor Marketplace" }, client: { ar: "مجموعة تجزئة", en: "Retail group" }, year: 2024, img: "/images/projects/project-6.svg", desc: { ar: "سوق إلكتروني يضم 300 بائع مع دفع محلي وتوصيل مدمج.", en: "A marketplace of 300 sellers with local payments and built-in delivery." }, tags: ["Next.js", "Stripe", "AWS"] },
];

export const services = [
  { id: "web", icon: "code", title: { ar: "تطوير مواقع وأنظمة الويب", en: "Web Platforms" }, desc: { ar: "مواقع وأنظمة سريعة وآمنة تنمو مع عملك.", en: "Fast, secure web products that scale with your business." } },
  { id: "mobile", icon: "phone", title: { ar: "تطبيقات الجوال", en: "Mobile Apps" }, desc: { ar: "تطبيقات iOS وAndroid بتجربة سلسة وأداء عالٍ.", en: "iOS and Android apps with smooth UX and strong performance." } },
  { id: "ai", icon: "brain", title: { ar: "الذكاء الاصطناعي والبيانات", en: "AI & Data" }, desc: { ar: "نماذج وتحليلات تحوّل بياناتك إلى قرارات.", en: "Models and analytics that turn your data into decisions." } },
  { id: "cloud", icon: "cloud", title: { ar: "الحوسبة السحابية وDevOps", en: "Cloud & DevOps" }, desc: { ar: "بنية سحابية مؤتمتة وموثوقة وبتكلفة مدروسة.", en: "Automated, reliable cloud infrastructure at a sensible cost." } },
  { id: "design", icon: "pen", title: { ar: "تصميم تجربة المستخدم", en: "UI/UX Design" }, desc: { ar: "من الأبحاث إلى النماذج الأولية والتصميم النهائي.", en: "From research to prototypes to the final interface." } },
  { id: "consult", icon: "compass", title: { ar: "الاستشارات التقنية", en: "Tech Consulting" }, desc: { ar: "نراجع فكرتك ونحدد أفضل مسار تقني لتنفيذها.", en: "We review your idea and map the best technical path." } },
];

export const jobs = [
  { id: 1, dept: "eng", title: { ar: "مهندس واجهات أمامية (React)", en: "Frontend Engineer (React)" }, type: { ar: "دوام كامل", en: "Full-time" }, place: { ar: "عن بُعد", en: "Remote" }, level: { ar: "3+ سنوات", en: "3+ years" }, desc: { ar: "ستبني واجهات سريعة ومتاحة بالعربية والإنجليزية بالتعاون مع فريق التصميم.", en: "Build fast, accessible bilingual interfaces alongside the design team." } },
  { id: 2, dept: "eng", title: { ar: "مهندس Backend (Node.js)", en: "Backend Engineer (Node.js)" }, type: { ar: "دوام كامل", en: "Full-time" }, place: { ar: "هجين", en: "Hybrid" }, level: { ar: "4+ سنوات", en: "4+ years" }, desc: { ar: "تصميم واجهات برمجية وخدمات قابلة للتوسع وقواعد بيانات موثوقة.", en: "Design scalable APIs, services and dependable databases." } },
  { id: 3, dept: "ai", title: { ar: "مهندس تعلّم آلة", en: "Machine Learning Engineer" }, type: { ar: "دوام كامل", en: "Full-time" }, place: { ar: "عن بُعد", en: "Remote" }, level: { ar: "2+ سنوات", en: "2+ years" }, desc: { ar: "تدريب ونشر نماذج تخدم عملاء حقيقيين في بيئة الإنتاج.", en: "Train and deploy models that serve real customers in production." } },
  { id: 4, dept: "design", title: { ar: "مصمم منتجات UI/UX", en: "Product Designer (UI/UX)" }, type: { ar: "دوام كامل", en: "Full-time" }, place: { ar: "هجين", en: "Hybrid" }, level: { ar: "3+ سنوات", en: "3+ years" }, desc: { ar: "قيادة التصميم من الفكرة إلى التسليم مع دعم كامل للغتين واتجاهي الكتابة.", en: "Lead design from idea to handoff with full RTL and LTR support." } },
  { id: 5, dept: "biz", title: { ar: "مسؤول تطوير أعمال", en: "Business Development Associate" }, type: { ar: "دوام كامل", en: "Full-time" }, place: { ar: "في المكتب", en: "On-site" }, level: { ar: "1+ سنة", en: "1+ year" }, desc: { ar: "بناء علاقات مع الشركات وتحويل الاهتمام إلى مشاريع.", en: "Build relationships with companies and turn interest into projects." } },
  { id: 6, dept: "eng", title: { ar: "متدرب هندسة برمجيات", en: "Software Engineering Intern" }, type: { ar: "تدريب", en: "Internship" }, place: { ar: "هجين", en: "Hybrid" }, level: { ar: "طلاب وخريجون جدد", en: "Students & new grads" }, desc: { ar: "ثلاثة أشهر على مشاريع حقيقية مع مرشد مخصص.", en: "Three months on real projects with a dedicated mentor." } },
];

export const stats = [
  { n: "120+", label: { ar: "مشروع مُسلَّم", en: "projects delivered" } },
  { n: "45", label: { ar: "عميل في 9 دول", en: "clients in 9 countries" } },
  { n: "28", label: { ar: "مهندس ومصمم", en: "engineers and designers" } },
  { n: "98%", label: { ar: "عملاء يعودون لنا", en: "clients who come back" } },
];

export const timeline = [
  { year: "2020", ar: "بدأت NEXA PRO بثلاثة مؤسسين وأول عميل.", en: "NEXA PRO starts with three founders and one client." },
  { year: "2021", ar: "افتتحنا فريق التصميم وأطلقنا أول تطبيق جوال.", en: "We open the design team and ship our first mobile app." },
  { year: "2023", ar: "أضفنا وحدة الذكاء الاصطناعي والبيانات.", en: "We add an AI and data practice." },
  { year: "2025", ar: "وصلنا إلى 28 موظفًا وعملاء في 9 دول.", en: "We reach 28 people and clients in 9 countries." },
];

export const testimonials = [
  { name: { ar: "ريم الأحمد", en: "Reem Al-Ahmad" }, role: { ar: "مديرة العمليات، شركة نقل", en: "COO, freight company" }, quote: { ar: "سلّموا في الموعد وشرحوا كل قرار تقني بلغة نفهمها.", en: "They delivered on time and explained every technical decision in plain language." } },
  { name: { ar: "جمال فريد", en: "Jamal Farid" }, role: { ar: "مؤسس، متجر إلكتروني", en: "Founder, online retailer" }, quote: { ar: "تحليلاتهم قلّلت المخزون الراكد في أول فصل.", en: "Their analytics cut our dead stock within the first quarter." } },
];

export const contact = {
  email: "hello@nexapro.example",
  phone: "+970 599 000 000",
  address: { ar: "رام الله، فلسطين — شارع الإرسال", en: "Ramallah, Palestine — Al-Irsal Street" },
  hours: { ar: "الأحد – الخميس، 9 ص – 5 م", en: "Sun – Thu, 9am – 5pm" },
};
