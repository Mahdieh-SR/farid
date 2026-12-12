import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

// فقط برای توسعه. جایگزین آن درگاه تاباپی می‌شود (verify سمت سرور).
export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (process.env.PAYMENT_MODE !== "simulate") {
    return NextResponse.json({ error: "پرداخت آزمایشی فعال نیست" }, { status: 403 });
  }
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "ابتدا وارد حساب شوید" }, { status: 401 });
  const { id } = await ctx.params;
  const order = await prisma.order.findUnique({ where: { id } });
  if (!order || order.userId !== session.user.id) return NextResponse.json({ error: "سفارش پیدا نشد" }, { status: 404 });
  if (order.status === "PAID") return NextResponse.json({ ok: true });

  await prisma.$transaction([
    prisma.order.update({ where: { id }, data: { status: "PAID", refId: "SIM-" + Date.now() } }),
    prisma.enrollment.upsert({
      where: { userId_courseId: { userId: order.userId, courseId: order.courseId } },
      create: { userId: order.userId, courseId: order.courseId },
      update: {},
    }),
  ]);
  return NextResponse.json({ ok: true });
}
