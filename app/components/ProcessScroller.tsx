"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { tools } from "../content";

type Step = { title: string; tools: string; text: string; points: string[] };

/**
 * The section stays pinned while vertical scrolling moves the cards sideways.
 * After the last card the page carries on as usual.
 */
export function ProcessScroller({ title, intro, steps }: { title: string; intro: string; steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const box = root.current, list = track.current;
    if (!box || !list) return;
    let raf = 0, distance = 0;

    const move = () => {
      raf = 0;
      const done = Math.min(Math.max(-box.getBoundingClientRect().top, 0), distance);
      list.style.transform = `translate3d(${-done}px, 0, 0)`;
      box.style.setProperty("--progress", String(distance ? done / distance : 0));
    };
    const measure = () => {
      // How far the row sticks out of the screen is how much extra scrolling the section needs.
      distance = Math.max(list.scrollWidth - box.clientWidth, 0);
      box.style.setProperty("--distance", `${distance}px`);
      move();
    };
    const schedule = () => { raf ||= requestAnimationFrame(move); };

    box.dataset.pinned = "true";
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div ref={root} className="process">
      <div className="process-pin">
        <h3>{title}</h3>
        <p>{intro}</p>
        <ol ref={track}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
              <span>Step {i + 1} of {steps.length}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
              <ol>{step.points.map((point) => <li key={point}>{point}</li>)}</ol>
              <ul aria-label="Tools used">
                {step.tools.split(" · ").map((name) => {
                  const icon = tools.find((t) => t.name === name)?.icon;
                  return <li key={name}>{icon && <i><Image src={icon} alt="" width={20} height={20} unoptimized /></i>}{name}</li>;
                })}
              </ul>
            </li>
          ))}
        </ol>
        <div className="process-bar" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
