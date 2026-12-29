"use client";

import { useEffect, useRef, useState } from "react";

export function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number>();
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2000);
    return () => clearInterval(id);
  }, [roles.length]);

  // Track the label's own width so the pill can animate between roles.
  useEffect(() => {
    const el = text.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <span className="role-pill">
      <span className="sr-only">{roles.join(", ")}</span>
      <span className="role-window" style={{ width }} aria-hidden="true">
        <span key={index} ref={text} className="role-text">{roles[index]}</span>
      </span>
    </span>
  );
}
