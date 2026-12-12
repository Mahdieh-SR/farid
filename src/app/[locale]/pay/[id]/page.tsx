import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Shell } from "@/components/Shell";
import { SimPayButton } from "@/components/Buttons";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  const order = await prisma.order.findUnique({ where: { id }, include: { course: true } });
  if (!order || order.userId !== session.user.id) notFound();
  if (order.status === "PAID") redirect("/panel");
  return (
    <Shell>
      <div className="k">پرداخت</div>
      <h1 className="h2">{order.course.title}</h1>
      <p className="sub">مبلغ قابل پرداخت: {toman(order.amount)}</p>
      <div className="bx" style={{ marginTop: 24 }}>
        {process.env.PAYMENT_MODE === "simulate" ? (
          <>
            <p>حالت آزمایشی فعال است. پرداخت واقعی انجام نمی‌شود.</p>
            <SimPayButton orderId={order.id} />
          </>
        ) : (
          <p>درگاه پرداخت هنوز متصل نشده است.</p>
        )}
      </div>
    </Shell>
  );
}
