import { prisma } from "@/lib/db";
import { setHandled } from "@/app/[locale]/admin/actions";

const TYPE = { CONSULTING: "مشاوره", WORKSHOP: "کارگاه", BUSINESS: "همکاری تجاری", COURSE: "خرید دوره" } as const;

export default async function Page() {
  const items = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>پیام‌ها</h1>
      {items.length === 0 && <div className="bx">پیامی نیست.</div>}
      {items.map((m) => (
        <div className="bx" key={m.id} style={{ opacity: m.handled ? 0.55 : 1 }}>
          <div className="hrow">
            <strong>{m.name}</strong>
            <small>{TYPE[m.type]} · {m.createdAt.toLocaleDateString("fa-IR")}</small>
          </div>
          <p dir="auto" style={{ margin: "6px 0" }}>{m.contact}</p>
          {m.message && <p dir="auto" style={{ margin: "6px 0", color: "var(--mu)", whiteSpace: "pre-wrap" }}>{m.message}</p>}
          <form action={setHandled}>
            <input type="hidden" name="id" value={m.id} />
            <input type="hidden" name="handled" value={m.handled ? "0" : "1"} />
            <button className="btn bo sm" type="submit">{m.handled ? "علامت‌گذاری به‌عنوان بررسی‌نشده" : "بررسی شد"}</button>
          </form>
        </div>
      ))}
    </>
  );
}
