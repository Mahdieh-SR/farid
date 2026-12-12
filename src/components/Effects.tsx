"use client";
import { useEffect } from "react";

export function Effects() {
  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const els = document.querySelectorAll<HTMLElement>(".rv");
    els.forEach((e) => {
      const i = Array.prototype.indexOf.call(e.parentNode!.children, e);
      e.style.setProperty("--d", Math.min(i, 5) * 0.1 + "s");
    });
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.to);
      const suf = el.dataset.suf ?? "";
      let t0: number | null = null;
      const step = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / 1600);
        const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = v.toLocaleString("fa-IR") + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          if (!x.isIntersecting) return;
          const t = x.target as HTMLElement;
          t.classList.add("on");
          const c = t.querySelector<HTMLElement>(".cnt");
          if (c && !rm) count(c);
          io.unobserve(t);
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((e) => io.observe(e));
    const pg = document.getElementById("pg");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (pg) pg.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
