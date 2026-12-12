"use client";
import { useState } from "react";

export function ImageField({ name, initial }: { name: string; initial?: string | null }) {
  const [url, setUrl] = useState(initial ?? "");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    setErr("");
    const fd = new FormData();
    fd.set("file", f);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const d = await r.json();
    if (r.ok) setUrl(d.url);
    else setErr(d.error || "خطا در آپلود");
    setBusy(false);
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <input type="hidden" name={name} value={url} />
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onChange} />
      {busy && <small>در حال آپلود...</small>}
      {err && <small role="alert" style={{ color: "#ff8a7a" }}>{err}</small>}
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" style={{ maxWidth: 220, border: "1px solid var(--ln)" }} />
      )}
    </div>
  );
}

export function ConfirmButton({ children, message }: { children: React.ReactNode; message: string }) {
  return (
    <button className="btn bo sm" type="submit" onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
