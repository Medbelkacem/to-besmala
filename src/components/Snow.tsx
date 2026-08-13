"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Kind = 0 | 1 | 2; // 0 snow · 1 dust · 2 paper

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  sway: number;
  alpha: number;
  kind: Kind;
  spin: number;
  angle: number;
}

const COLORS: Record<Kind, string> = {
  0: "232, 224, 208", // snow — paper white
  1: "184, 155, 99", // dust — faint gold
  2: "185, 175, 157", // paper flecks
};

/**
 * Snow, dust and paper flecks on a single canvas.
 * Disabled entirely when the reader prefers reduced motion.
 */
export default function Snow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let last = 0;
    let running = true;

    const make = (h: number, seedTop: boolean): Particle => {
      const roll = Math.random();
      const kind: Kind = roll > 0.82 ? 1 : roll > 0.72 ? 2 : 0;
      return {
        x: Math.random() * width,
        y: seedTop ? Math.random() * h : -20 - Math.random() * 120,
        r: kind === 2 ? 1.1 + Math.random() * 1.6 : 0.5 + Math.random() * 1.7,
        vy: 8 + Math.random() * 26 + (kind === 1 ? -4 : 0),
        vx: (Math.random() - 0.5) * 6,
        phase: Math.random() * Math.PI * 2,
        sway: 6 + Math.random() * 16,
        alpha: kind === 1 ? 0.16 + Math.random() * 0.2 : 0.14 + Math.random() * 0.4,
        kind,
        spin: (Math.random() - 0.5) * 1.4,
        angle: Math.random() * Math.PI,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.max(28, Math.min(96, Math.round(width / 15)));
      particles = Array.from({ length: target }, () => make(height, true));
    };

    const draw = (time: number) => {
      if (!running) return;
      const dt = Math.min((time - last) / 1000 || 0.016, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += dt * 0.8;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.sway) * dt;
        p.angle += p.spin * dt;

        if (p.y - 10 > height) {
          Object.assign(p, make(height, false));
          continue;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        ctx.globalAlpha = p.alpha;
        if (p.kind === 2) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = `rgb(${COLORS[p.kind]})`;
          ctx.fillRect(-p.r, -p.r * 0.35, p.r * 2, p.r * 0.7);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgb(${COLORS[p.kind]})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    };

    resize();
    last = performance.now();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full opacity-70"
    />
  );
}
