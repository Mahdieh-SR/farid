"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin, fail } from "@/lib/admin";

const slug = z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug فقط حروف کوچک انگلیسی، عدد و خط تیره");
const str = (min: number, max: number, label: string) =>
  z.string().trim().min(min, `${label} را وارد کنید`).max(max, `${label} خیلی طولانی است`);
const idOf = (fd: FormData) => String(fd.get("id") ?? "");
const on = (fd: FormData, k: string) => fd.get(k) === "on";

export async function saveCourse(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  const back = id ? `/admin/courses/${id}` : "/admin/courses/new";
  const p = z
    .object({
      title: str(2, 150, "عنوان"),
      slug,
      summary: str(2, 1000, "توضیح کوتاه"),
      price: z.coerce.number().int("قیمت باید عدد صحیح باشد").min(0).max(1_000_000_000),
      coverUrl: z.string().trim().max(300).optional(),
    })
    .safeParse(Object.fromEntries(fd));
  if (!p.success) fail(back, p.error.issues[0]?.message ?? "اطلاعات نامعتبر است");
  const data = { ...p.data, coverUrl: p.data.coverUrl || null, published: on(fd, "published") };
  let c: { id: string };
  try {
    c = id ? await prisma.course.update({ where: { id }, data }) : await prisma.course.create({ data });
  } catch {
    fail(back, "ذخیره نشد. احتمالاً این slug قبلاً استفاده شده است.");
  }
  revalidatePath("/courses");
  redirect(`/admin/courses/${c.id}`);
}

export async function deleteCourse(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  const orders = await prisma.order.count({ where: { courseId: id } });
  if (orders > 0) {
    await prisma.course.update({ where: { id }, data: { published: false } }); // سفارش دارد، فقط پنهان می‌شود
  } else {
    await prisma.course.delete({ where: { id } });
  }
  revalidatePath("/courses");
  redirect("/admin/courses");
}

export async function saveLesson(fd: FormData) {
  await requireAdmin();
  const courseId = String(fd.get("courseId") ?? "");
  const back = `/admin/courses/${courseId}`;
  const p = z
    .object({
      title: str(1, 150, "عنوان درس"),
      videoUrl: z.string().trim().max(500).refine((v) => v === "" || /^https?:\/\//.test(v), "لینک ویدئو باید با http شروع شود"),
      position: z.coerce.number().int().min(0).max(1000),
    })
    .safeParse(Object.fromEntries(fd));
  if (!p.success) fail(back, p.error.issues[0]?.message ?? "اطلاعات نامعتبر است");
  const data = { title: p.data.title, videoUrl: p.data.videoUrl || null, position: p.data.position };
  const id = idOf(fd);
  if (id) await prisma.lesson.update({ where: { id }, data });
  else await prisma.lesson.create({ data: { ...data, courseId } });
  revalidatePath("/courses");
  redirect(back);
}

export async function deleteLesson(fd: FormData) {
  await requireAdmin();
  await prisma.lesson.delete({ where: { id: idOf(fd) } });
  revalidatePath("/courses");
  redirect(`/admin/courses/${String(fd.get("courseId") ?? "")}`);
}

export async function saveArticle(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  const back = id ? `/admin/articles/${id}` : "/admin/articles/new";
  const p = z
    .object({ title: str(2, 200, "عنوان"), slug, excerpt: str(2, 400, "خلاصه"), content: str(2, 50000, "متن مقاله") })
    .safeParse(Object.fromEntries(fd));
  if (!p.success) fail(back, p.error.issues[0]?.message ?? "اطلاعات نامعتبر است");
  const data = { ...p.data, published: on(fd, "published") };
  let a: { id: string };
  try {
    a = id ? await prisma.article.update({ where: { id }, data }) : await prisma.article.create({ data });
  } catch {
    fail(back, "ذخیره نشد. احتمالاً این slug قبلاً استفاده شده است.");
  }
  revalidatePath("/articles");
  redirect(`/admin/articles/${a.id}`);
}

export async function deleteArticle(fd: FormData) {
  await requireAdmin();
  await prisma.article.delete({ where: { id: idOf(fd) } });
  revalidatePath("/articles");
  redirect("/admin/articles");
}

export async function saveTestimonial(fd: FormData) {
  await requireAdmin();
  const p = z
    .object({ name: str(2, 100, "نام"), business: z.string().trim().max(150).optional(), quote: str(5, 1500, "متن نظر") })
    .safeParse(Object.fromEntries(fd));
  if (!p.success) fail("/admin/testimonials", p.error.issues[0]?.message ?? "اطلاعات نامعتبر است");
  const data = { ...p.data, business: p.data.business || null, published: on(fd, "published") };
  const id = idOf(fd);
  if (id) await prisma.testimonial.update({ where: { id }, data });
  else await prisma.testimonial.create({ data });
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(fd: FormData) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id: idOf(fd) } });
  redirect("/admin/testimonials");
}

export async function setHandled(fd: FormData) {
  await requireAdmin();
  await prisma.contactMessage.update({ where: { id: idOf(fd) }, data: { handled: fd.get("handled") === "1" } });
  revalidatePath("/admin/messages");
  redirect("/admin/messages");
}
