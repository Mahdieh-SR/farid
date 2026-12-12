import { ArticleForm, ErrorBox } from "@/components/AdminForms";

export default async function Page({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <>
      <h1 className="h2" style={{ fontSize: 36 }}>مقاله جدید</h1>
      <ErrorBox e={e} />
      <ArticleForm />
    </>
  );
}
