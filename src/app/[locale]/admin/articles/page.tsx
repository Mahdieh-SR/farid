import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";

export default async function Page() {
  const items = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <div className="hrow"><h1 className="h2" style={{ fontSize: 36 }}>مقالات</h1><Link className="btn bm sm" href="/admin/articles/new">مقاله جدید</Link></div>
      <div className="bx"><ul className="lst">
        {items.map((a) => (
          <li key={a.id}><Link href={`/admin/articles/${a.id}`}>{a.title}</Link><small>{a.published ? "منتشرشده" : "پیش‌نویس"}</small></li>
        ))}
        {items.length === 0 && <li>مقاله‌ای نیست.</li>}
      </ul></div>
    </>
  );
}
