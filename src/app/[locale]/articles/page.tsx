import { Link } from "@/i18n/navigation";
import { Shell } from "@/components/Shell";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "مقالات | FARID KOUPAEI" };

export default async function Page() {
  const items = await prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
  return (
    <Shell>
      <div className="k">مقالات</div>
      <h1 className="h2">محتوای <b>آموزشی</b></h1>
      <div className="ar" style={{ marginTop: 40 }}>
        {items.length === 0 && <p className="sub">هنوز مقاله‌ای منتشر نشده است.</p>}
        {items.map((a) => (
          <Link key={a.id} href={`/articles/${a.slug}`}><small>{a.createdAt.toLocaleDateString("fa-IR")}</small><h3>{a.title}</h3><p style={{ color: "var(--mu)", margin: "8px 0 0" }}>{a.excerpt}</p></Link>
        ))}
      </div>
    </Shell>
  );
}
