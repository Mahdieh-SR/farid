import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(2, "نام را وارد کنید").max(100),
  contact: z.string().trim().min(5, "شماره تماس یا آیدی تلگرام را وارد کنید").max(100),
  type: z.enum(["CONSULTING", "WORKSHOP", "BUSINESS", "COURSE"]),
  message: z.string().trim().max(2000).optional(),
  website: z.string().optional(), // honeypot
});

// محدودیت ساده: ۵ درخواست در ۱۰ دقیقه برای هر IP (در حافظه، با ری‌استارت پاک می‌شود)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "تعداد درخواست زیاد است. کمی بعد دوباره امتحان کنید." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "درخواست نامعتبر است" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "اطلاعات نامعتبر است" }, { status: 400 });
  }
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // ربات: بی‌صدا نادیده بگیر
  try {
    await prisma.contactMessage.create({ data });
  } catch {
    return NextResponse.json({ error: "خطای سرور. بعداً دوباره تلاش کنید." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
