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
    title:    { en: "Edits that make people *stop scrolling.*", ar: "مونتاج بيخلّي الناس *توقف عن السكرول.*" },
    subtitle: { en: "I turn ideas and raw footage into visual stories — creative editing, motion graphics, VFX and AI-assisted production for brands and creators across the Arab world and Europe.",
                ar: "بحوّل الأفكار واللقطات الخام لقصص بصرية — مونتاج إبداعي، موشن غرافيك، مؤثرات بصرية، وإنتاج بمساعدة الذكاء الاصطناعي لبراندات وصنّاع محتوى بالعالم العربي وأوروبا." },
    /* الفيديوهات اللي بتطلع جنب العنوان (أرقامها من قائمة works تحت) */
    showcase: ["w08", "w07", "w06"]
  },

  /* ---------- الأرقام ---------- */
  stats: [
    { value: "3+",  label: { en: "Years of experience", ar: "سنين خبرة" } },
    { value: "15+", label: { en: "Showcased projects",  ar: "مشروع معروض" } },
    { value: "5",   label: { en: "Countries served",    ar: "دول اشتغلت معها" } },
    { value: "7",   label: { en: "Specialties",         ar: "تخصصات" } }
  ],

  /* ---------- عني ---------- */
  about: {
    title: { en: "Ideas, turned into visual experiences.", ar: "أفكار بتتحوّل لتجارب بصرية." },
    text: {
      en: "I'm a video editor, motion designer and photographer with 3 years of experience in visual content, creative editing and cinematography. I blend artistic sense, visual storytelling and modern techniques — with obsessive attention to detail, quality and direction. I've worked on local and international projects across Arab and European markets, and I integrate AI into both production and post-production.",
      ar: "مونتير ومصمم موشن غرافيك ومصور، عندي خبرة 3 سنين بصناعة المحتوى البصري والمونتاج الإبداعي والتصوير. بشتغل على تحويل الأفكار لتجارب بصرية بتجمع بين الحس الفني والسرد البصري والتقنيات الحديثة، مع اهتمام بالتفاصيل والجودة والإخراج. اشتغلت على مشاريع محلية ودولية بعدة أسواق عربية وأوروبية، وبوظّف تقنيات الذكاء الاصطناعي بمراحل الإنتاج وما بعد الإنتاج."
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
      text: { en: "Pacing, rhythm and hooks built for retention.", ar: "إيقاع وهوك ومونتاج مبني ليخلّي المشاهد يكمل للآخر." } },
    { icon: "motion", title: { en: "Motion Graphics",                 ar: "موشن غرافيك" },
      text: { en: "Kinetic typography, infographics and animated branding.", ar: "نصوص متحركة، إنفوغرافيك، وهوية متحركة." } },
    { icon: "camera", title: { en: "Cinematography & Photography",    ar: "تصوير سينمائي وفوتوغرافي" },
      text: { en: "On-set shooting, drone and product photography.", ar: "تصوير بالموقع، درون، وتصوير منتجات." } },
    { icon: "ad",     title: { en: "Commercial & Social Media Ads",   ar: "إعلانات تجارية وسوشال ميديا" },
      text: { en: "Ads that sell — from concept to final export.", ar: "إعلانات بتبيع — من الفكرة للتصدير النهائي." } },
    { icon: "vfx",    title: { en: "Visual Effects & Compositing",    ar: "مؤثرات بصرية ودمج" },
      text: { en: "Virtual sets, tracking, keying and clean composites.", ar: "استوديوهات افتراضية، تتبّع، كروما ودمج نظيف." } },
    { icon: "color",  title: { en: "Cinematic Color Grading",         ar: "تلوين سينمائي" },
      text: { en: "A consistent, cinematic look that fits your brand.", ar: "لوك سينمائي ثابت بيناسب هوية البراند." } },
    { icon: "ai",     title: { en: "AI-Assisted Post-Production",     ar: "ما بعد الإنتاج بالذكاء الاصطناعي" },
      text: { en: "AI workflows for faster delivery and new possibilities.", ar: "أدوات ذكاء اصطناعي لتسليم أسرع وإمكانيات جديدة." } }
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
    { id: "reels",  label: { en: "Creative Reels",    ar: "ريلز إبداعية" } },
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
      desc:  { en: "AI-built luxury set, composited presenter and animated service icons. Delivered in 4K.", ar: "استوديو فخم مبني بالذكاء الاصطناعي، دمج المقدّمة، وأيقونات خدمات متحركة. تسليم 4K." } },
    { id: "w07", tags: ["ads", "motion", "vfx"], client: "EXU — Belgium",
      title: { en: "EXU Pro Motion — Solar Energy", ar: "EXU — طاقة شمسية" },
      desc:  { en: "French-language ad for a Belgian solar company: kinetic captions, light-trail transitions, product set.", ar: "إعلان بالفرنسي لشركة طاقة شمسية ببلجيكا: كابشن متحرك، ترانزيشن ضوئي، وستوديو منتج." } },
    { id: "w06", tags: ["ads", "vfx", "color"], client: "Tia Production",
      title: { en: "Tia Real Collagen Plus", ar: "تيا كولاجين" },
      desc:  { en: "Beauty product ad with a warm, glowing set, product reveals and golden typography.", ar: "إعلان منتج تجميل بستوديو دافي، ظهور المنتج، ونصوص ذهبية." } },
    { id: "w03", tags: ["ads", "vfx", "ai"], client: "Busla — Iraq",
      title: { en: "Busla — Q2 Campaign", ar: "بوصلة — حملة الربع الثاني" },
      desc:  { en: "Presenter keyed into a virtual studio, animated Iraq map and brand graphics.", ar: "دمج المقدّم باستوديو افتراضي، خريطة العراق متحركة، وغرافيك البراند." } },
    { id: "w13", tags: ["ads", "motion"], client: "Qariba",
      title: { en: "Qariba — Digital Identity", ar: "قريبة — الهوية الرقمية" },
      desc:  { en: "Glassmorphism UI animations and neon icons explaining digital identity.", ar: "أنيميشن واجهات زجاجية وأيقونات نيون لشرح الهوية الرقمية." } },
    { id: "w05", tags: ["ads", "vfx", "motion"], client: "My-Home Style",
      title: { en: "My-Home Style — App Launch", ar: "My-Home Style — إطلاق تطبيق" },
      desc:  { en: "Neon-blue product set, HUD elements and app promo for a home-goods store.", ar: "ستوديو أزرق نيون، عناصر HUD، وترويج تطبيق لمتجر أدوات منزلية." } },
    { id: "w02", tags: ["vfx", "motion", "ai"],
      title: { en: "Network Expansion 2026", ar: "توسّع الشبكة 2026" },
      desc:  { en: "Before/after breakdown: raw studio shot rebuilt into a branded set with map animations.", ar: "قبل وبعد: لقطة ستوديو خام تحوّلت لستوديو بهوية البراند مع خرائط متحركة." } },
    { id: "w01", tags: ["motion", "reels"],
      title: { en: "Mental Health Explainer", ar: "شرح الصحة النفسية" },
      desc:  { en: "Educational reel with 3D elements, particle effects and bilingual typography.", ar: "ريل توعوي بعناصر ثلاثية الأبعاد، جزيئات، ونصوص بلغتين." } },
    { id: "w04", tags: ["ads", "motion"], client: "Training Time",
      title: { en: "Training Time — Kosmetik Schule", ar: "Training Time — أكاديمية تجميل" },
      desc:  { en: "Multi-screen promo for a beauty academy — every frame tells a story.", ar: "برومو متعدد الشاشات لأكاديمية تجميل — كل فريم بيحكي قصة." } },
    { id: "w09", tags: ["reels", "vfx", "motion"],
      title: { en: "Skin Clinic — Collagen", ar: "عيادة بشرة — كولاجين" },
      desc:  { en: "Doctor reel with a rebuilt warm office set and clean animated captions.", ar: "ريل لطبيب مع ستوديو مكتب دافي ونصوص متحركة نظيفة." } },
    { id: "w12", tags: ["reels", "color", "motion"],
      title: { en: "Smile Design — Dental Clinic", ar: "تصميم الابتسامة — عيادة أسنان" },
      desc:  { en: "Soft cinematic grade, 3D teeth inserts and elegant Arabic typography.", ar: "تلوين سينمائي ناعم، عناصر أسنان ثلاثية الأبعاد، وخط عربي أنيق." } },
    { id: "w10", tags: ["reels", "motion"],
      title: { en: "Dental Hygiene Awareness", ar: "توعية — التعقيم بعيادة الأسنان" },
      desc:  { en: "Retention-focused reel with question-card reveals and countdown structure.", ar: "ريل مبني على الاحتفاظ بالمشاهد، كروت أسئلة وعدّ تنازلي." } },
    { id: "w14", tags: ["ads", "motion", "reels"],
      title: { en: "Dental Implant Course", ar: "كورس زراعة الأسنان" },
      desc:  { en: "Course promo with UI mockups, notification pop-ups and bold kinetic type.", ar: "برومو كورس مع واجهات، إشعارات منبثقة، ونصوص متحركة قوية." } },
    { id: "w11", tags: ["cine", "motion"],
      title: { en: "Drone — Daraa Residential", ar: "درون — مشروع سكني بدرعا" },
      desc:  { en: "Drone footage with plot highlighting, map tracking and on-location presenter.", ar: "تصوير درون مع تحديد الأراضي، تتبّع خرائط، ومقدّم بالموقع." } }
  ]
};
