import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMe12345";
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name: "ادمین", email, passwordHash: await bcrypt.hash(password, 12), role: "ADMIN" },
  });

  const courses = [
    { slug: "sales-sss", title: "فروش و فن بیان SSS", summary: "از اولین جمله تا بستن فروش، با تمرین عملی. (متن نمونه)", price: 1500000 },
    { slug: "instagram-content", title: "اینستاگرام و تولید محتوا", summary: "ساخت ویدئو، رشد در اکسپلور و تبدیل مخاطب به مشتری. (متن نمونه)", price: 1800000 },
    { slug: "marketing-branding", title: "بازاریابی و برندسازی", summary: "ساخت برند شخصی و کسب‌وکاری که مردم بهش اعتماد کنن. (متن نمونه)", price: 2200000 },
  ];
  for (const c of courses) {
    await prisma.course.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        ...c,
        published: true,
        lessons: { create: [1, 2, 3].map((n) => ({ title: `درس ${n} (نمونه)`, position: n })) },
      },
    });
  }
  console.log(`Seed done. Admin: ${email}`);
}

main().finally(() => prisma.$disconnect());
