"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

type Active = { label: string; color: string; dark: boolean; icon: "arrow" | "clock" | "lock" };

/** Dot that trails the pointer and grows into a labelled circle over [data-cursor]. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Active | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.2;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false;
    let current: HTMLElement | null = null;

    const sync = (target: Element | null) => {
      const next = target?.closest<HTMLElement>("[data-cursor]") ?? null;
      if (next === current) return;
      current = next;
      setActive(
        next && {
          label: next.dataset.cursor ?? "",
          color: next.dataset.cursorColor ?? "#142dff",
          dark: next.dataset.cursorDark === "true",
          icon: (next.dataset.cursorIcon as Active["icon"]) || "arrow",
        },
      );
    };
    const tick = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.dataset.visible = "true";
      }
      sync(e.target as Element);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    // Cards move beneath a still pointer while scrolling.
    const scroll = () => shown && sync(document.elementFromPoint(tx, ty));
    const leave = () => {
      shown = false;
      el.dataset.visible = "false";
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <div
        className="cursor-shape"
        data-active={active ? "true" : "false"}
        style={active ? { background: active.color, color: active.dark ? "#111" : "#fff" } : undefined}
      >
        {active && <span>{active.label} <Icon name={active.icon} /></span>}
      </div>
    </div>
  );
}
