import { Link } from "@/i18n/navigation";
import { Shell } from "@/components/Shell";
import { requireAdmin } from "@/lib/admin";
import { LogoutButton } from "@/components/Buttons";

export const dynamic = "force-dynamic";
export const metadata = { title: "پنل ادمین", robots: { index: false, follow: false } };

const links = [
  ["/admin", "داشبورد"],
  ["/admin/courses", "دوره‌ها"],
  ["/admin/articles", "مقالات"],
  ["/admin/testimonials", "نظرها"],
  ["/admin/messages", "پیام‌ها"],
  ["/admin/orders", "سفارش‌ها"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <Shell>
      <nav className="an" aria-label="پنل ادمین">
        {links.map(([h, t]) => (
          <Link key={h} href={h}>{t}</Link>
        ))}
        <span style={{ marginInlineStart: "auto" }}><LogoutButton /></span>
      </nav>
      {children}
    </Shell>
  );
}
