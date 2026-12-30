"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Page polish shared by every route: fade-ins, counters, card tilt and the scroll bar.
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: number[] = [];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.classList.add("in");
        if (still) continue;
        e.target.querySelectorAll<HTMLElement>("[data-n]").forEach((n) => {
          const raw = n.dataset.n ?? "0", end = +raw, dp = (raw.split(".")[1] ?? "").length;
          let t0 = 0;
          const step = (t: number) => {
            t0 ||= t;
            const q = Math.min(1, (t - t0) / 1300);
            n.textContent = (end * (1 - (1 - q) ** 3)).toFixed(dp);
            if (q < 1) frames.push(requestAnimationFrame(step));
          };
          frames.push(requestAnimationFrame(step));
        });
      }
    }, { threshold: 0.15 });
    document.querySelectorAll<HTMLElement>(".reveal").forEach((e, i) => {
      e.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(e);
    });
    const tilt = (e: PointerEvent) => {
      const c = (e.target as Element).closest?.<HTMLElement>(".card");
      if (!c || still) return;
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--x", `${x}px`);
      c.style.setProperty("--y", `${y}px`);
      c.style.transform = `perspective(800px) rotateX(${(0.5 - y / r.height) * 4}deg) rotateY(${(x / r.width - 0.5) * 4}deg)`;
      c.onpointerleave = () => { c.style.transform = ""; };
    };
    const bar = document.querySelector<HTMLElement>(".bar-top");
    const progress = () => {
      if (bar) bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    };
    addEventListener("pointermove", tilt);
    addEventListener("scroll", progress, { passive: true });
    progress();
    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
      removeEventListener("pointermove", tilt);
      removeEventListener("scroll", progress);
    };
  }, [path]);
  return <div className="bar-top" />;
}
