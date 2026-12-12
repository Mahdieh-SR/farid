import { saveCourse, deleteCourse, saveArticle, deleteArticle } from "@/app/[locale]/admin/actions";
import { ImageField, ConfirmButton } from "@/components/AdminBits";
import type { Course, Article } from "@prisma/client";

export function ErrorBox({ e }: { e?: string }) {
  if (!e) return null;
  return <div className="ok" role="alert" style={{ display: "block", color: "#ff8a7a", borderColor: "#ff8a7a", marginTop: 16 }}>{e}</div>;
}

export function CourseForm({ course }: { course?: Course }) {
  return (
    <>
      <form className="fm bx" action={saveCourse}>
        {course && <input type="hidden" name="id" value={course.id} />}
        <label>عنوان<input name="title" required defaultValue={course?.title} /></label>
        <label>slug (انگلیسی، برای آدرس)<input name="slug" required dir="ltr" defaultValue={course?.slug} /></label>
        <label>توضیح کوتاه<textarea name="summary" rows={3} required defaultValue={course?.summary} /></label>
        <label>قیمت (تومان)<input name="price" type="number" min={0} required dir="ltr" defaultValue={course?.price ?? 0} /></label>
        <label>تصویر کاور<ImageField name="coverUrl" initial={course?.coverUrl} /></label>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input type="checkbox" name="published" defaultChecked={course?.published} style={{ width: "auto" }} /> منتشر شود
        </label>
        <button className="btn bm" type="submit">ذخیره دوره</button>
      </form>
      {course && (
        <form action={deleteCourse} style={{ marginTop: 12 }}>
          <input type="hidden" name="id" value={course.id} />
          <ConfirmButton message="حذف دوره؟ اگر سفارش دارد فقط پنهان می‌شود.">حذف دوره</ConfirmButton>
        </form>
      )}
    </>
  );
}

export function ArticleForm({ article }: { article?: Article }) {
  return (
    <>
      <form className="fm bx" action={saveArticle}>
        {article && <input type="hidden" name="id" value={article.id} />}
        <label>عنوان<input name="title" required defaultValue={article?.title} /></label>
        <label>slug (انگلیسی)<input name="slug" required dir="ltr" defaultValue={article?.slug} /></label>
        <label>خلاصه<textarea name="excerpt" rows={2} required defaultValue={article?.excerpt} /></label>
        <label>متن مقاله<textarea name="content" rows={14} required defaultValue={article?.content} /></label>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input type="checkbox" name="published" defaultChecked={article?.published} style={{ width: "auto" }} /> منتشر شود
        </label>
        <button className="btn bm" type="submit">ذخیره مقاله</button>
      </form>
      {article && (
        <form action={deleteArticle} style={{ marginTop: 12 }}>
          <input type="hidden" name="id" value={article.id} />
          <ConfirmButton message="حذف مقاله؟">حذف مقاله</ConfirmButton>
        </form>
      )}
    </>
  );
}
