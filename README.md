# 🎂 Birthday Mystery Game

یک تجربه‌ی تولد **Mobile First** با ظاهر مینیمال، Material You / Material 3 و فضای Mystery Game.

## اجرا

هیچ Build Step یا نصب پکیجی لازم نیست.

1. فایل‌ها را در یک Repository گیت‌هاب قرار بده.
2. برای تست سریع، `index.html` را در مرورگر باز کن.
3. برای انتشار روی GitHub Pages:
   - Repository → Settings
   - Pages
   - Deploy from a branch
   - Branch: `main` و Folder: `/ (root)`
   - Save

## ساختار

- `index.html` — ساختار صفحات
- `styles.css` — طراحی Material You و Responsive
- `script.js` — سؤال‌ها، منطق پاسخ‌ها، دارک مود، موزیک و انیمیشن
- `assets/` — عکس و موزیک شخصی

## وارد کردن سؤال‌های واقعی

در ابتدای `script.js` بخش `CHALLENGES` را پیدا کن.

هر مرحله یکی از این دو نوع است:

- `type: "options"` برای چندگزینه‌ای؛ `answer` شماره گزینه است و از 0 شروع می‌شود.
- `type: "text"` برای پاسخ متنی؛ `answer` متن جواب صحیح است.

مثال:

```js
{
  title: "مرحله اول",
  icon: "🧩",
  question: "پایتخت ایران چیست؟",
  description: "یه سؤال ساده برای شروع 😄",
  type: "options",
  options: ["تهران", "شیراز", "تبریز"],
  answer: 0,
  wrongMessage: "نه 😂 دوباره فکر کن."
}
```

## عکس و ویدئو

فایل‌های شخصی را داخل `assets/` بگذار.

برای ویدئوی نهایی می‌توانی در `index.html` بخش `media-placeholder` را با `<video controls>` جایگزین کنی.

نام فایل پیشنهادی:

- `final-video.mp4`
- `photo-01.jpg`
- `photo-02.jpg`

## موزیک

اگر `assets/music.mp3` وجود داشته باشد، دکمه‌ی موزیک از همان فایل استفاده می‌کند.

**نکته:** بعضی مرورگرها پخش خودکار صدا را تا قبل از تعامل کاربر اجازه نمی‌دهند؛ در این پروژه شروع بازی یک تعامل کاربر است و بعد از آن تلاش می‌شود موزیک پخش شود.

## شخصی‌سازی

برای رنگ‌های اصلی در `styles.css` متغیرهای ابتدای `:root` را تغییر بده. ساختار طوری نوشته شده که بعداً بتوانیم Dynamic Color، صفحه‌های تصویری، تایمر، امتیاز، رمز عبور و افکت‌های اختصاصی را هم اضافه کنیم.
