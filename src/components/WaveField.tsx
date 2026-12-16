"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function WaveField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, pointer = 0, target = 0, visible = false;
    const move = (event: PointerEvent) => {
      target = event.clientX / window.innerWidth - 0.5;
    };

    function draw(c: CanvasRenderingContext2D, t: number) {
      const { width, height } = c.canvas;
      c.clearRect(0, 0, width, height);
      pointer += (target - pointer) * 0.06;
      for (const side of [0, 1]) {
        c.save();
        if (side) { c.translate(width, 0); c.scale(-1, 1); }
        const color = side ? "170,102,255" : "0,220,251";
        const phase = t + side * 2 + pointer * 1.8;
        // Curves fan out at the edges and converge below the buttons.
        const y = (x: number, line: number) => height * (0.97 - (1-x)**2 *
          (0.64 + 0.24 * Math.sin(phase + 6*x + 3*line) + 0.28 * (line - 0.5)));
        const gradient = c.createLinearGradient(0, 0, width / 2, 0);
        gradient.addColorStop(0, `rgba(${color},.28)`);
        gradient.addColorStop(0.42, `rgba(${color},.5)`);
        gradient.addColorStop(1, `rgba(${color},0)`);
        c.strokeStyle = gradient;
        c.lineWidth = Math.max(0.7, width / 1800);
        for (let i = 0; i < 46; i++) {
          c.beginPath();
          for (let j = 0; j <= 110; j++) {
            const x = j / 110;
            c.lineTo(x * width / 2, y(x, i / 45));
          }
          c.stroke();
        }
        c.fillStyle = gradient;
        for (let i = 0; i < 100; i++) {
          const x = (i * 0.618 + t * 0.045) % 1;
          const offset = Math.sin(i * 123) * height * 0.16 * (1-x);
          c.beginPath();
          c.arc(x * width / 2, y(x, (i % 23)/23) + offset, 1 + i % 3 * 0.45, 0, 2*Math.PI);
          c.fill();
        }
        c.restore();
      }
    }

    function tick(now: number) {
      if (now - last >= 32) { draw(ctx!, now * 0.00055); last = now; }
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const scale = Math.min(devicePixelRatio, 2);
      el!.width = el!.clientWidth * scale;
      el!.height = el!.clientHeight * scale;
      draw(ctx!, 0);
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(refresh);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resize.observe(el);
    intersection.observe(el);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={canvas} className={styles.wave} aria-hidden="true" />;
}
