# Alex Rivera — On-Page SEO Portfolio

پورتفولیوی تعاملی برای نمایش عملی مهارت‌های **On-Page SEO**. این سایت یک سایت شرکتی نیست؛ یک **کیس‌استادی نمایشی** است که هر تکنیک سئو را به‌صورت زنده و قابل کلیک نشان می‌دهد (نه فقط توضیح متنی).

🔗 برای مشاهده، فایل `index.html` را در مرورگر باز کنید (نیاز به اینترنت دارد چون کتابخانه‌ها از CDN بارگذاری می‌شوند).

---

## ساختار پروژه

```
seo-portfolio/
├── index.html          # کل صفحه و تمام سکشن‌ها
├── css/
│   └── style.css       # دیزاین سیستم (رنگ‌ها، گلس‌مورفیسم، انیمیشن‌ها، ریسپانسیو)
├── js/
│   └── main.js         # تمام رفتارهای تعاملی و انیمیشن‌ها
└── assets/              # پوشه رزرو برای تصاویر/آیکون‌های اضافه (در حال حاضر خالی)
```

## تکنولوژی‌های استفاده‌شده (همه از CDN)

| کتابخانه | کاربرد |
|---|---|
| Bootstrap 5 | گرید و کامپوننت‌های پایه |
| Font Awesome 6 | آیکون‌ها |
| AOS | انیمیشن Scroll Reveal |
| GSAP + ScrollTrigger | انیمیشن ورود سکشن‌ها |
| Typed.js | تایپ متحرک در هدر |
| CountUp.js | شمارنده‌های آماری |
| Chart.js | نمودارهای خطی، میله‌ای و doughnut |

هیچ فریم‌ورکی (React و…) استفاده نشده؛ فقط HTML5 + CSS3 + Vanilla JS.

## سکشن‌های سایت

1. **Hero** — عنوان متحرک، آمار انیمیشنی، آیکون‌های شناور سه‌بعدی
2. **About This Project** — معرفی هدف پروژه
3. **Interactive SEO Checklist** — ۳۰ آیتم قابل تیک‌زدن با نوار پیشرفت زنده
4. **SEO Score Dashboard** — رینگ دایره‌ای انیمیشنی + نوار‌های درصد
5. **Before vs After** — ۵ مقایسه واقعی (URL، Title، Meta، تصویر، Heading)
6. **Google SERP Simulator** — پیش‌نمایش زنده‌ی نتیجه گوگل با ورودی قابل ویرایش
7. **Keyword Research Dashboard** — جدول کلمات کلیدی + نمودار روند ۱۲ ماهه
8. **Keyword Density Analyzer** — نمودار doughnut برای توزیع تراکم کلمات کلیدی
9. **Image SEO** — نام‌گذاری فایل، Alt Text، فشرده‌سازی، Lazy Load
10. **Internal Linking Structure** — دیاگرام جریان لینک‌دهی داخلی
11. **Structured Data** — تب‌های Schema.org (Article / FAQ / Breadcrumb / Organization / Product) با دکمه کپی
12. **Core Web Vitals** — گیج‌های انیمیشنی LCP / INP / CLS
13. **Technical SEO** — robots.txt، Sitemap، Canonical، HTTPS و…
14. **SEO Tools** — ابزارهای روزمره (Search Console، Ahrefs، Semrush و…)
15. **SEO Process Timeline** — مراحل کاری از تحقیق تا بهبود مستمر
16. **Case Study** — نتایج نمونه (+۱۸۰٪ ترافیک ارگانیک) با نمودارها؛ به‌وضوح به‌عنوان **داده نمونه** علامت‌گذاری شده
17. **Featured Projects**، **About Me**، **Contact Form**
18. **Footer** با شبکه‌های اجتماعی و دکمه Back to Top

## ویژگی‌های سئوی فنی رعایت‌شده در خود صفحه

- HTML5 معنایی (`<header>`, `<main>`, `<section>`, `<footer>`)
- سلسله‌مراتب صحیح هدینگ‌ها (یک `h1`، سپس `h2`/`h3`)
- برچسب‌های ARIA برای ناوبری، دکمه‌ها و آیکون‌ها
- Meta Tags کامل: description، Open Graph، Twitter Card، canonical، robots
- سه بلاک JSON-LD واقعی: `Person`، `BreadcrumbList` و نمونه‌های Schema در سکشن Structured Data
- پشتیبانی از `prefers-reduced-motion`
- طراحی کاملاً ریسپانسیو (موبایل تا دسکتاپ)

## شخصی‌سازی سریع

- **رنگ‌ها و فونت‌ها**: در ابتدای `css/style.css` بخش `:root` را ویرایش کنید.
- **آمار و اعداد Hero/Case Study**: مقدار `data-target` روی هر `<span class="countup">` در `index.html`.
- **آیتم‌های چک‌لیست**: آرایه `checklistData` در `js/main.js`.
- **داده‌های جدول کلمات کلیدی**: آرایه `keywordData` در `js/main.js`.
- **نمونه‌های Schema**: آبجکت `schemaSamples` در `js/main.js`.
- **متن فرم تماس**: فرم صرفاً نمایشی است و پیامی ارسال نمی‌کند؛ برای اتصال واقعی باید به یک سرویس بک‌اند یا فرم‌هندلر (مثل Formspree) وصل شود.

## نکات مهم

- تمام کتابخانه‌ها از CDN بارگذاری می‌شوند؛ برای اجرا نیاز به اتصال اینترنت دارید.
- محتوای Case Study و پروژه‌های نمونه، **داده نمایشی برای پورتفولیو** هستند و در خود صفحه نیز به این موضوع تصریح شده.
- برای دیپلوی: کل پوشه `seo-portfolio/` را روی هر هاست استاتیک (GitHub Pages، Netlify، Vercel) آپلود کنید — نیازی به بیلد یا سرور بک‌اند نیست.
