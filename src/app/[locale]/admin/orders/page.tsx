import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

const S = { PENDING: "در انتظار", PAID: "پرداخت‌شده", FAILED: "ناموفق" } as const;

export default async function Page() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 200, include: { user: true, course: true } });
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>سفارش‌ها</h1>
      <div className="bx"><ul className="lst">
        {orders.map((o) => (
          <li key={o.id}>
            <span>{o.user.name} · {o.course.title} · {toman(o.amount)}</span>
            <small>{S[o.status]} · {o.createdAt.toLocaleDateString("fa-IR")}</small>
          </li>
        ))}
        {orders.length === 0 && <li>سفارشی نیست.</li>}
      </ul></div>
    </>
  );
}
