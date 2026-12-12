"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const dest = next && next.startsWith("/") && !next.startsWith("//") ? next : "/panel";
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      if (mode === "register") {
        const r = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || "خطا در ثبت‌نام");
      }
      const res = await signIn("credentials", { email: f.email, password: f.password, redirect: false });
      if (!res || res.error) throw new Error("ایمیل یا رمز عبور اشتباه است");
      let to = dest;
      if (!next) {
        const sess = await (await fetch("/api/auth/session")).json();
        if (sess?.user?.role === "ADMIN") to = "/admin";
      }
      router.push(to);
      router.refresh();
    } catch (x) {
      setErr(x instanceof Error ? x.message : "خطا");
      setBusy(false);
    }
  }

  return (
    <form className="fm bx" onSubmit={onSubmit} style={{ maxWidth: 460, margin: "0 auto" }}>
      <h1 className="h2" style={{ fontSize: 36 }}>{mode === "login" ? "ورود" : "ثبت‌نام"}</h1>
      {mode === "register" && (
        <label>
          نام و نام خانوادگی
          <input name="name" required autoComplete="name" />
        </label>
      )}
      <label>
        ایمیل
        <input name="email" type="email" required autoComplete="email" dir="ltr" />
      </label>
      <label>
        رمز عبور
        <input name="password" type="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} dir="ltr" />
      </label>
      <button className="btn bm" type="submit" disabled={busy}>
        {busy ? "لطفاً صبر کنید..." : mode === "login" ? "ورود" : "ساخت حساب"}
      </button>
      {err && <div className="ok" role="alert" style={{ display: "block", color: "#ff8a7a", borderColor: "#ff8a7a" }}>{err}</div>}
      <p className="sub" style={{ marginTop: 0 }}>
        {mode === "login" ? (
          <>حساب نداری؟ <Link href="/register" style={{ color: "var(--m)" }}>ثبت‌نام</Link></>
        ) : (
          <>حساب داری؟ <Link href="/login" style={{ color: "var(--m)" }}>ورود</Link></>
        )}
      </p>
    </form>
  );
}
