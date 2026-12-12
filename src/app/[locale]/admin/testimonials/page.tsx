import { prisma } from "@/lib/db";
import { saveTestimonial, deleteTestimonial } from "@/app/[locale]/admin/actions";
import { ErrorBox } from "@/components/AdminForms";
import { ConfirmButton } from "@/components/AdminBits";

export default async function Page({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  const items = await prisma.testimonial.findMany({ orderBy: { id: "desc" } });
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>نظرها</h1>
      <ErrorBox e={e} />
      <div className="bx">
        <h3 style={{ margin: "0 0 12px" }}>نظر جدید</h3>
        <form className="fm" action={saveTestimonial}>
          <label>نام<input name="name" required /></label>
          <label>کسب‌وکار<input name="business" /></label>
          <label>متن نظر<textarea name="quote" rows={3} required /></label>
          <label style={{ display: "flex", gap: 10, alignItems: "center" }}><input type="checkbox" name="published" defaultChecked style={{ width: "auto" }} /> منتشر شود</label>
          <button className="btn bm sm" type="submit">افزودن</button>
        </form>
      </div>
      {items.map((t) => (
        <div className="bx" key={t.id}>
          <form className="fm" action={saveTestimonial}>
            <input type="hidden" name="id" value={t.id} />
            <label>نام<input name="name" required defaultValue={t.name} /></label>
            <label>کسب‌وکار<input name="business" defaultValue={t.business ?? ""} /></label>
            <label>متن نظر<textarea name="quote" rows={3} required defaultValue={t.quote} /></label>
            <label style={{ display: "flex", gap: 10, alignItems: "center" }}><input type="checkbox" name="published" defaultChecked={t.published} style={{ width: "auto" }} /> منتشر شود</label>
            <button className="btn bm sm" type="submit">ذخیره</button>
          </form>
          <form action={deleteTestimonial} style={{ marginTop: 8 }}>
            <input type="hidden" name="id" value={t.id} />
            <ConfirmButton message="حذف نظر؟">حذف</ConfirmButton>
          </form>
        </div>
      ))}
    </>
  );
}
