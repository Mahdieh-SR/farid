import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "ابتدا وارد حساب شوید" }, { status: 401 });
  const parsed = z.object({ courseId: z.string().min(1) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "درخواست نامعتبر است" }, { status: 400 });

  const course = await prisma.course.findFirst({ where: { id: parsed.data.courseId, published: true } });
  if (!course) return NextResponse.json({ error: "دوره پیدا نشد" }, { status: 404 });
  const enrolled = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (enrolled) return NextResponse.json({ error: "این دوره را قبلاً خریده‌اید" }, { status: 409 });

  const order = await prisma.order.create({
    data: { userId: session.user.id, courseId: course.id, amount: course.price },
  });
  return NextResponse.json({ orderId: order.id });
}
