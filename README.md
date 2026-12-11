# موقع MANAR ALMLIS — طريقة التعديل

كل محتوى الموقع موجود بملف واحد: **`content.js`**. ما في داعي تلمس أي ملف تاني.

## التعديل من الموبايل أو الكمبيوتر (من GitHub مباشرة)
1. افتح صفحة المستودع على GitHub ← اضغط على `content.js`.
2. اضغط على أيقونة القلم ✏️ (Edit).
3. غيّر النص اللي بين علامات التنصيص `" "` فقط.
4. اضغط **Commit changes**. بعد دقيقة أو دقيقتين بيتحدّث الموقع لحاله على نفس الرابط.

> انتبه: لا تمسح الفواصل `,` ولا الأقواس `{ }` `[ ]` — إذا انمسحوا الموقع بيوقف. إذا صار هيك، ارجع للنسخة القديمة من History.

## أمثلة
**تغيير رقم الواتساب:**
```js
whatsapp: "963952651066",
```

**تغيير الأرقام (الإحصائيات):**
```js
{ value: "20+", label: { en: "Showcased projects", ar: "مشروع معروض" } },
```

**تغيير اسم فيديو أو تصنيفه:** دوّر على `works` وغيّر `title` أو `tags`.
التصنيفات المتاحة: `reels` `ads` `motion` `cine` `vfx` `ai` `color`.

## إضافة فيديو جديد
1. جهّز 3 ملفات بنفس الاسم (مثلاً `w16`) وارفعهم على مجلد `media`:
   - `w16.mp4` — الفيديو الكامل (يفضّل أقل من 50 ميغا)
   - `w16-preview.mp4` — مقطع قصير 5 ثواني بدون صوت (معاينة)
   - `w16.jpg` — صورة الغلاف
2. زيد سطر بقائمة `works` بـ `content.js`:
```js
{ id: "w16", tags: ["ads", "motion"], client: "اسم العميل",
  title: { en: "Project name", ar: "اسم المشروع" },
  desc:  { en: "Short description", ar: "وصف قصير" } },
```
الترتيب بالقائمة = الترتيب بالموقع. `wide: true` للفيديو العرضي.

**تجهيز الملفات بأمر واحد (ffmpeg):**
```powershell
ffmpeg -i input.mp4 -vf scale=1080:-2 -c:v libx264 -crf 23 -maxrate 3500k -bufsize 7000k -c:a aac -b:a 128k -movflags +faststart w16.mp4
ffmpeg -ss 5 -t 5 -i input.mp4 -vf scale=360:-2 -an -c:v libx264 -crf 28 -movflags +faststart w16-preview.mp4
ffmpeg -ss 5 -i input.mp4 -frames:v 1 -vf scale=360:-2 w16.jpg
```

## الصور الشخصية
- `media/photo.jpg` ← صورة قسم "عني"
- `media/photo-hero.jpg` ← صورة الواجهة (إذا ما في، بتطلع 3 ريلز بدالها)

## آراء العملاء
القسم مخفي لأنه فاضي. ضيف آراء حقيقية بـ `testimonials` وبيظهر لحاله.
