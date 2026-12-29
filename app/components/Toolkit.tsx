"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Tool } from "../content";
import { Icon } from "./Icons";

const round = (n: number) => `${n.toFixed(2)}%`;
const point = (degrees: number, rx: number, ry: number) => {
  const a = (degrees * Math.PI) / 180;
  return [round(50 + rx * Math.cos(a)), round(50 + ry * Math.sin(a))];
};

/** Where tool i sits: an arc on each side on wide screens, two rings on phones. */
function place(i: number, total: number) {
  const right = Math.ceil(total / 2);
  const onRight = i < right;
  const n = onRight ? right : total - right;
  const k = onRight ? i : i - right;
  // Even steps down the side so neighbours never overlap; the ends curve in towards the wheel.
  const t = n > 1 ? (2 * k) / (n - 1) - 1 : 0;
  const reach = (k % 2 ? 30 : 42) - 8 * t * t;
  const x = round(onRight ? 50 + reach : 50 - reach);
  const y = round(50 + 42 * t);

  const outer = Math.ceil(total * 0.64);
  const inside = i >= outer;
  const [mx, my] = inside
    ? point(-90 + (360 / (total - outer)) * (i - outer), 27, 27)
    : point(-90 + (360 / outer) * i, 44, 44);
  return { "--x": x, "--y": y, "--mx": mx, "--my": my, "--delay": `${i * 60}ms` } as CSSProperties;
}

const filters = [
  { id: "all", label: "All", match: () => true },
  { id: "ai", label: "AI", match: (t: Tool) => !!t.ai },
  { id: "tools", label: "Tools", match: (t: Tool) => !t.ai },
];

function Logo({ tool, size }: { tool: Tool; size: number }) {
  return tool.icon ? <Image src={tool.icon} alt="" width={size} height={size} unoptimized /> : <Icon name="star" />;
}

export function Toolkit({ tools }: { tools: Tool[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [filter, setFilter] = useState(filters[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setShown(true);
    }, { threshold: 0.25 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Step through the tools on its own until the visitor picks one.
  useEffect(() => {
    if (!visible || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only the tools of the chosen menu entry take turns.
    const timer = setInterval(() => setActive((i) => {
      let next = (i + 1) % tools.length;
      while (!filter.match(tools[next])) next = (next + 1) % tools.length;
      return next;
    }), 2200);
    return () => clearInterval(timer);
  }, [visible, held, tools, filter]);

  const tool = tools[active];
  const pick = (i: number) => { setActive(i); setHeld(true); };


  const choose = (next: (typeof filters)[number]) => {
    setFilter(next);
    setHeld(false);
    setActive(tools.findIndex(next.match));
  };

  return (
    <div ref={ref} id="toolkit" className="toolkit" data-shown={shown}>
      <h3>My toolkit <span>— the tools I design and build with.</span></h3>
      <div className="toolkit-menu" role="group" aria-label="Show tools">
        {filters.map((f) => (
          <button key={f.id} type="button" aria-pressed={f.id === filter.id} onClick={() => choose(f)}>{f.label} <b>{tools.filter(f.match).length}</b></button>
        ))}
      </div>
      <div className="toolkit-stage">
        <svg className="toolkit-wheel" viewBox="-100 -100 200 200" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <g key={i} transform={`rotate(${(i * 360) / 22})`}>
              <line x1="62" x2={i % 2 ? 84 : 94} />
              <circle cx={i % 2 ? 84 : 94} r={i % 2 ? 2 : 3} />
            </g>
          ))}
        </svg>
        <p className="toolkit-count"><b>{tools.filter(filter.match).length}</b> {filter.id === "ai" ? "AI tools" : "tools"}. Design to vibe code.</p>
        <ul onPointerLeave={() => setHeld(false)}>
          {tools.map((t, i) => (
            <li key={t.name} style={place(i, tools.length)} data-dim={!filter.match(t) || undefined}>
              <button type="button" aria-current={i === active || undefined} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)} onFocus={() => pick(i)}>
                <span><Logo tool={t} size={44} /></span>
                <small>{t.name}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="toolkit-detail">
        <span><Logo tool={tool} size={28} /></span>
        <div key={tool.name}><strong>{tool.name}</strong><p>{tool.text}</p></div>
      </div>
    </div>
  );
}
