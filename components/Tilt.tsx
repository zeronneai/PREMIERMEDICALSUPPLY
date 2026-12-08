"use client";
import { useRef } from "react";

/**
 * 3D tilt + moving gold glare that follows the mouse (or the finger on touch screens).
 * Wrap any card; the card keeps its own link/button behaviour.
 */
export function Tilt({ children, className = "", max = 9, glare = true }: { children: React.ReactNode; className?: string; max?: number; glare?: boolean }) {
  const el = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const move = (e: React.PointerEvent) => {
    const n = el.current;
    if (!n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = n.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      n.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
      n.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
      n.style.setProperty("--gx", `${x * 100}%`);
      n.style.setProperty("--gy", `${y * 100}%`);
      n.dataset.active = "1";
    });
  };
  const leave = () => {
    const n = el.current;
    if (!n) return;
    cancelAnimationFrame(raf.current);
    n.style.setProperty("--rx", "0deg");
    n.style.setProperty("--ry", "0deg");
    delete n.dataset.active;
  };

  return (
    <div className={`tilt-wrap ${className}`} onPointerMove={move} onPointerLeave={leave} onPointerUp={(e) => e.pointerType !== "mouse" && leave()} onPointerCancel={leave}>
      <div ref={el} className="tilt">
        {children}
        {glare && <span aria-hidden className="tilt-glare" />}
      </div>
    </div>
  );
}
