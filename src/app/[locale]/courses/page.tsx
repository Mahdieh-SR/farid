import { Link } from "@/i18n/navigation";
import { Shell } from "@/components/Shell";
import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "دوره‌ها | FARID KOUPAEI" };

export default async function Page() {
  const courses = await prisma.course.findMany({ where: { published: true }, orderBy: { createdAt: "asc" } });
  return (
    <Shell>
      <div className="k">آکادمی</div>
      <h1 className="h2">دوره‌های <b>آموزشی</b></h1>
      <div className="cg">
        {courses.length === 0 && <p className="sub">هنوز دوره‌ای منتشر نشده است.</p>}
        {courses.map((c, i) => (
          <article className="cd" key={c.id}>
            <span className="no en">{String(i + 1).padStart(2, "0")}</span>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>{c.title}</h2>
            <p>{c.summary}</p>
            <div className="pr">
              <span>{toman(c.price)}</span>
              <Link className="btn bm sm" href={`/courses/${c.slug}`}>مشاهده</Link>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
