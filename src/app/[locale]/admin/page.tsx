import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export default async function Page() {
  const [users, paid, unhandled, courses] = await Promise.all([
    prisma.user.count(),
    prisma.order.aggregate({ where: { status: "PAID" }, _sum: { amount: true }, _count: true }),
    prisma.contactMessage.count({ where: { handled: false } }),
    prisma.course.count(),
  ]);
  const items = [
    ["کاربران", users.toLocaleString("fa-IR")],
    ["سفارش پرداخت‌شده", paid._count.toLocaleString("fa-IR")],
    ["مجموع فروش", toman(paid._sum.amount ?? 0)],
    ["پیام بررسی‌نشده", unhandled.toLocaleString("fa-IR")],
    ["دوره‌ها", courses.toLocaleString("fa-IR")],
  ];
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>داشبورد</h1>
      <div className="dash">
        {items.map(([t, v]) => (
          <div className="bx" key={t}><small>{t}</small><strong>{v}</strong></div>
        ))}
      </div>
    </>
  );
}
