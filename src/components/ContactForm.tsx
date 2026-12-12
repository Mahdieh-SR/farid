"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd)),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("error"));
      setState("ok");
      form.reset();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : t("error"));
      setState("error");
    }
  }

  return (
    <form className="fm rv" onSubmit={onSubmit} noValidate>
      <label>
        {t("name")}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {t("contact")}
        <input name="contact" required autoComplete="tel" />
      </label>
      <label>
        {t("type")}
        <select name="type" defaultValue="CONSULTING">
          <option value="CONSULTING">{t("t1")}</option>
          <option value="WORKSHOP">{t("t2")}</option>
          <option value="BUSINESS">{t("t3")}</option>
          <option value="COURSE">{t("t4")}</option>
        </select>
      </label>
      <label>
        {t("message")}
        <textarea name="message" rows={4} />
      </label>
      {/* honeypot: ربات‌ها پرش می‌کنن، آدم‌ها نه */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button className="btn bm" type="submit" disabled={state === "sending"}>
        {state === "sending" ? t("sending") : t("submit")}
      </button>
      {state === "ok" && (
        <div className="ok" role="status" style={{ display: "block" }}>
          {t("ok")}
        </div>
      )}
      {state === "error" && (
        <div className="ok" role="alert" style={{ display: "block", color: "#ff8a7a", borderColor: "#ff8a7a" }}>
          {msg}
        </div>
      )}
    </form>
  );
}
