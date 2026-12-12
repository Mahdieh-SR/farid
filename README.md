# FARID KOUPAEI

## اجرا
1. `npm install`
2. `.env.example` را کپی کن به `.env` و پر کن (DATABASE_URL و NEXTAUTH_SECRET)
3. `npx prisma generate`
4. `npx prisma migrate dev --name step2` (جدول‌ها قبلاً ساخته شده‌اند؛ اگر تغییری نبود پیام می‌دهد)
5. `npx prisma db seed` (ادمین و ۳ دوره نمونه)
6. `npm run dev`

## صفحات
/ ، /courses ، /courses/[slug] ، /register ، /login ، /panel ، /pay/[id]
پرداخت فعلاً آزمایشی است (PAYMENT_MODE=simulate). درگاه تاباپی بعداً جایگزین می‌شود.

## ادمین (/admin)
داشبورد، دوره‌ها و درس‌ها (لینک ویدئو)، مقالات، نظرها، پیام‌ها، سفارش‌ها. آپلود عکس در پوشه `uploads/` (خارج از public).
مقالات عمومی: /articles
