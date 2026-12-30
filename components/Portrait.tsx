"use client";
import { useEffect, useRef } from "react";

// A 3D portrait made of dots. It turns toward the pointer and scatters where you touch it.
// Each dot is [x, y, z, r, g, b, isFace], sampled from a photo.
export function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx: number | null = null, my = 0, yaw = 0, pitch = 0, w = 0, h = 0, seen = true, frame = 0, gone = false;
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const io = new IntersectionObserver((es) => { seen = es[0].isIntersecting; });
    addEventListener("pointermove", move);
    io.observe(cv);
    import("@/content/face.json").then(({ default: P }: { default: number[][] }) => {
      if (gone) return;
      const cur = P.map(() => [Math.random() * 600 - 300, Math.random() * 600 - 300]);
      const cols = P.map((p) => `rgb(${p[3]},${p[4]},${p[5]})`);
      const draw = (ms: number) => {
        if (!still) frame = requestAnimationFrame(draw);
        if (!seen) return;
        const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
        if (r.width !== w || r.height !== h) { w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; }
        if (!w) return;
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        let ty = 0, tp = 0;
        if (!still) {
          ty = Math.sin(ms * 0.0006) * 0.28;
          if (mx !== null) {
            ty = Math.max(-0.55, Math.min(0.55, (mx - r.left - w / 2) / 700));
            tp = Math.max(-0.2, Math.min(0.2, (my - r.top - h / 2) / 1400));
          }
        }
        yaw += (ty - yaw) * 0.06;
        pitch += (tp - pitch) * 0.06;
        const co = Math.cos(yaw), si = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const k = Math.min(w / 420, h / 480), size = Math.max(1.1, 2.7 * k);
        for (let i = 0; i < P.length; i++) {
          const p = P[i], x = p[0] * co - p[2] * si;
          let z = p[0] * si + p[2] * co;
          const y = p[1] * cp - z * sp;
          z = p[1] * sp + z * cp;
          const f = 900 / (900 + z);
          let X = w / 2 + x * k * f, Y = h * 0.5 + y * k * f;
          if (!still) {
            const c = cur[i];
            let tx = x * f, tyy = y * f;
            if (mx !== null) {
              const dx = X - (mx - r.left), dy = Y - (my - r.top), q = Math.hypot(dx, dy);
              if (q < 34 && q > 0) { tx += ((dx / q) * (34 - q)) / k; tyy += ((dy / q) * (34 - q)) / k; }
            }
            c[0] += (tx - c[0]) * (0.04 + (i % 17) * 0.004);
            c[1] += (tyy - c[1]) * (0.04 + (i % 13) * 0.005);
            X = w / 2 + c[0] * k;
            Y = h * 0.5 + c[1] * k;
          }
          ctx.fillStyle = cols[i];
          const s = size * f * (p[6] ? 1.05 : 1.45);
          ctx.fillRect(X - s / 2, Y - s / 2, s, s);
        }
      };
      frame = requestAnimationFrame(draw);
    });
    return () => { gone = true; cancelAnimationFrame(frame); removeEventListener("pointermove", move); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="face" role="img" aria-label="3D dot portrait of Dakshi Goel" />;
}
