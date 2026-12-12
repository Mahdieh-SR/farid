import { Link } from "@/i18n/navigation";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Shell } from "@/components/Shell";
import { LogoutButton } from "@/components/Buttons";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "پنل من | FARID KOUPAEI" };

const STATUS = { PENDING: "در انتظار پرداخت", PAID: "پرداخت‌شده", FAILED: "ناموفق" } as const;

export default async function Page() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?next=/panel");
  const [enrollments, orders] = await Promise.all([
    prisma.enrollment.findMany({ where: { userId: session.user.id }, include: { course: true }, orderBy: { createdAt: "desc" } }),
    prisma.order.findMany({ where: { userId: session.user.id }, include: { course: true }, orderBy: { createdAt: "desc" } }),
  ]);
  return (
    <Shell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="k">پنل کاربری</div>
          <h1 className="h2">سلام، {session.user.name}</h1>
        </div>
        <LogoutButton />
      </div>
      <h2 className="tl2">دوره‌های من</h2>
      <div className="bx">
        {enrollments.length === 0 ? (
          <p>هنوز دوره‌ای نخریده‌اید. <Link href="/courses" style={{ color: "var(--m)" }}>مشاهده دوره‌ها</Link></p>
        ) : (
          <ul className="lst">
            {enrollments.map((e) => (
              <li key={e.id}>
                <span>{e.course.title}</span>
                <Link href={`/courses/${e.course.slug}`} style={{ color: "var(--m)" }}>ورود به دوره</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <h2 className="tl2">سفارش‌های من</h2>
      <div className="bx">
        {orders.length === 0 ? (
          <p>سفارشی ندارید.</p>
        ) : (
          <ul className="lst">
            {orders.map((o) => (
              <li key={o.id}>
                <span>{o.course.title} · {toman(o.amount)}</span>
                {o.status === "PENDING" ? (
                  <Link href={`/pay/${o.id}`} style={{ color: "var(--m)" }}>{STATUS[o.status]}، پرداخت</Link>
                ) : (
                  <small>{STATUS[o.status]}</small>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Shell>
  );
}
