"use client";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { signOut } from "next-auth/react";

export function BuyButton({ courseId }: { courseId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function buy() {
    setBusy(true);
    setErr("");
    const r = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });
    const d = await r.json();
    if (!r.ok) {
      setErr(d.error || "خطا");
      setBusy(false);
      return;
    }
    router.push("/pay/" + d.orderId);
  }
  return (
    <>
      <button className="btn bm" onClick={buy} disabled={busy}>{busy ? "..." : "خرید دوره"}</button>
      {err && <p role="alert" style={{ color: "#ff8a7a" }}>{err}</p>}
    </>
  );
}

export function SimPayButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function pay() {
    setBusy(true);
    const r = await fetch(`/api/orders/${orderId}/pay-simulated`, { method: "POST" });
    if (!r.ok) {
      setErr((await r.json()).error || "خطا");
      setBusy(false);
      return;
    }
    router.push("/panel");
    router.refresh();
  }
  return (
    <>
      <button className="btn bm" onClick={pay} disabled={busy}>{busy ? "..." : "پرداخت آزمایشی (شبیه‌سازی)"}</button>
      {err && <p role="alert" style={{ color: "#ff8a7a" }}>{err}</p>}
    </>
  );
}

export function LogoutButton() {
  return <button className="btn bo sm" onClick={() => signOut({ callbackUrl: "/" })}>خروج</button>;
}
