import { Link } from "@/i18n/navigation";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";
import { authOptions } from "@/lib/auth";

export async function Shell({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("Shell");
  return (
    <>
      <header className="hd">
        <div className="w">
          <Link className="lg en" href="/">
            <span>FARID</span> <i>KOUPAEI</i>
          </Link>
          <nav className="nv">
            <Link href="/">{t("home")}</Link>
            <Link href="/courses">{t("courses")}</Link>
            <Link href="/#contact">{t("contact")}</Link>
          </nav>
          {session ? (
            <Link className="btn bm sm" href={session.user.role === "ADMIN" ? "/admin" : "/panel"}>
              {session.user.role === "ADMIN" ? t("admin") : t("panel")}
            </Link>
          ) : (
            <Link className="btn bm sm" href="/login">
              {t("login")}
            </Link>
          )}
        </div>
      </header>
      <main className="pp w">{children}</main>
      <footer>
        <div className="w">
          <span className="en">© FARID KOUPAEI</span>
          <span>{t("tagline")}</span>
        </div>
      </footer>
    </>
  );
}
