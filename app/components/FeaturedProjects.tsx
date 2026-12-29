"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "../content";
import { Icon } from "./Icons";
import { Visual } from "./Visual";

/** A project that can be clicked through, as opposed to screens only. */
const isPrototype = (p: Project) => !!p.scope?.includes("Prototyping");

/** Cards scroll past a pinned index; the one nearest the middle of the screen is active. */
export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const middle = window.innerHeight / 2;
      let nearest = 0, best = Infinity;
      cards.current.forEach((el, i) => {
        if (!el) return;
        const box = el.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - middle);
        // 0 in the middle of the screen, 1 once a whole card away: drives fade, size and tilt.
        el.style.setProperty("--d", Math.min(distance / box.height, 1).toFixed(3));
        if (distance < best) { best = distance; nearest = i; }
      });
      setActive(nearest);
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const show = (i: number) => cards.current[i]?.scrollIntoView({ block: "center" });
  const count = (n: number) => String(n).padStart(2, "0");
  // Prototypes first, then the screen-only work.
  const ordered = [...projects.filter(isPrototype), ...projects.filter((p) => !isPrototype(p))];

  return (
    <div className="showcase">
      <ol className="showcase-cards">
        {ordered.map((p, i) => (
          <li key={p.title} ref={(el) => { cards.current[i] = el; }} style={{ "--i": i, "--tilt": `${i % 2 ? 2.5 : -2.5}deg` } as CSSProperties}>
            <ShowcaseCard project={p} />
          </li>
        ))}
      </ol>
      <nav className="showcase-index" aria-label="Featured projects">
        <header>
          <h3>Selected work</h3>
          <p>{projects.length} projects, apps and websites.</p>
          <small>Scroll · or tap a project</small>
        </header>
        <div className="showcase-list">
          <ul style={{ "--active": active } as CSSProperties}>
            {ordered.map((p, i) => {
              // Rows close to the active one swing in towards the cards, which draws an arc.
              const distance = Math.abs(i - active);
              const style = { "--near": Math.max(3 - distance, 0), opacity: Math.max(1 - distance * 0.2, 0.25) } as CSSProperties;
              return (
                <li key={p.title} data-kind={isPrototype(p) ? "prototype" : "ui"} style={style}>
                  <button type="button" onClick={() => show(i)} aria-current={i === active || undefined}>
                    <Icon name={i === active ? "right" : "star"} />{p.name ?? p.title}
                    {i === active && <em>{p.category}</em>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="showcase-count">{count(active + 1)} / {count(projects.length)}</p>
      </nav>
    </div>
  );
}

function ShowcaseCard({ project }: { project: Project }) {
  const { title, tag, category, description, scope, visual, image, href } = project;
  const body = (
    <>
      <Visual kind={visual} image={image} alt={title} />
      <span className="showcase-badge">{isPrototype(project) ? "▶ Clickable Prototype" : "UI Design"}</span>
      {tag && <p className="tags"><span>{tag}</span>{category}</p>}
      <h3>{title}</h3>
      {description && <p className="description">{description}</p>}
      {scope && <p className="scope"><b>Scope of Work:</b> {scope.join(" • ")}</p>}
    </>
  );
  const props = {
    className: "showcase-card",
    "data-kind": isPrototype(project) ? "prototype" : "ui",
  };
  return href
    ? <a href={href} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {})} {...props}>{body}</a>
    : <article {...props}>{body}</article>;
}
