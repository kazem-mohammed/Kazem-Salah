/* Portfolio data: sections + every live project. */
const SECTIONS = [
 {
  "id": "furniture",
  "num": "01",
  "title": {
   "en": "Furniture & furnishings",
   "ar": "أثاث ومفروشات"
  },
  "lead": {
   "en": "Thirteen showroom sites for Port Said furniture shops — bedrooms, dining, sitting rooms and Damyati pieces, each with its own design, photos and a WhatsApp button on every item.",
   "ar": "١٣ موقع لمعارض أثاث في بورسعيد — غرف نوم وسفرة وأنتريهات وأثاث دمياطي، كل واحد بتصميم مختلف وصور وزرار واتساب على كل قطعة."
  },
  "icon": "sofa"
 },
 {
  "id": "food",
  "num": "02",
  "title": {
   "en": "Restaurants & cafés",
   "ar": "مطاعم وكافيهات"
  },
  "lead": {
   "en": "Digital menus and WhatsApp ordering for two restaurants and three cafés, including a full owner dashboard for Sett El Sham.",
   "ar": "منيوهات رقمية وطلبات واتساب لمطعمين وتلات كافيهات، منها لوحة تحكم كاملة لست الشام."
  },
  "icon": "cup"
 },
 {
  "id": "apps",
  "num": "03",
  "title": {
   "en": "Apps & platforms",
   "ar": "تطبيقات ومنصات"
  },
  "lead": {
   "en": "Product builds with accounts, dashboards and real data: Masarak, PhishScope, Sharik, Oroud and Travel Port Said.",
   "ar": "منصات ومشاريع منتجات بحسابات ولوحات تحكم وبيانات حقيقية: مسارك، فيجي سكوب، شريك، عروض، وترافيل بورسعيد."
  },
  "icon": "phone"
 },
 {
  "id": "other",
  "num": "04",
  "title": {
   "en": "Other websites",
   "ar": "مواقع تانية"
  },
  "lead": {
   "en": "The rest: a Luxor tours site, a daily-habits site, and this portfolio.",
   "ar": "الباقي: موقع رحلات لوكسور، موقع عاداتي، والبورتفوليو ده."
  },
  "icon": "globe"
 }
];

const PROJECTS = [
 {
  "id": "masarak",
  "group": "sites",
  "featured": true,
  "filters": [
   "featured",
   "apps"
  ],
  "cover": "assets/img/projects/masarak.jpg",
  "name": "Masarak",
  "nameAr": "مسارك",
  "url": "https://masarak-global-preview.kazemsalah77.workers.dev/",
  "source": "https://github.com/phishscope-ops/degreepath-ai",
  "cat": {
   "en": "Web App · AI",
   "ar": "تطبيق ويب · ذكاء اصطناعي"
  },
  "role": {
   "en": "Design, Development & ML",
   "ar": "تصميم وتطوير وذكاء اصطناعي"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  },
  "summary": {
   "en": "An Arabic-first platform that maps a student’s courses to skills, matches them to 49 career tracks, shows the skill gap and builds a free learning roadmap.",
   "ar": "منصة عربية أولًا تربط مواد الطالب بالمهارات، وتطابقها مع ٤٩ مسارًا وظيفيًا، وتوضح الفجوة المهارية وتبني خطة تعلم مجانية."
  },
  "about": {
   "en": "Masarak is a full course-to-career platform for Egyptian students. A rule dictionary plus a trained TF-IDF / logistic-regression model (F1 0.87) extracts skills from 261 faculty courses across 4 departments, matches them against 49 job specializations, computes the skill gap and suggests free learning roadmaps. It includes student accounts, an admin dashboard and a daily jobs feed with hundreds of real openings.",
   "ar": "مسارك منصة متكاملة من المادة الدراسية إلى الوظيفة للطلاب في مصر. يستخرج المهارات من ٢٦١ مادة في ٤ كليات عبر قاموس قواعد ونموذج TF-IDF / انحدار لوجستي مدرّب (بدقة F1 تساوي 0.87)، ويطابقها مع ٤٩ تخصصًا وظيفيًا، ويحسب الفجوة المهارية ويقترح خطط تعلم مجانية. تشمل المنصة حسابات للطلاب ولوحة تحكم للمشرف وموجز وظائف يومي بمئات الوظائف الحقيقية."
  },
  "features": {
   "en": [
    "49 career tracks with 3-stage free learning maps",
    "261 faculty courses mapped to skills across 4 departments",
    "ML skill extraction: rule dictionary + TF-IDF / logistic regression (F1 0.87)",
    "Daily jobs feed with hundreds of live openings",
    "Student accounts, profiles and an owner admin dashboard",
    "Arabic-first RTL interface, mobile-first"
   ],
   "ar": [
    "٤٩ مسارًا وظيفيًا بخطط تعلم مجانية من ٣ مراحل",
    "٢٦١ مادة جامعية مرتبطة بالمهارات في ٤ كليات",
    "استخراج المهارات بالذكاء الاصطناعي: قاموس قواعد + TF-IDF / انحدار لوجستي (F1 تساوي 0.87)",
    "موجز وظائف يومي بمئات الوظائف الحقيقية",
    "حسابات للطلاب ولوحة تحكم للمشرف",
    "واجهة عربية أولًا مصممة للجوال"
   ]
  },
  "tech": [
   "Python",
   "Flask",
   "PostgreSQL",
   "scikit-learn",
   "JavaScript",
   "Render"
  ],
  "section": "apps"
 },
 {
  "id": "phishscope",
  "group": "sites",
  "featured": true,
  "filters": [
   "featured",
   "apps"
  ],
  "cover": "assets/img/projects/phishscope.jpg",
  "name": "PhishScope",
  "nameAr": "فيجي سكوب",
  "url": "https://phishscope-api-ltt0.onrender.com/",
  "source": "https://github.com/phishscope-ops",
  "cat": {
   "en": "Cybersecurity · AI",
   "ar": "أمن سيبراني · ذكاء اصطناعي"
  },
  "role": {
   "en": "Backend & ML · graduation team project",
   "ar": "باك إند وذكاء اصطناعي · مشروع تخرج جماعي"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  },
  "summary": {
   "en": "The graduation anti-phishing project: an Android app and web scanner that check SMS, links, emails and QR codes with ML models and a live risk engine.",
   "ar": "مشروع التخرج لمكافحة التصيّد: تطبيق أندرويد وفحص ويب يتحققان من الرسائل والروابط والإيميلات ورموز QR بنماذج ذكاء اصطناعي ومحرك تقييم مخاطر مباشر."
  },
  "about": {
   "en": "PhishScope scans incoming SMS and warns about phishing, checks URLs, emails and QR codes, ships a secure in-app browser that verifies every link before it opens, and includes a device scan. Kazem owns the scanning backend (URL / email / SMS + secure browser) and the ML layer: XGBoost classifiers trained on ~46.5k URLs and ~21.9k messages, combined with static analysis, domain intelligence, urlscan and URLhaus evidence.",
   "ar": "يفحص فيجي سكوب الرسائل الواردة ويحذر من التصيّد، ويتحقق من الروابط والإيميلات ورموز QR، ويحتوي متصفحًا آمنًا يفحص كل رابط قبل فتحه، إضافة إلى فحص للجهاز. يتولى كازم بناء محرك الفحص الخلفي (روابط / إيميلات / رسائل + المتصفح الآمن) وطبقة الذكاء الاصطناعي: نماذج XGBoost مدرّبة على نحو ٤٦.٥ ألف رابط و٢١.٩ ألف رسالة، مع التحليل الساكن وبيانات النطاقات وأدلة urlscan وURLhaus."
  },
  "features": {
   "en": [
    "SMS, URL, email and QR scanning with a decisive verdict",
    "Secure in-app browser that checks every link before opening",
    "XGBoost ML models trained on ~46.5k URLs and ~21.9k messages",
    "Android APK built with Flutter, Arabic UI",
    "FastAPI backend, PostgreSQL, daily model retraining",
    "Owner admin dashboard and SOC alerting"
   ],
   "ar": [
    "فحص الرسائل والروابط والإيميلات ورموز QR بحكم حاسم",
    "متصفح آمن داخل التطبيق يفحص كل رابط قبل فتحه",
    "نماذج XGBoost مدرّبة على ٤٦.٥ ألف رابط و٢١.٩ ألف رسالة",
    "تطبيق أندرويد مبني بـ Flutter بواجهة عربية",
    "باك إند FastAPI وقاعدة PostgreSQL وإعادة تدريب يومية",
    "لوحة تحكم للمالك وتنبيهات SOC"
   ]
  },
  "tech": [
   "Python",
   "FastAPI",
   "Flutter",
   "XGBoost",
   "PostgreSQL",
   "Render"
  ],
  "section": "apps"
 },
 {
  "id": "sharik",
  "group": "sites",
  "featured": true,
  "filters": [
   "featured",
   "apps"
  ],
  "cover": "assets/img/projects/sharik.jpg",
  "name": "Sharik",
  "nameAr": "شريك",
  "url": "https://sharik-hqsy.onrender.com/",
  "source": null,
  "cat": {
   "en": "B2B · SaaS",
   "ar": "أعمال · برمجيات"
  },
  "role": {
   "en": "Founder · Design & Development",
   "ar": "مؤسس · تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  },
  "summary": {
   "en": "A lead marketplace between companies: post a client you cannot serve, another company in the sector takes it, and both sides settle through the platform.",
   "ar": "سوق ليدز بين الشركات: انشر عميلًا لا تستطيع خدمته، وتأخذه شركة أخرى في نفس المجال، وكلاهما يُحاسب عبر المنصة."
  },
  "about": {
   "en": "Sharik is built for the client a company has to turn away. Leads are posted by sector — cars, real estate, air and sea freight, freelance services — and stay browsable without an account, with counts beside each filter and sorting by newest, commission or least competition. Client contact stays hidden until a company accepts the terms, chat strips phone numbers and links so the deal closes inside the platform, and every deal moves through stages with its commission locked at closing. Payouts, reputation ratings, an owner admin panel and accounts that sit under review until verified are all part of it. Arabic-first, running on Render with Neon Postgres.",
   "ar": "بُني شريك للعميل الذي تضطر الشركة لرفضه. تُنشر الليدز بحسب المجال — سيارات وعقارات وشحن جوي وبحري وخدمات فريلانس — ويمكن تصفحها دون حساب، مع عدد بجانب كل فلتر وترتيب بالأحدث أو العمولة أو الأقل منافسة. تبقى بيانات العميل مخفية حتى توافق الشركة على الشروط، وتُحذف الأرقام والروابط من المحادثة لتُغلق الصفقة داخل المنصة، وتمر كل صفقة بمراحل وعمولتها مثبتة عند الإغلاق. المستحقات والتقييمات ولوحة تحكم للمالك وحسابات تحت المراجعة حتى التوثيق كلها جزء منها. عربية أولًا، وتعمل على Render مع Neon Postgres."
  },
  "features": {
   "en": [
    "Lead board by sector with counts beside every filter",
    "Client contact hidden until a company accepts the terms",
    "Deal stages in “my deals”, plus payouts and reputation ratings",
    "In-platform chat that strips phone numbers and links",
    "Owner admin panel to verify companies and manage leads and deals",
    "Arabic-first RTL, mobile-first, email-code account recovery"
   ],
   "ar": [
    "لوحة ليدز بحسب المجال مع عدد بجانب كل فلتر",
    "بيانات العميل مخفية حتى توافق الشركة على الشروط",
    "مراحل الصفقات في \"صفقاتي\" مع المستحقات والتقييمات",
    "محادثة داخل المنصة تحذف الأرقام والروابط",
    "لوحة تحكم للمالك لتوثيق الشركات وإدارة الليدز والصفقات",
    "عربية أولًا ومصممة للجوال مع استعادة الحساب بكود على الإيميل"
   ]
  },
  "tech": [
   "Neon Postgres",
   "Render",
   "Arabic RTL",
   "InstaPay · Vodafone Cash"
  ],
  "section": "apps"
 },
 {
  "id": "travel",
  "group": "sites",
  "featured": true,
  "filters": [
   "featured",
   "sites",
   "apps"
  ],
  "cover": "assets/img/projects/travel-portsaid.jpg",
  "name": "Travel Port Said",
  "nameAr": "ترافيل بورسعيد",
  "url": "https://travelportsaid.surge.sh",
  "source": null,
  "cat": {
   "en": "Tourism · Web + Android",
   "ar": "سياحة · موقع وتطبيق"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A tourism guide to Port Said: 125 places with hours, cost and map links, three-day plans, ten transport lines, and a trip planner that builds a route from a budget.",
   "ar": "دليل سياحي لبورسعيد: ١٢٥ مكانًا بساعات الزيارة والتكلفة وروابط الخريطة، وخطط ثلاثة أيام، وعشرة خطوط مواصلات، ومخطط رحلة يبني مسارًا من ميزانية."
  },
  "about": {
   "en": "Everything a visitor needs in one place: sights, restaurants, hotels, shops and the beach, each with opening hours, the best time to go, how long it takes, what it costs and a map link. On top of that sit three-day itineraries, ten transport lines with fares, a safety and taxi section, and a trip planner that takes one to five days plus a budget and orders the places by priority. Arabic-first in royal blue, with an Android build that installs and works offline.",
   "ar": "كل ما يحتاجه الزائر في مكان واحد: أماكن سياحية ومطاعم وفنادق وأسواق والشاطئ، ولكل منها ساعات العمل وأفضل وقت للزيارة والمدة والتكلفة ورابط خريطة. وفوق ذلك خطط ثلاثة أيام، وعشرة خطوط مواصلات بأسعارها، وقسم للأمان والتاكسي، ومخطط رحلة يأخذ من يوم إلى خمسة أيام وميزانية ويرتب الأماكن بالأولوية. عربي أولًا باللون الأزرق الملكي، مع نسخة أندرويد تعمل دون إنترنت."
  },
  "features": {
   "en": [
    "125 places with hours, best time, duration, cost and map links",
    "Three-day itineraries and a 1-5 day trip planner built from a budget",
    "Ten transport lines with fares, plus a taxi and safety section",
    "Facts that could not be confirmed are flagged instead of stated as fact",
    "Android app that installs and runs offline",
    "Arabic-first RTL, fast static hosting"
   ],
   "ar": [
    "١٢٥ مكانًا بساعات العمل وأفضل وقت والمدة والتكلفة وروابط الخريطة",
    "خطط ثلاثة أيام ومخطط رحلة من يوم إلى خمسة أيام مبني على الميزانية",
    "عشرة خطوط مواصلات بأسعارها مع قسم للتاكسي والأمان",
    "المعلومات غير المؤكدة معلَّمة بدل تقديمها كحقيقة",
    "تطبيق أندرويد يعمل دون إنترنت",
    "عربية أولًا مع استضافة سريعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Android APK",
   "Surge"
  ],
  "section": "apps"
 },
 {
  "id": "luxor",
  "group": "sites",
  "featured": false,
  "filters": [
   "sites"
  ],
  "cover": "assets/img/projects/luxor.jpg",
  "name": "Luxor Horizon",
  "nameAr": "لوكسور هورايزون",
  "url": "https://phishscope-ops.github.io/luxor-horizon/",
  "source": "https://github.com/phishscope-ops/luxor-horizon",
  "cat": {
   "en": "Tourism · Website",
   "ar": "سياحة · موقع"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Luxor",
   "ar": "الأقصر"
  },
  "summary": {
   "en": "A cinematic private-tours site for Luxor: an animated dawn-to-night temple hero, nine filterable tours with hourly itineraries and a WhatsApp trip builder.",
   "ar": "موقع سينمائي لرحلات الأقصر الخاصة: غلاف متحرك للمعابد من الفجر إلى الليل، وتسع رحلات قابلة للتصفية ببرامج يومية مفصلة، ومُنشئ رحلات عبر واتساب."
  },
  "about": {
   "en": "Built to beat six competitor Luxor tour sites. The hero is a fully illustrated dawn-to-night scene of the Luxor skyline with animated sun, balloons and river. Nine private tours each have their own page with an hourly itinerary, and a trip-builder composes a ready WhatsApp message so the visitor books in one tap.",
   "ar": "بُني ليتفوق على ستة مواقع منافسة لرحلات الأقصر. الغلاف مشهد مرسوم بالكامل لأفق الأقصر من الفجر إلى الليل بشمس ومناطيد ونهر متحركة. تسع رحلات خاصة لكل منها صفحة ببرنامج يومي مفصّل، ومُنشئ رحلات يجهّز رسالة واتساب جاهزة ليحجز الزائر بضغطة واحدة."
  },
  "features": {
   "en": [
    "Animated dawn-to-night illustrated hero of the Luxor skyline",
    "Nine filterable private tours with hourly itinerary pages",
    "WhatsApp trip builder that composes the booking message",
    "Price transparency: every price printed on the card",
    "Fully responsive, fast static site on GitHub Pages"
   ],
   "ar": [
    "غلاف متحرك مرسوم لأفق الأقصر من الفجر إلى الليل",
    "تسع رحلات خاصة قابلة للتصفية بصفحات برامج يومية",
    "مُنشئ رحلات يجهّز رسالة الحجز عبر واتساب",
    "شفافية أسعار: كل سعر مطبوع على البطاقة",
    "موقع سريع متجاوب بالكامل على GitHub Pages"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "GitHub Pages"
  ],
  "section": "other"
 },
 {
  "id": "aadati",
  "group": "sites",
  "featured": false,
  "filters": [
   "sites",
   "apps"
  ],
  "cover": "assets/img/projects/aadati.jpg",
  "name": "Aadati",
  "nameAr": "عاداتي",
  "url": "https://kazem-mohammed.github.io/aadati/",
  "source": "https://github.com/kazem-mohammed/aadati",
  "cat": {
   "en": "Habit Tracker · Web App",
   "ar": "تتبع عادات · تطبيق ويب"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  },
  "summary": {
   "en": "A weekly habit tracker in Arabic and English: a Saturday-to-Friday grid, three ready-made schedules, a dashboard built from your own numbers, and no sign-in at all.",
   "ar": "متتبع عادات أسبوعي بالعربية والإنجليزية: جدول من السبت للجمعة، وثلاثة جداول جاهزة، وداشبورد مبني على أرقامك، ومن غير تسجيل دخول."
  },
  "about": {
   "en": "Aadati is one HTML file with no server and no account. The week runs Saturday to Friday, each habit has a box for every day, and the counter beside it shows how many days are done. A library of ready habits and three ready-made schedules get you started in one tap, or you build the table yourself habit by habit. The dashboard turns the marks into real figures: this week’s completion rate, the longest streak, the strongest day, the habits that need attention, and a bar for every day of the week. Everything is saved in the browser’s localStorage, so each visitor gets their own table, and the whole interface flips between Arabic RTL and English with one button.",
   "ar": "عاداتي ملف HTML واحد، بدون سيرفر وبدون حساب. الأسبوع يبدأ السبت وينتهي الجمعة، ولكل عادة مربع لكل يوم، والرقم بجانبها يوضح كم يومًا أتممت. مكتبة عادات جاهزة وثلاثة جداول جاهزة تبدأ بها بضغطة، أو تبني جدولك عادةً عادة. والداشبورد يحوّل العلامات إلى أرقام حقيقية: نسبة الإنجاز هذا الأسبوع، وأطول سلسلة، وأقوى يوم، والعادات التي تحتاج انتباه، وعمود لكل يوم في الأسبوع. كل شيء محفوظ في localStorage داخل المتصفح، فكل زائر له جدوله الخاص، والواجهة كلها تنقلب بين العربية والإنجليزية بزر واحد."
  },
  "features": {
   "en": [
    "Saturday-to-Friday grid with a done counter for every habit",
    "Three ready-made schedules plus a habit library to build your own",
    "Dashboard: weekly completion rate, longest streak, strongest day and per-day bars",
    "Per-habit progress and the habits that need attention",
    "Arabic RTL and English with one tap",
    "No sign-in, no server: data stays in the browser, free forever"
   ],
   "ar": [
    "جدول من السبت للجمعة مع عدّاد إنجاز لكل عادة",
    "ثلاثة جداول جاهزة ومكتبة عادات لبناء جدولك بنفسك",
    "داشبورد: نسبة الإنجاز الأسبوعية وأطول سلسلة وأقوى يوم وأعمدة لكل يوم",
    "تقدّم كل عادة على حدة والعادات التي تحتاج انتباه",
    "العربية والإنجليزية بضغطة واحدة",
    "بدون تسجيل دخول أو سيرفر: البيانات في المتصفح، ومجاني بالكامل"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "LocalStorage",
   "GitHub Pages"
  ],
  "section": "other"
 },
 {
  "id": "beetle",
  "group": "cafes",
  "featured": false,
  "filters": [
   "menus"
  ],
  "cover": "assets/img/projects/beetle.jpg",
  "name": "Beetle",
  "nameAr": "بيتل",
  "url": "https://kazem-mohammed.github.io/beetle-digital-menu/",
  "source": "https://github.com/kazem-mohammed",
  "cat": {
   "en": "Café · Coffee",
   "ar": "كافيه · قهوة"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  },
  "summary": {
   "en": "An editorial-style digital experience for a coffee house — hero photography, a long brand story, searchable menu categories and a product quick-view dialog.",
   "ar": "تجربة رقمية بأسلوب تحريري لكافيه — صورة غلاف ضخمة، وقصة طويلة عن العلامة، وتصنيفات منيو قابلة للبحث، ونافذة تفاصيل سريعة لكل منتج."
  },
  "about": {
   "en": "Beetle asked for more than a menu. The site moves from an editorial hero into the brand story, then into the menu, and finally into a locations block. The menu is split into espresso, hot drinks, juices, desserts and signature items, each with its own category and a minimum-order note. A product dialog gives every item a detail view without leaving the page.",
   "ar": "طلب بيتل أكثر من مجرد منيو. يمتد الموقع من غلاف تحريري إلى قصة العلامة، ثم إلى المنيو، وأخيرًا إلى الفروع. يُقسّم المنيو إلى إسبريسو ومشروبات ساخنة وعصائر وحلويات وأصناف مميزة، لكل قسم ملاحظة الحد الأدنى للطلب. وتتيح نافذة تفاصيل عرض أي منتج دون مغادرة الصفحة."
  },
  "features": {
   "en": [
    "Full-bleed hero photograph with an editorial headline",
    "Long brand story: the founding, the branches, the philosophy",
    "Menu split into espresso, hot drinks, juices, desserts and signatures",
    "Instant search across every category with a clear empty state",
    "Product quick-view dialog with category, description and price",
    "Floating actions for WhatsApp, map and back-to-top"
   ],
   "ar": [
    "غلاف بصورة بملء الشاشة مع عنوان تحريري",
    "قصة طويلة للعلامة: التأسيس والفروع والفلسفة",
    "منيو مقسّم إلى إسبريسو وساخن وعصائر وحلويات وأصناف مميزة",
    "بحث فوري في كل الأقسام مع رسالة واضحة",
    "نافذة تفاصيل لكل منتج بالقسم والوصف والسعر",
    "أزرار عائمة لواتساب والخريطة والعودة للأعلى"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Google Fonts",
   "GitHub Pages"
  ],
  "gallery": [
   "assets/img/projects/gallery/beetle-signatures.jpg",
   "assets/img/projects/gallery/beetle-espresso.jpg",
   "assets/img/projects/gallery/beetle-hot-drinks.jpg",
   "assets/img/projects/gallery/beetle-desserts.jpg",
   "assets/img/projects/gallery/beetle-juices.jpg"
  ],
  "section": "food"
 },
 {
  "id": "cups88",
  "group": "cafes",
  "featured": false,
  "filters": [
   "menus"
  ],
  "cover": "assets/img/projects/88cups.jpg",
  "name": "88 Cups",
  "nameAr": "٨٨ كابس",
  "url": "https://88cups.vercel.app/",
  "source": null,
  "cat": {
   "en": "Café · Coffee",
   "ar": "كافيه · قهوة"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A specialty coffee and matcha brand site: a menu with a running order, the brand story, hours and location, in English and Arabic.",
   "ar": "موقع علامة قهوة مختصة وماتشا: منيو مع طلب جارٍ، وقصة العلامة، والمواعيد والموقع، بالإنجليزية والعربية."
  },
  "about": {
   "en": "88 Cups sells coffee, matcha and desserts, so the page opens on the drink rather than a slogan. The menu is a real ordering flow with a running order total, an “our story” section explains the brand, and a visit block carries the hours and the location. One button flips the whole page between English and Arabic.",
   "ar": "يبيع ٨٨ كابس القهوة والماتشا والحلويات، لذلك تبدأ الصفحة بالمشروب لا بالشعار. المنيو مسار طلب حقيقي مع إجمالي الطلب، وقسم \"قصتنا\" يشرح العلامة، وكتلة الزيارة تحمل المواعيد والموقع. وزر واحد يقلب الصفحة كاملة بين الإنجليزية والعربية."
  },
  "features": {
   "en": [
    "Menu with a running order total",
    "English and Arabic with a one-tap switch",
    "“Our story” section that carries the brand",
    "Visit block with opening hours and location",
    "Fast static build hosted on Vercel"
   ],
   "ar": [
    "منيو مع إجمالي طلب جارٍ",
    "الإنجليزية والعربية بضغطة واحدة",
    "قسم \"قصتنا\" يحمل قصة العلامة",
    "كتلة زيارة بالمواعيد والموقع",
    "بناء ثابت سريع مستضاف على Vercel"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Vercel"
  ],
  "section": "food"
 },
 {
  "id": "galal",
  "group": "cafes",
  "featured": false,
  "filters": [
   "menus"
  ],
  "cover": "assets/img/projects/galal-coffee.jpg",
  "name": "Galal Coffee",
  "nameAr": "جلال كوفي",
  "url": "https://kazem-salah.github.io/galal-coffee/",
  "source": "https://github.com/kazem-mohammed",
  "cat": {
   "en": "Café · Coffee",
   "ar": "كافيه · قهوة"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A three-branch coffee brand site with a full-screen hero, menu search, a photo strip of the bar and branch cards that open directly in Google Maps.",
   "ar": "موقع كافيه بثلاث فروع مع غلاف بملء الشاشة، وبحث في المنيو، وشريط صور للمقهى، وبطاقات فروع تفتح مباشرة على خرائط جوجل."
  },
  "about": {
   "en": "Galal Coffee runs three branches in Port Said, so the site had to carry the brand rather than just the menu. The hero uses a full-width photograph, the menu is searchable and category-based, and a visual strip gives the place a sense of atmosphere. Below that, every branch is a card with its own Google Maps link.",
   "ar": "يمتلك جلال كوفي ثلاثة فروع في بورسعيد، لذلك كان على الموقع أن يحمل العلامة وليس المنيو فقط. يستخدم الغلاف صورة بملء العرض، والمنيو قابل للبحث ومقسّم للأقسام، ويمنح شريط الصور المكان إحساسًا بالأجواء. وأسفل ذلك تُعرض الفروع كبطاقات مرتبطة مباشرة بخرائط جوجل."
  },
  "features": {
   "en": [
    "Full-screen hero with a coffee-led visual",
    "Instant menu search with category navigation",
    "Photo strip showing bar preparation and the drink range",
    "Three branch cards, each opening directly in Google Maps",
    "Instagram and Facebook links for the brand"
   ],
   "ar": [
    "غلاف بملء الشاشة بصورة قهوة",
    "بحث فوري في المنيو مع تصفح للأقسام",
    "شريط صور يعرض التحضير ومجموعة المشروبات",
    "ثلاث بطاقات فروع تفتح مباشرة على خرائط جوجل",
    "روابط إنستجرام وفيسبوك للعلامة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Google Fonts",
   "GitHub Pages"
  ],
  "gallery": [
   "assets/img/projects/gallery/galal-barista.jpg",
   "assets/img/projects/gallery/galal-matcha.jpg",
   "assets/img/projects/gallery/galal-promo.jpg",
   "assets/img/projects/gallery/galal-logo.png"
  ],
  "section": "food"
 },
 {
  "id": "rawia",
  "group": "restaurants",
  "featured": false,
  "filters": [
   "menus"
  ],
  "cover": "assets/img/projects/abo-rawia-site.jpg",
  "name": "Abo Rawia",
  "nameAr": "أبو راويه",
  "url": "https://kazem-mohammed.github.io/aborawia-menu/",
  "source": "https://github.com/kazem-mohammed",
  "cat": {
   "en": "Restaurant · Since 1968",
   "ar": "مطعم · منذ 1968"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Alexandria",
   "ar": "الإسكندرية"
  },
  "summary": {
   "en": "The full digital menu for Abo Rawia in Alexandria: search, categories, prices and a cart that turns into a WhatsApp order.",
   "ar": "المنيو الرقمي الكامل لمطعم أبو راويه في الإسكندرية: بحث وأقسام وأسعار وسلة، ورسالة الطلب بتوصل على واتساب المطعم."
  },
  "about": {
   "en": "Abo Rawia has been serving since 1968, and the site treats the menu as the product: full sections with prices — grills, appetisers, soups, rice and pasta, desserts and drinks, family trays and offers — plus instant search, a cart, and an order message that goes straight to the restaurant's WhatsApp. The address (30 El-Hagari St., Bahary) and the phone numbers sit at the top of the page.",
   "ar": "أبو راويه شغال من ١٩٦٨، والموقع بيتعامل مع المنيو بوصفه المنتج: كل الأقسام بأسعارها — مشويات ومقبلات وشوربة وأرز ومكرونة وحلو ومشروبات وصواني عائلية وعروض — مع بحث فوري وسلة ورسالة طلب بتوصل على واتساب المطعم. العنوان (٣٠ شارع الحجاري، بحري) والأرقام في أول الصفحة."
  },
  "features": {
   "en": [
    "Every menu section with prices",
    "Instant search across items",
    "Cart with a ready WhatsApp order message",
    "Address and phone numbers up front"
   ],
   "ar": [
    "كل أقسام المنيو بأسعارها",
    "بحث فوري في الأصناف",
    "سلة ورسالة طلب جاهزة على واتساب",
    "العنوان والأرقام في أول الصفحة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "GitHub Pages"
  ],
  "gallery": [
   "assets/img/projects/gallery/abo-rawia-logo.png"
  ],
  "section": "food"
 },
 {
  "id": "sham",
  "group": "restaurants",
  "featured": false,
  "filters": [
   "menus"
  ],
  "cover": "assets/img/projects/sham/sham-home.jpg",
  "name": "Set Elsham",
  "nameAr": "ست الشام",
  "url": "https://setelsham.kazemsalah77.workers.dev",
  "source": null,
  "cat": {
   "en": "Restaurant · Menu & orders",
   "ar": "مطعم · منيو وطلبات"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Alexandria",
   "ar": "الإسكندرية"
  },
  "summary": {
   "en": "A digital menu and ordering site for a Syrian kitchen in Alexandria: two branches, each with its own menu and prices, a cart that sends the order to the restaurant on WhatsApp, live order tracking, a table QR page, an owner dashboard for prices and photos, an English version and an installable web app.",
   "ar": "منيو رقمي وطلبات لمطبخ سوري في الإسكندرية: فرعان لكل واحد منيو وأسعاره، وسلة بتبعت الطلب للمطعم على واتساب، وتتبع مباشر للطلب، وصفحة QR للطاولات، ولوحة تحكم للمالك يعدّل منها الأسعار والصور، ونسخة إنجليزية، وتطبيق ويب قابل للتثبيت."
  },
  "about": {
   "en": "Set Elsham started as a menu page and now runs the restaurant's daily menu. The visitor picks a branch — Bahary (Ras El Tin) or Sidi Beshr — and gets that branch's own menu and prices. The menu is served from the database with an offline fallback file, so a bad connection still shows the last synced version. Items go into a cart and the order leaves as a ready WhatsApp message to the restaurant, and the customer can follow the order afterwards from a tracking page. A table QR page gives staff a printable code that opens the menu. Behind it sits an owner dashboard where the menu, prices and photos are edited without touching code, plus an English layer and a PWA install.",
   "ar": "ست الشام بدأ كصفحة منيو وبقى هو المنيو اليومي للمطعم. الزائر بيختار الفرع — بحري (رأس التين) أو سيدي بشر — وبيشوف منيو وأسعار الفرع ده. المنيو بيتحمّل من قاعدة البيانات مع ملف احتياطي، فلو النت وحش بتفضل النسخة الأخيرة ظاهرة. الأصناف بتروح للسلة والطلب بيطلع رسالة واتساب جاهزة للمطعم، والعميل بيتابع طلبه بعد كده من صفحة التتبع. وصفحة QR بتطلع كود جاهز للطباعة على الطاولات. ووراه لوحة تحكم للمالك بيعدّل منها المنيو والأسعار والصور من غير كود، مع نسخة إنجليزية وتثبيت كتطبيق."
  },
  "features": {
   "en": [
    "Two branches, each with its own menu and prices",
    "Menu served from a database with an offline fallback file",
    "Cart that turns into a ready WhatsApp order",
    "Order tracking page after checkout",
    "Printable table QR page",
    "Owner dashboard for items, prices and photos",
    "English version and installable web app"
   ],
   "ar": [
    "فرعان، لكل واحد منيو وأسعاره",
    "منيو من قاعدة بيانات مع نسخة احتياطية تعمل بدون نت",
    "سلة بتتحول لرسالة واتساب جاهزة للمطعم",
    "صفحة تتبع للطلب بعد ما يتبعت",
    "صفحة QR للطاولات جاهزة للطباعة",
    "لوحة تحكم للمالك للأصناف والأسعار والصور",
    "نسخة إنجليزية وتطبيق ويب قابل للتثبيت"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Cloudflare Workers",
   "PWA",
   "WhatsApp ordering"
  ],
  "gallery": [
   "assets/img/projects/sham/sham-product.jpg",
   "assets/img/projects/sham/sham-cart.jpg",
   "assets/img/projects/sham/sham-admin.jpg"
  ],
  "section": "food",
  "demo": false
 },
 {
  "id": "arafa",
  "group": "furniture",
  "featured": false,
  "filters": [
   "sites"
  ],
  "cover": "assets/img/projects/arafa-site.jpg",
  "source": null,
  "name": "Arafa Furniture",
  "nameAr": "معرض عرفة للأثاث",
  "url": "https://kazem-mohammed.github.io/arafa-furniture/",
  "cat": {
   "en": "Furniture Showroom",
   "ar": "معرض أثاث"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A single-page site for a Port Said furniture showroom with more than 47 years behind it: eight sections with real photos, a selection of pieces, and WhatsApp or phone contact on every screen.",
   "ar": "موقع صفحة واحدة لمعرض أثاث في بورسعيد بخبرة تتجاوز ٤٧ عامًا: ثمانية أقسام بصور حقيقية، ومختارات من المعروضات، وتواصل واتساب وتليفون من كل شاشة."
  },
  "about": {
   "en": "Arafa Furniture has been selling in Port Said for more than 47 years and had no website. The build gives the showroom an Arabic RTL page that opens with its own address and phone, then walks a visitor through the eight sections it sells — bedrooms, dining, sofas, corners, majlis, kitchens, modern and classic — with a photo for each, a short selection of pieces, and a clear path to WhatsApp. Prices are deliberately absent: the page asks the showroom for the current price and offer instead of inventing one, and a visible banner says the photos and sections are illustrative until the showroom approves the final list.",
   "ar": "معرض عرفة للأثاث يعمل في بورسعيد منذ أكثر من ٤٧ عامًا ولم يكن له موقع. البناء يمنح المعرض صفحة عربية RTL تبدأ بعنوانه وتليفونه، ثم تعرّف الزائر بالأقسام الثمانية التي يبيعها — غرف نوم، سفرة، انتريهات، ركنات، مجالس، مطابخ، مودرن، وكلاسيك — بصورة لكل قسم، ومختارات من القطع، وطريق واضح للواتساب. الأسعار غائبة عن قصد: الصفحة تطلب من المعرض السعر والعرض الحالي بدلًا من اختراع رقم، وشريط ظاهر يوضح أن الصور والأقسام توضيحية حتى يعتمد المعرض القائمة النهائية."
  },
  "features": {
   "en": [
    "Arabic RTL single page, built mobile-first",
    "Eight showroom sections, each with its own photo",
    "Selected pieces with a photo and a description each",
    "WhatsApp, phone and map links in the header, plus a sticky mobile bar",
    "Visible note: photos, sections and prices are illustrative until the showroom approves them",
    "Local-business structured data and share-preview tags"
   ],
   "ar": [
    "صفحة عربية RTL واحدة، مصممة للجوال أولًا",
    "ثمانية أقسام للمعرض، لكل قسم صورته",
    "مختارات من المعروضات بصورة ووصف لكل قطعة",
    "روابط واتساب وتليفون وخريطة في الهيدر، وشريط ثابت على الجوال",
    "ملاحظة ظاهرة: الصور والأقسام والأسعار توضيحية حتى يعتمدها المعرض",
    "بيانات نشاط محلي منظمة ووسوم معاينة للمشاركة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "GitHub Pages"
  ],
  "section": "furniture",
  "demo": true
 },
 {
  "id": "mostafa",
  "group": "furniture",
  "featured": false,
  "filters": [
   "sites"
  ],
  "cover": "assets/img/projects/mostafa-site.jpg",
  "source": null,
  "name": "Mostafa Furniture",
  "nameAr": "المصطفى للأثاث",
  "url": "https://kazem-mohammed.github.io/mostafa-furniture/",
  "cat": {
   "en": "Furniture Showroom",
   "ar": "معرض أثاث"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "Showroom site for Mostafa Furniture in Port Said: five sections from sofa beds and corners to youth furniture, a product list with prices, an offers block, and a contact form that reaches the showroom on WhatsApp.",
   "ar": "موقع لمعرض المصطفى للأثاث في بورسعيد: خمسة أقسام من الكنب السرير والركن إلى أثاث الشباب، وقائمة منتجات بأسعارها، وقسم عروض، وفورم تواصل يوصل للمعرض على واتساب."
  },
  "about": {
   "en": "Mostafa Furniture sells sofa beds, corners, wardrobes and youth furniture in Port Said and works mainly through its Facebook page. The site turns that page into something a customer can browse: five sections, pieces with a photo, description and price, an offers block ready for the showroom to fill with its own offers, and a contact form that collects a name and a need in one step. Every piece carries a one-tap WhatsApp question, and a visible note marks the pieces and prices as illustrative until the showroom sends its real product photos and prices.",
   "ar": "المصطفى للأثاث يبيع الكنب السرير والركن والجزامات وأثاث الشباب في بورسعيد، ويعمل أساسًا عبر صفحته على فيسبوك. الموقع يحوّل الصفحة إلى شيء يمكن للعميل تصفحه: خمسة أقسام، وقطع بصورة ووصف وسعر، وقسم عروض جاهز ليملأه المعرض بعروضه، وفورم تواصل يجمع الاسم والاحتياج في خطوة واحدة. كل قطعة لها سؤال واتساب بضغطة، وملاحظة ظاهرة تحدد أن القطع والأسعار توضيحية حتى يرسل المعرض صوره وأسعاره الحقيقية."
  },
  "features": {
   "en": [
    "Five sections that filter the product list",
    "Product cards with photo, description and price, each with a one-tap WhatsApp question",
    "Offers block ready for the showroom’s own offers",
    "Contact form collecting name and need in one step",
    "Sticky call and WhatsApp bar on mobile",
    "Visible note marking pieces and prices as illustrative until the showroom approves them"
   ],
   "ar": [
    "خمسة أقسام تفلتر قائمة المنتجات",
    "بطاقات منتجات بصورة ووصف وسعر، ولكل بطاقة سؤال واتساب بضغطة",
    "قسم عروض جاهز لعروض المعرض نفسه",
    "فورم تواصل يجمع الاسم والاحتياج في خطوة واحدة",
    "شريط اتصال وواتساب ثابت على الجوال",
    "ملاحظة ظاهرة تحدد أن القطع والأسعار توضيحية حتى يعتمدها المعرض"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "GitHub Pages"
  ],
  "section": "furniture",
  "demo": true
 },
 {
  "id": "karawia",
  "group": "furniture",
  "featured": false,
  "filters": [
   "sites"
  ],
  "cover": "assets/img/projects/karawia-site.jpg",
  "source": null,
  "name": "Karawia Furniture",
  "nameAr": "أثاث كراوية الراقي",
  "url": "https://kazem-mohammed.github.io/karawia-furniture/",
  "cat": {
   "en": "Furniture · Catalogue",
   "ar": "معرض أثاث · كتالوج"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A furniture catalogue for Karawia in Port Said: 24 pieces, instant search, section filters and sorting, a page for every piece with a four-image gallery, and an admin page the showroom edits itself.",
   "ar": "كتالوج أثاث لكراوية الراقي في بورسعيد: ٢٤ قطعة، بحث فوري، فلترة بالأقسام وترتيب، وصفحة لكل قطعة بجاليري من أربع صور، وصفحة إدارة يعدّلها المعرض بنفسه."
  },
  "about": {
   "en": "Karawia asked for more than a landing page, so the build is a small catalogue site: a home page that tells the showroom’s story, a catalogue of 24 pieces with instant search, section filters and sorting by price or discount, and a page per piece with its measurements, materials and a four-image gallery. Each section also gets its own photo block so a visitor can scan the range quickly, and an admin page lets the showroom change pieces, photos and offers without touching code. Everything on the page is marked as a preview until the showroom approves its real data.",
   "ar": "طلب كراوية أكثر من صفحة تعريفية، فجاء البناء كموقع كتالوج صغير: صفحة رئيسية تحكي قصة المعرض، وكتالوج فيه ٢٤ قطعة ببحث فوري وفلترة بالأقسام وترتيب بالسعر أو الخصم، وصفحة لكل قطعة بمقاساتها وخاماتها وجاليري من أربع صور. ولكل قسم بلوك صور خاص ليلمّح الزائر المدى بسرعة، وصفحة إدارة تتيح للمعرض تغيير القطع والصور والعروض بدون كود. كل ما في الصفحة محدد كنسخة معاينة حتى يعتمد المعرض بياناته الحقيقية."
  },
  "features": {
   "en": [
    "24 pieces across the showroom’s sections",
    "Instant search, section filters and sorting by price or discount",
    "A page for every piece with measurements, materials and a four-image gallery",
    "Section photo blocks on the catalogue",
    "Admin page for the showroom to edit pieces, photos and offers",
    "Preview banner until the showroom approves its real data"
   ],
   "ar": [
    "٢٤ قطعة موزعة على أقسام المعرض",
    "بحث فوري وفلترة بالأقسام وترتيب بالسعر أو الخصم",
    "صفحة لكل قطعة بالمقاسات والخامات وجاليري من أربع صور",
    "بلوكات صور لكل قسم داخل الكتالوج",
    "صفحة إدارة يعدّل بها المعرض القطع والصور والعروض",
    "شريط معاينة حتى يعتمد المعرض بياناته الحقيقية"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "GitHub Pages"
  ],
  "section": "furniture",
  "demo": true
 },
 {
  "id": "awadko",
  "group": "furniture",
  "featured": false,
  "filters": [
   "sites"
  ],
  "cover": "assets/img/projects/awadko-site.jpg",
  "source": null,
  "name": "Awadko Furniture",
  "nameAr": "عوضكو للأثاث",
  "url": "https://kazem-mohammed.github.io/awadko-furniture/",
  "cat": {
   "en": "Furniture Showroom",
   "ar": "معرض أثاث"
  },
  "role": {
   "en": "Design & Development",
   "ar": "تصميم وتطوير"
  },
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  },
  "summary": {
   "en": "A light, animated showroom site for Awadko in Port Said: collections, products and offers, with a CSS and SVG scene where the sofa, cushions and gold details move without a single video file.",
   "ar": "موقع خفيف بحركة لمعرض عوضكو في بورسعيد: تشكيلات ومنتجات وعروض، ومشهد بـ CSS وSVG تتحرك فيه الكنبة والوسائد والتفاصيل الذهبية بدون أي فيديو."
  },
  "about": {
   "en": "Awadko sells furniture and living-room sets in Port Said and had no website, only a busy Facebook page. The build keeps the same warm, premium tone as the showroom: a hero photograph, a section that explains what the pieces feel like, collections, products and offers, and direct contact from every block. The distinctive part is an animated furniture scene drawn in CSS and SVG rather than video, so it moves on a mid-range phone without slowing the page, and it stops by itself when the device asks for reduced motion.",
   "ar": "عوضكو يبيع الأثاث والانتريكات في بورسعيد، ولم يكن له موقع بل صفحة فيسبوك نشطة فقط. البناء يحافظ على نفس الطابع الدافئ الفخم: صورة غلاف، وقسم يشرح إحساس القطعة، وتشكيلات ومنتجات وعروض، وتواصل مباشر من كل بلوك. والجزء المميز مشهد أثاث متحرك مرسوم بـ CSS وSVG بدلًا من فيديو، فيتحرك على جوال متوسط بدون أن يبطّئ الصفحة، ويتوقف تلقائيًا لو الجهاز طالب تقليل الحركة."
  },
  "features": {
   "en": [
    "Animated furniture scene in CSS and SVG — no video files",
    "Collections, products and offers blocks",
    "Offer cards with old price, current price and discount",
    "Phone and WhatsApp contact from any section",
    "Stops itself when the device asks for reduced motion",
    "Preview banner until the showroom approves its real data"
   ],
   "ar": [
    "مشهد أثاث متحرك بـ CSS وSVG بدون أي ملفات فيديو",
    "تشكيلات ومنتجات وعروض",
    "بطاقات عروض بالسعر القديم والحالي ونسبة الخصم",
    "تواصل تليفون وواتساب من أي قسم",
    "يتوقف تلقائيًا لو الجهاز طالب تقليل الحركة",
    "شريط معاينة حتى يعتمد المعرض بياناته الحقيقية"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "SVG",
   "JavaScript",
   "GitHub Pages"
  ],
  "section": "furniture",
  "demo": true
 },
 {
  "id": "elhosiny",
  "section": "furniture",
  "demo": true,
  "name": "Elhosiny Furniture",
  "nameAr": "الحسيني للأثاث",
  "url": "https://kazem-mohammed.github.io/elhosiny-furniture/",
  "cover": "assets/img/projects/elhosiny-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A dark, gold-accented showroom site: bedrooms, wardrobes and sitting rooms across three branches.",
   "ar": "موقع داكن بلمسات ذهبية: غرف نوم ودواليب وجلسات، وتلاتة فروع بأرقامها."
  },
  "about": {
   "en": "Elhosiny has three branches in Port Said — Salah Salem, the inner canal road and Fatma El-Zahraa. Each branch gets its own number and WhatsApp button, prices stay off the page and every enquiry goes straight to the showroom.",
   "ar": "الحسيني عنده تلات فروع في بورسعيد — صلاح سالم، القنال الداخلي، وفاطمة الزهراء. كل فرع ليه رقمه وزرار واتساب، والأسعار سايبينها للمعرض وكل استفسار بيوصل على طول."
  },
  "features": {
   "en": [
    "Numbered sections: bedrooms, wardrobes, sitting rooms",
    "A card per branch with phone and WhatsApp",
    "Gallery strip from inside the showroom",
    "No prices — every enquiry goes to WhatsApp"
   ],
   "ar": [
    "أقسام مرقّمة: غرف نوم، دواليب، جلسات",
    "كارت لكل فرع برقمه وواتسابه",
    "شريط صور من داخل المعرض",
    "بدون أسعار — كل استفسار على واتساب"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "ebdaa",
  "section": "furniture",
  "demo": true,
  "name": "Ebdaa Furniture",
  "nameAr": "ابداع للأثاث",
  "url": "https://kazem-mohammed.github.io/ebdaa-furniture/",
  "cover": "assets/img/projects/ebdaa-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A white-and-orange shop site: modern furniture made to your sizes and colours, with a 7-year warranty.",
   "ar": "موقع أبيض وبرتقالي: أثاث مودرن بالمقاسات والألوان اللي تختارها، بضمان ٧ سنين."
  },
  "about": {
   "en": "Ebdaa manufactures modern furniture in Port Said. The site works like a shop — search, category filters, product cards with the old price struck through and the new one next to it under a «sample price» label, and a WhatsApp button on every piece that already carries the piece name.",
   "ar": "ابداع بيصنّع أثاث مودرن في بورسعيد. الموقع شغال زي محل — بحث وفلترة أقسام، وكروت منتجات بالسعر القديم مشطوب وجنبه الجديد تحت لافتة «سعر تجريبي»، وزرار واتساب على كل قطعة بيجهّز رسالة باسمها."
  },
  "features": {
   "en": [
    "Search and category filters",
    "12 product cards with sample prices",
    "WhatsApp button per product",
    "Trust strip: 7-year warranty, sizes and colours on request"
   ],
   "ar": [
    "بحث وفلترة بالأقسام",
    "١٢ كارت منتج بأسعار تجريبية",
    "زرار واتساب لكل منتج",
    "شريط ثقة: ضمان ٧ سنين، مقاسات وألوان حسب الطلب"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "moataz",
  "section": "furniture",
  "demo": true,
  "name": "Moataz Elweshahy Furniture",
  "nameAr": "معرض معتز الوشاحي للأثاث",
  "url": "https://kazem-mohammed.github.io/moataz-elweshahy-furniture/",
  "cover": "assets/img/projects/moataz-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A calm magazine-style site in sage green and ivory: horizontal section carousels and showroom prices with instalments.",
   "ar": "موقع بستايل مجلة هادية بأخضر سايج وعاجي: أقسام كروسل أفقي وأسعار المعرض مع تقسيط."
  },
  "about": {
   "en": "Built for Moataz Elweshahy in Port Said: bedrooms, sitting rooms and dining sets at showroom prices with instalments. The sections scroll horizontally so the page stays short on a phone, and a «from inside the showroom» block sits under them.",
   "ar": "معمول لمعتز الوشاحي في بورسعيد: غرف نوم وأنتريهات وسفرة بأسعار المعرض مع تقسيط. الأقسام بتتحرك أفقيًا عشان الصفحة تفضل قصيرة على الموبايل، وتحتها بلوك «من داخل المعرض»."
  },
  "features": {
   "en": [
    "Horizontal carousels: 4 bedrooms, 3 sitting rooms, 3 dining sets",
    "Showroom prices with an instalment note",
    "«From inside the showroom» photo block",
    "WhatsApp button per piece"
   ],
   "ar": [
    "كروسل أفقي: ٤ غرف نوم، ٣ أنتريهات، ٣ سفرة",
    "أسعار المعرض مع ملاحظة تقسيط",
    "بلوك صور «من داخل المعرض»",
    "زرار واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "abouelsayed",
  "section": "furniture",
  "demo": true,
  "name": "Abou El Sayed Furniture",
  "nameAr": "موبليات أبو السيد",
  "url": "https://kazem-mohammed.github.io/abouelsayed-furniture/",
  "cover": "assets/img/projects/abouelsayed-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A classic navy-and-gold site: bedrooms, dining, sitting rooms, mattresses and wardrobes with delivery and installation.",
   "ar": "موقع كلاسيك كحلي وذهبي: غرف نوم وسفرة وأنتريهات ومراتب ودواليب، مع توصيل وتركيب."
  },
  "about": {
   "en": "Abou El Sayed sells bedrooms, dining sets, sitting rooms, mattresses and wardrobes in El-Dawahy with showroom prices, instalments, delivery and installation. The phone number sits in a fixed top bar and every piece has its own WhatsApp button.",
   "ar": "أبو السيد بيبيع غرف نوم وسفرة وأنتريهات ومراتب ودواليب في الضواحي بأسعار المعرض مع تقسيط وتوصيل وتركيب. الرقم في شريط علوي ثابت، وكل قطعة ليها زرار واتساب."
  },
  "features": {
   "en": [
    "Phone number in a fixed top bar",
    "Sections for bedrooms, dining, sitting rooms, mattresses and wardrobes",
    "Sample prices with an instalment note",
    "WhatsApp per piece"
   ],
   "ar": [
    "الرقم في شريط علوي ثابت",
    "أقسام غرف نوم، سفرة، أنتريهات، مراتب ودواليب",
    "أسعار تجريبية مع ملاحظة تقسيط",
    "واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "elalamy",
  "section": "furniture",
  "demo": true,
  "name": "Elalamy Furniture",
  "nameAr": "العلمي للأثاث",
  "url": "https://kazem-mohammed.github.io/elalamy-furniture/",
  "cover": "assets/img/projects/elalamy-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A light, quiet site: bedrooms, dining, sitting rooms, kids rooms and office furniture in two Port Said locations.",
   "ar": "موقع فاتح وهادي: غرف نوم وسفرة وأنتريهات وغرف أطفال ومكاتب، في فرعين ببورسعيد."
  },
  "about": {
   "en": "Elalamy covers bedrooms, dining, sitting rooms, kids rooms and offices in Mohamed Ali and El-Ansar, with showroom prices, delivery, installation and instalments. The page stays white and simple so the furniture photos carry the design.",
   "ar": "العلمي بيغطي غرف النوم والسفرة والأنتريهات وغرف الأطفال والمكاتب في محمد علي والأنصار، بأسعار المعرض مع توصيل وتركيب وتقسيط. الصفحة فاتحة وبسيطة عشان صور الأثاث هي اللي تبان."
  },
  "features": {
   "en": [
    "Five sections including kids rooms and offices",
    "Two branch locations",
    "Delivery, installation and instalments",
    "WhatsApp per piece"
   ],
   "ar": [
    "خمسة أقسام منها غرف أطفال ومكاتب",
    "فرعين في بورسعيد",
    "توصيل وتركيب وتقسيط",
    "واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "magico",
  "section": "furniture",
  "demo": true,
  "name": "Magico Furniture",
  "nameAr": "ماجيكو للأثاث",
  "url": "https://kazem-mohammed.github.io/magico-furniture/",
  "cover": "assets/img/projects/magico-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A green-and-white site: bedrooms, sofas, dining, kids rooms and units with delivery and installation.",
   "ar": "موقع أخضر وأبيض: غرف نوم وكنب وسفرة وغرف أطفال ووحدات، مع توصيل وتركيب."
  },
  "about": {
   "en": "Magico shows bedrooms, sofas, dining sets, kids rooms and standalone units at showroom prices with delivery and installation. The categories come first on the page and each section opens on its own block of photos.",
   "ar": "ماجيكو بيعرض غرف نوم وكنب وسفرة وغرف أطفال ووحدات بأسعار المعرض مع توصيل وتركيب. الأقسام أول حاجة في الصفحة، وكل قسم بياخد بلوك صور خاص بيه."
  },
  "features": {
   "en": [
    "Five product sections",
    "A photo block per section",
    "Sample prices with a «sample» label",
    "WhatsApp per piece"
   ],
   "ar": [
    "خمسة أقسام منتجات",
    "بلوك صور لكل قسم",
    "أسعار تجريبية بلافتة «سعر تجريبي»",
    "واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "zoozsaad",
  "section": "furniture",
  "demo": true,
  "name": "Zooz Saad Furniture",
  "nameAr": "زوز سعد للأثاث",
  "url": "https://kazem-mohammed.github.io/zoozsaad-furniture/",
  "cover": "assets/img/projects/zoozsaad-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A Damyati furniture house with more than 30 years behind it, two branches, and a deep-green site.",
   "ar": "بيت أثاث دمياطي بخبرة أكتر من ٣٠ سنة، فرعين، وموقع أخضر غامق."
  },
  "about": {
   "en": "Zooz Saad sells Damyati furniture — corners, dining and sitting rooms — from a Port Said branch in Hay El-Arab and a Damyat branch in El-Sananya. The site leads with the workshop heritage and keeps the WhatsApp enquiry one tap away.",
   "ar": "زوز سعد بيبيع أثاث دمياطي — ركنات وسفرة وأنتريهات — من فرع بورسعيد في حي العرب وفرع دمياط في السنانية. الموقع بيبدأ بخبرة الورشة، والواتساب على بعد ضغطة."
  },
  "features": {
   "en": [
    "Two branches: Hay El-Arab and El-Sananya",
    "Corner, dining and sitting-room sections",
    "30+ years of Damyati workshop experience",
    "WhatsApp enquiry per piece"
   ],
   "ar": [
    "فرعين: حي العرب والسنانية",
    "أقسام ركنات وسفرة وأنتريهات",
    "خبرة ورشة دمياطي أكتر من ٣٠ سنة",
    "استفسار واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said · Damyat",
   "ar": "بورسعيد · دمياط"
  }
 },
 {
  "id": "alzein",
  "section": "furniture",
  "demo": true,
  "name": "Al Zein Furniture",
  "nameAr": "أل زين للأثاث",
  "url": "https://kazem-mohammed.github.io/alzein-furniture/",
  "cover": "assets/img/projects/alzein-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "A navy-and-gold site: bedrooms, kids rooms, dining, salons, sitting rooms, niches and consoles — ready to load and ship.",
   "ar": "موقع كحلي وذهبي: نوم وأطفال وسفرة وصالون وأنتريه ونيش وكونسول — جاهز للتحميل والشحن."
  },
  "about": {
   "en": "Al Zein keeps stock ready to load and ship anywhere, across bedrooms, kids rooms, dining, salons, sitting rooms, niches and consoles. The dark hero and gold buttons give it a premium feel without hiding the pieces.",
   "ar": "أل زين عنده مخزون جاهز للتحميل والشحن لأي مكان، في النوم والأطفال والسفرة والصالون والأنتريه والنيش والكونسول. الهيرو الغامق والأزرار الذهبية بيدّوا إحساس فخم من غير ما يخفوا القطع."
  },
  "features": {
   "en": [
    "Seven categories including niches and consoles",
    "«Ready to load and ship» message",
    "Sample prices",
    "WhatsApp per piece"
   ],
   "ar": [
    "سبعة أقسام منها النيش والكونسول",
    "رسالة «جاهز للتحميل والشحن»",
    "أسعار تجريبية",
    "واتساب لكل قطعة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "elmasry",
  "section": "furniture",
  "demo": true,
  "name": "Elmasry Furniture",
  "nameAr": "موبيليات المصري",
  "url": "https://kazem-mohammed.github.io/elmasry-furniture/",
  "cover": "assets/img/projects/elmasry-site.jpg",
  "cat": {
   "en": "Furniture showroom site",
   "ar": "موقع معرض أثاث"
  },
  "summary": {
   "en": "An orange-and-white shop site: ready bedrooms in the showroom, plus custom pieces made to measure.",
   "ar": "موقع برتقالي وأبيض: غرف نوم جاهزة في المعرض، وتنفيذ عمولة بالمقاس."
  },
  "about": {
   "en": "Elmasry sells ready bedrooms straight from the showroom and also builds custom pieces to measure. The site separates the two paths clearly and puts a WhatsApp button on every piece.",
   "ar": "المصري بيبيع غرف نوم جاهزة من المعرض، وكمان بينفذ عمولة بالمقاس. الموقع بيفصل المسارين بوضوح، وحاطط زرار واتساب على كل قطعة."
  },
  "features": {
   "en": [
    "Ready vs made-to-measure split",
    "Product grid with sample prices",
    "WhatsApp per piece",
    "Showroom phone and details"
   ],
   "ar": [
    "تفرقة واضحة بين الجاهز والعمولة",
    "شبكة منتجات بأسعار تجريبية",
    "واتساب لكل قطعة",
    "رقم المعرض وبياناته"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "WhatsApp"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Port Said",
   "ar": "بورسعيد"
  }
 },
 {
  "id": "offers",
  "section": "apps",
  "demo": true,
  "name": "Oroud — offers",
  "nameAr": "عروض",
  "url": "https://offers-n.kazemsalah77.workers.dev/",
  "cover": "assets/img/projects/offers-site.jpg",
  "cat": {
   "en": "Web app · Offers",
   "ar": "تطبيق ويب · عروض"
  },
  "summary": {
   "en": "A restaurant-offers app: search by price, see every offer at that price, order — with partner and owner panels behind it.",
   "ar": "تطبيق عروض مطاعم: تبحث بالسعر وتشوف كل العروض في السعر ده وتطلب — ووراه لوحة شريك ولوحة مالك."
  },
  "about": {
   "en": "Oroud shows only restaurant offers. A customer searches by price — 50, 100, up to 5,000 EGP — and gets every restaurant offer in that range, then orders. Partners manage their own products and offers, and the owner reviews and approves each offer and follows orders and commission. It runs as a web app/PWA plus a signed Android APK; the offers on it are mock until the first restaurants sign up.",
   "ar": "عروض بيعرض عروض المطاعم بس. العميل يبحث بالسعر — ٥٠ و١٠٠ لحد ٥٠٠٠ جنيه — ويطلعله كل عرض في الرينج ده، ويطلب. الشريك بيدير منتجاته وعروضه، والمالك بيراجع ويوافق على كل عرض ويتابع الطلبات والعمولة. شغال كتطبيق ويب/PWA مع ملف APK أندرويد، والعروض اللي عليه تجريبية لحد ما أول مطاعم تشترك."
  },
  "features": {
   "en": [
    "Search by price range",
    "Three roles: customer, partner, owner",
    "Partner panel for offers and products",
    "Owner approval and commission view"
   ],
   "ar": [
    "بحث بنطاق السعر",
    "تلات صلاحيات: عميل، شريك، مالك",
    "لوحة شريك للعروض والمنتجات",
    "موافقة المالك ومتابعة العمولة"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Cloudflare Workers",
   "D1",
   "PWA"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  }
 },
 {
  "id": "portfolio",
  "section": "other",
  "name": "Kazem Salah — Portfolio",
  "nameAr": "البورتفوليو الشخصي",
  "url": "https://kazemsalah.vercel.app",
  "cover": "assets/img/projects/portfolio-site.jpg",
  "cat": {
   "en": "Personal site",
   "ar": "موقع شخصي"
  },
  "summary": {
   "en": "His own portfolio on his own domain: story, experience, skills, every live build, certificates and contact.",
   "ar": "البورتفوليو الشخصي على دومينه: القصة والخبرة والمهارات وكل المشاريع والشهادات والتواصل."
  },
  "about": {
   "en": "The portfolio this sectioned version belongs to: the story, the experience, the skill set, every published build with its own details page, the certificates and the contact links — Arabic first with an English toggle, on his own domain.",
   "ar": "البورتفوليو اللي النسخة المقسّمة دي بتخصه: القصة والخبرة والمهارات وكل مشروع منشور بتفاصيله والشهادات ووسائل التواصل — عربي أولًا مع تبديل للإنجليزي، على دومينه الخاص."
  },
  "features": {
   "en": [
    "Arabic first with an English toggle",
    "Every project with its own details page",
    "Certificates grouped by issuer",
    "CV download and direct contact"
   ],
   "ar": [
    "عربي أولًا مع تبديل للإنجليزي",
    "كل مشروع بصفحة تفاصيل",
    "الشهادات مجمّعة حسب الجهة",
    "تحميل السيرة والتواصل المباشر"
   ]
  },
  "tech": [
   "HTML5",
   "CSS3",
   "JavaScript",
   "Vercel"
  ],
  "year": {
   "en": "2026",
   "ar": "2026"
  },
  "loc": {
   "en": "Egypt",
   "ar": "مصر"
  }
 }
];
