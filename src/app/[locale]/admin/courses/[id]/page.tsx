import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { saveLesson, deleteLesson } from "@/app/[locale]/admin/actions";
import { CourseForm, ErrorBox } from "@/components/AdminForms";
import { ConfirmButton } from "@/components/AdminBits";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ e?: string }> }) {
  const [{ id }, { e }] = await Promise.all([params, searchParams]);
  const course = await prisma.course.findUnique({ where: { id }, include: { lessons: { orderBy: { position: "asc" } } } });
  if (!course) notFound();
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>ویرایش دوره</h1>
      <ErrorBox e={e} />
      <CourseForm course={course} />
      <h2 className="tl2">درس‌ها</h2>
      {course.lessons.map((l) => (
        <div className="bx" key={l.id}>
          <form className="fm lf" action={saveLesson}>
            <input type="hidden" name="id" value={l.id} />
            <input type="hidden" name="courseId" value={course.id} />
            <label>عنوان<input name="title" required defaultValue={l.title} /></label>
            <label>لینک ویدئو<input name="videoUrl" dir="ltr" placeholder="https://..." defaultValue={l.videoUrl ?? ""} /></label>
            <label>ترتیب<input name="position" type="number" min={0} dir="ltr" defaultValue={l.position} /></label>
            <button className="btn bm sm" type="submit">ذخیره</button>
          </form>
          <form action={deleteLesson} style={{ marginTop: 8 }}>
            <input type="hidden" name="id" value={l.id} />
            <input type="hidden" name="courseId" value={course.id} />
            <ConfirmButton message="حذف درس؟">حذف</ConfirmButton>
          </form>
        </div>
      ))}
      <div className="bx">
        <h3 style={{ margin: "0 0 12px" }}>درس جدید</h3>
        <form className="fm lf" action={saveLesson}>
          <input type="hidden" name="courseId" value={course.id} />
          <label>عنوان<input name="title" required /></label>
          <label>لینک ویدئو<input name="videoUrl" dir="ltr" placeholder="https://..." /></label>
          <label>ترتیب<input name="position" type="number" min={0} dir="ltr" defaultValue={course.lessons.length + 1} /></label>
          <button className="btn bm sm" type="submit">افزودن</button>
        </form>
      </div>
    </>
  );
}
