import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await prisma.article.findFirst({ where: { slug, published: true } });
  return a ? { title: `${a.title} | FARID KOUPAEI`, description: a.excerpt } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await prisma.article.findFirst({ where: { slug, published: true } });
  if (!a) notFound();
  return (
    <Shell>
      <div className="k">{a.createdAt.toLocaleDateString("fa-IR")}</div>
      <h1 className="h2">{a.title}</h1>
      <article style={{ maxWidth: 720, marginTop: 30, whiteSpace: "pre-wrap", lineHeight: 2 }}>{a.content}</article>
    </Shell>
  );
}
