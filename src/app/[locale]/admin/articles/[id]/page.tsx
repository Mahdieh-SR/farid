import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ArticleForm, ErrorBox } from "@/components/AdminForms";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ e?: string }> }) {
  const [{ id }, { e }] = await Promise.all([params, searchParams]);
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) notFound();
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>ویرایش مقاله</h1>
      <ErrorBox e={e} />
      <ArticleForm article={article} />
    </>
  );
}
