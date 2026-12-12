import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { Shell } from "@/components/Shell";
import { BuyButton } from "@/components/Buttons";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toman } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await prisma.course.findFirst({
    where: { slug, published: true },
    include: { lessons: { orderBy: { position: "asc" } } },
  });
  if (!course) notFound();
  const session = await getServerSession(authOptions);
  const owned =
    !!session &&
    (session.user.role === "ADMIN" ||
      !!(await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
      })));

  return (
    <Shell>
      <div className="k">دوره</div>
      <h1 className="h2">{course.title}</h1>
      <p className="sub">{course.summary}</p>
      <div className="bx" style={{ marginTop: 30 }}>
        <h3 style={{ margin: "0 0 12px" }}>سرفصل‌ها</h3>
        <ol className="lst">
          {course.lessons.map((l) => (
            <li key={l.id}>
              <span>{l.title}</span>
              {owned && l.videoUrl ? (
                <a href={l.videoUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--m)" }}>مشاهده ویدئو</a>
              ) : (
                <small>{owned ? "ویدئو به‌زودی" : "قفل"}</small>
              )}
            </li>
          ))}
          {course.lessons.length === 0 && <li>سرفصل‌ها به‌زودی اضافه می‌شود.</li>}
        </ol>
      </div>
      <div style={{ marginTop: 30, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <strong style={{ fontSize: 28, color: "var(--m)" }}>{toman(course.price)}</strong>
        {owned ? (
          <Link className="btn bo" href="/panel">این دوره را دارید، رفتن به پنل</Link>
        ) : session ? (
          <BuyButton courseId={course.id} />
        ) : (
          <Link className="btn bm" href={`/login?next=/courses/${course.slug}`}>برای خرید وارد شوید</Link>
        )}
      </div>
    </Shell>
  );
}
