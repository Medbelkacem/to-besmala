"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A quiet two-part cursor: a precise dot and a ring that lags behind it.
 * Mounts only on devices with a fine pointer; never on touch.
 */
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setEnabled(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("cursor-hidden");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        if (ringRef.current) ringRef.current.style.opacity = "1";
        if (dotRef.current) dotRef.current.style.opacity = "1";
      }

      const el = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      if (el) {
        setActive(true);
        const text = el.getAttribute("data-cursor-label");
        setLabel(text && text.length > 0 ? text : null);
      } else {
        setActive(false);
        setLabel(null);
      }
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      root.classList.remove("cursor-hidden");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border opacity-0 transition-[width,height,border-color,background-color] duration-300 ease-out"
        style={{
          width: active ? 58 : 28,
          height: active ? 58 : 28,
          borderColor: active
            ? "rgba(184,155,99,0.75)"
            : "rgba(232,224,208,0.35)",
          backgroundColor: active ? "rgba(184,155,99,0.07)" : "transparent",
        }}
      >
        {label ? (
          <span
            className="type-numeral whitespace-nowrap text-[9px] text-gold"
            style={{ letterSpacing: "0.2em" }}
          >
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[3px] w-[3px] rounded-full bg-paper opacity-0"
      />
    </div>
  );
}
