import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export default async function Page() {
  const courses = await prisma.course.findMany({ orderBy: { createdAt: "desc" }, include: { _count: { select: { lessons: true } } } });
  return (
    <>
      <div className="hrow"><h1 className="h2" style={{ fontSize: 36 }}>دوره‌ها</h1><Link className="btn bm sm" href="/admin/courses/new">دوره جدید</Link></div>
      <div className="bx"><ul className="lst">
        {courses.map((c) => (
          <li key={c.id}>
            <Link href={`/admin/courses/${c.id}`}>{c.title} <small>· {toman(c.price)} · {c._count.lessons.toLocaleString("fa-IR")} درس</small></Link>
            <small>{c.published ? "منتشرشده" : "پیش‌نویس"}</small>
          </li>
        ))}
        {courses.length === 0 && <li>دوره‌ای نیست.</li>}
      </ul></div>
    </>
  );
}
