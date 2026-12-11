/* =====================================================================
   ملف المحتوى — كل نصوص الموقع والفيديوهات هون.
   عدّل النص اللي بين علامات التنصيص " " فقط، واحفظ الملف.
   كل نص إلو نسختين: en (إنجليزي) و ar (عربي).
   شرح كامل بملف: README.md
   ===================================================================== */

window.SITE = {

  /* ---------- الهوية ---------- */
  brand: "MANAR ALMLIS",
  name:  { en: "Manar Amar Almlis", ar: "منار عمار المليص" },
  role:  { en: "Video Editor & Motion Designer", ar: "مونتير ومصمم موشن غرافيك" },
  location: { en: "Damascus, Syria", ar: "دمشق، سوريا" },

  /* الصور الشخصية (بمجلد media):
     photo  = صورة قسم "عني"     photoHero = صورة الواجهة (اختيارية)
     إذا الصورة مو موجودة بيطلع أول حرف من اسمك بدالها */
  photo: "media/photo.jpg",
  photoHero: "media/photo-hero.jpg",

  /* ---------- التواصل ---------- */
  whatsapp: "963952651066",          // الرقم بدون + وبدون فراغات
  instagram: "manar.a.edits",        // بدون @
  email: "",                         // اختياري — اتركه فاضي إذا ما بدك يطلع

  /* ---------- القسم الأول (الواجهة) ---------- */
  hero: {
    kicker:   { en: "Video Editor · Motion Designer · Cinematographer", ar: "مونتاج · موشن غرافيك · تصوير" },
    /* الكلام اللي بين نجمتين *هيك* بيطلع باللون البرتقالي */
    title:    { en: "Edits that make people *stop scrolling.*", ar: "مونتاج يجعل المشاهد *يتوقف عن التمرير.*" },
    subtitle: { en: "I turn ideas and raw footage into visual stories — creative editing, motion graphics, VFX and AI-assisted production for brands and creators across the Arab world and Europe.",
                ar: "أحوّل الأفكار واللقطات الخام إلى قصص بصرية: مونتاج إبداعي، وموشن غرافيك، ومؤثرات بصرية، وإنتاج بمساعدة الذكاء الاصطناعي، لعلامات تجارية وصنّاع محتوى في العالم العربي وأوروبا." },
    /* الفيديوهات اللي بتطلع جنب العنوان (أرقامها من قائمة works تحت) */
    showcase: ["w08", "w07", "w06"]
  },

  /* ---------- الأرقام ---------- */
  stats: [
    { value: "3+",  label: { en: "Years of experience", ar: "سنوات خبرة" } },
    { value: "15+", label: { en: "Showcased projects",  ar: "مشروع معروض" } },
    { value: "5",   label: { en: "Countries served",    ar: "دول عملت فيها" } },
    { value: "7",   label: { en: "Specialties",         ar: "تخصصات" } }
  ],

  /* ---------- عني ---------- */
  about: {
    title: { en: "Ideas, turned into visual experiences.", ar: "أفكار تتحوّل إلى تجارب بصرية." },
    text: {
      en: "I'm a video editor, motion designer and photographer with 3 years of experience in visual content, creative editing and cinematography. I blend artistic sense, visual storytelling and modern techniques — with obsessive attention to detail, quality and direction. I've worked on local and international projects across Arab and European markets, and I integrate AI into both production and post-production.",
      ar: "مونتير ومصمم موشن غرافيك ومصوّر، أمتلك خبرة 3 سنوات في صناعة المحتوى البصري والمونتاج الإبداعي والتصوير. أعمل على تحويل الأفكار إلى تجارب بصرية تجمع بين الحس الفني والسرد البصري والتقنيات الحديثة، مع اهتمام بالتفاصيل والجودة والإخراج. عملت على مشاريع محلية ودولية في عدة أسواق عربية وأوروبية، وأوظّف تقنيات الذكاء الاصطناعي في مراحل الإنتاج وما بعد الإنتاج."
    },
    education: {
      en: "Mechatronics Engineering — Damascus University, 4th year",
      ar: "هندسة الميكاترونكس — جامعة دمشق، السنة الرابعة"
    }
  },

  /* ---------- البرامج ---------- */
  tools: [
    { short: "Ae", name: "After Effects", color: "#9999ff" },
    { short: "Pr", name: "Premiere Pro",  color: "#9999ff" },
    { short: "Ps", name: "Photoshop",     color: "#31a8ff" },
    { short: "Hf", name: "Higgsfield AI", color: "#d4ff3a" }
  ],

  /* ---------- الخدمات ---------- */
  services: [
    { icon: "cut",    title: { en: "Creative Video Editing",          ar: "مونتاج إبداعي" },
      text: { en: "Pacing, rhythm and hooks built for retention.", ar: "إيقاع مدروس وبدايات جاذبة تُبقي المشاهد حتى النهاية." } },
    { icon: "motion", title: { en: "Motion Graphics",                 ar: "موشن غرافيك" },
      text: { en: "Kinetic typography, infographics and animated branding.", ar: "نصوص متحركة، وإنفوغرافيك، وهويات بصرية متحركة." } },
    { icon: "camera", title: { en: "Cinematography & Photography",    ar: "تصوير سينمائي وفوتوغرافي" },
      text: { en: "On-set shooting, drone and product photography.", ar: "تصوير ميداني، وتصوير جوي بالدرون، وتصوير منتجات." } },
    { icon: "ad",     title: { en: "Commercial & Social Media Ads",   ar: "إعلانات تجارية ولمنصات التواصل" },
      text: { en: "Ads that sell — from concept to final export.", ar: "إعلانات تبيع، من الفكرة حتى التصدير النهائي." } },
    { icon: "vfx",    title: { en: "Visual Effects & Compositing",    ar: "مؤثرات بصرية ودمج" },
      text: { en: "Virtual sets, tracking, keying and clean composites.", ar: "استوديوهات افتراضية، وتتبّع حركة، وكروما، ودمج احترافي." } },
    { icon: "color",  title: { en: "Cinematic Color Grading",         ar: "تلوين سينمائي" },
      text: { en: "A consistent, cinematic look that fits your brand.", ar: "مظهر سينمائي متّسق يناسب هوية العلامة التجارية." } },
    { icon: "ai",     title: { en: "AI-Assisted Post-Production",     ar: "ما بعد الإنتاج بالذكاء الاصطناعي" },
      text: { en: "AI workflows for faster delivery and new possibilities.", ar: "أدوات ذكاء اصطناعي لتسليم أسرع وإمكانيات إبداعية جديدة." } }
  ],

  /* ---------- العملاء ---------- */
  clients: ["Tia Production", "Qariba", "Freelance Projects"],
  countries: [
    { flag: "🇸🇾", name: { en: "Syria",   ar: "سوريا" } },
    { flag: "🇮🇶", name: { en: "Iraq",    ar: "العراق" } },
    { flag: "🇪🇬", name: { en: "Egypt",   ar: "مصر" } },
    { flag: "🇦🇪", name: { en: "UAE",     ar: "الإمارات" } },
    { flag: "🇧🇪", name: { en: "Belgium", ar: "بلجيكا" } }
  ],

  /* ---------- آراء العملاء ----------
     فاضية حالياً، فالقسم مخفي. لتضيف رأي حقيقي انسخ هالشكل:
     { name: "اسم العميل", role: { en: "Founder, X", ar: "مؤسس X" }, text: { en: "...", ar: "..." } },
  */
  testimonials: [],

  /* ---------- التصنيفات ---------- */
  categories: [
    { id: "reels",  label: { en: "Creative Reels",    ar: "مقاطع إبداعية" } },
    { id: "ads",    label: { en: "Commercial Ads",    ar: "إعلانات" } },
    { id: "motion", label: { en: "Motion Graphics",   ar: "موشن غرافيك" } },
    { id: "cine",   label: { en: "Cinematography",    ar: "تصوير سينمائي" } },
    { id: "vfx",    label: { en: "VFX & Compositing", ar: "مؤثرات ودمج" } },
    { id: "ai",     label: { en: "AI Video",          ar: "فيديو بالذكاء الاصطناعي" } },
    { id: "color",  label: { en: "Color Grading",     ar: "تلوين" } }
  ],

  /* ---------- الأعمال ----------
     id: اسم الملف بمجلد media (w01 يعني media/w01.mp4 و w01-preview.mp4 و w01.jpg)
     tags: التصنيفات (من القائمة فوق)
     wide: true للفيديو العرضي (أفقي)
     الترتيب هون هو نفس ترتيب العرض بالموقع.
  */
  works: [
    { id: "w15", wide: true, tags: ["cine", "ads", "motion"], client: "Qura Al-Sham",
      title: { en: "Qura Al-Sham — Real Estate Film", ar: "قرى الشام — فيلم عقاري" },
      desc:  { en: "Aerial cinematography with tracked 3D labels and location callouts for a commercial project.", ar: "تصوير جوي مع عناوين ثلاثية الأبعاد متتبّعة لمشروع تجاري." } },
    { id: "w08", tags: ["ai", "vfx", "ads"], client: "EBRO Real Estate",
      title: { en: "EBRO Real Estate", ar: "إبرو للعقارات" },
      desc:  { en: "AI-built luxury set, composited presenter and animated service icons. Delivered in 4K.", ar: "استوديو فاخر مُنشأ بالذكاء الاصطناعي، ودمج المقدّمة، وأيقونات خدمات متحركة. بدقة 4K." } },
    { id: "w07", tags: ["ads", "motion", "vfx"], client: "EXU — Belgium",
      title: { en: "EXU Pro Motion — Solar Energy", ar: "EXU — طاقة شمسية" },
      desc:  { en: "French-language ad for a Belgian solar company: kinetic captions, light-trail transitions, product set.", ar: "إعلان باللغة الفرنسية لشركة طاقة شمسية في بلجيكا: نصوص متحركة، وانتقالات ضوئية، واستوديو للمنتج." } },
    { id: "w06", tags: ["ads", "vfx", "color"], client: "Tia Production",
      title: { en: "Tia Real Collagen Plus", ar: "تيا كولاجين" },
      desc:  { en: "Beauty product ad with a warm, glowing set, product reveals and golden typography.", ar: "إعلان لمنتج تجميل في استوديو دافئ، مع إبراز المنتج ونصوص ذهبية." } },
    { id: "w03", tags: ["ads", "vfx", "ai"], client: "Busla — Iraq",
      title: { en: "Busla — Q2 Campaign", ar: "بوصلة — حملة الربع الثاني" },
      desc:  { en: "Presenter keyed into a virtual studio, animated Iraq map and brand graphics.", ar: "دمج المقدّم في استوديو افتراضي، مع خريطة متحركة للعراق ورسوميات العلامة التجارية." } },
    { id: "w13", tags: ["ads", "motion"], client: "Qariba",
      title: { en: "Qariba — Digital Identity", ar: "قريبة — الهوية الرقمية" },
      desc:  { en: "Glassmorphism UI animations and neon icons explaining digital identity.", ar: "تحريك واجهات زجاجية وأيقونات نيون لشرح مفهوم الهوية الرقمية." } },
    { id: "w05", tags: ["ads", "vfx", "motion"], client: "My-Home Style",
      title: { en: "My-Home Style — App Launch", ar: "My-Home Style — إطلاق تطبيق" },
      desc:  { en: "Neon-blue product set, HUD elements and app promo for a home-goods store.", ar: "استوديو بإضاءة نيون زرقاء، وعناصر HUD، وترويج لتطبيق متجر أدوات منزلية." } },
    { id: "w02", tags: ["vfx", "motion", "ai"],
      title: { en: "Network Expansion 2026", ar: "توسّع الشبكة 2026" },
      desc:  { en: "Before/after breakdown: raw studio shot rebuilt into a branded set with map animations.", ar: "قبل وبعد: لقطة خام تحوّلت إلى استوديو بهوية العلامة التجارية مع خرائط متحركة." } },
    { id: "w01", tags: ["motion", "reels"],
      title: { en: "Mental Health Explainer", ar: "شرح الصحة النفسية" },
      desc:  { en: "Educational reel with 3D elements, particle effects and bilingual typography.", ar: "مقطع توعوي بعناصر ثلاثية الأبعاد، وتأثيرات جزيئات، ونصوص بلغتين." } },
    { id: "w04", tags: ["ads", "motion"], client: "Training Time",
      title: { en: "Training Time — Kosmetik Schule", ar: "Training Time — أكاديمية تجميل" },
      desc:  { en: "Multi-screen promo for a beauty academy — every frame tells a story.", ar: "إعلان متعدد الشاشات لأكاديمية تجميل، كل إطار فيه يروي قصة." } },
    { id: "w09", tags: ["reels", "vfx", "motion"],
      title: { en: "Skin Clinic — Collagen", ar: "عيادة بشرة — كولاجين" },
      desc:  { en: "Doctor reel with a rebuilt warm office set and clean animated captions.", ar: "مقطع لطبيب مع إعادة بناء عيادته باستوديو دافئ ونصوص متحركة أنيقة." } },
    { id: "w12", tags: ["reels", "color", "motion"],
      title: { en: "Smile Design — Dental Clinic", ar: "تصميم الابتسامة — عيادة أسنان" },
      desc:  { en: "Soft cinematic grade, 3D teeth inserts and elegant Arabic typography.", ar: "تلوين سينمائي ناعم، عناصر أسنان ثلاثية الأبعاد، وخط عربي أنيق." } },
    { id: "w10", tags: ["reels", "motion"],
      title: { en: "Dental Hygiene Awareness", ar: "توعية — التعقيم في عيادة الأسنان" },
      desc:  { en: "Retention-focused reel with question-card reveals and countdown structure.", ar: "مقطع مصمَّم لإبقاء المشاهد، ببطاقات أسئلة وعدّ تنازلي." } },
    { id: "w14", tags: ["ads", "motion", "reels"],
      title: { en: "Dental Implant Course", ar: "دورة زراعة الأسنان" },
      desc:  { en: "Course promo with UI mockups, notification pop-ups and bold kinetic type.", ar: "إعلان لدورة تدريبية مع واجهات، وإشعارات منبثقة، ونصوص متحركة." } },
    { id: "w11", tags: ["cine", "motion"],
      title: { en: "Drone — Daraa Residential", ar: "تصوير جوي — مشروع سكني في درعا" },
      desc:  { en: "Drone footage with plot highlighting, map tracking and on-location presenter.", ar: "تصوير بالدرون مع تحديد المقاسم، وتتبّع خرائط، ومقدّم في الموقع." } }
  ]
};
