"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import type { TubesCursorInstance } from "threejs-components/build/cursors/tubes1.min.js";

export function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let instance: TubesCursorInstance | null = null;
    let disposed = false;
    let fallbackCleanup: (() => void) | null = null;

    const timer = window.setTimeout(() => {
      import("threejs-components/build/cursors/tubes1.min.js")
        .then((mod) => {
          if (disposed || !canvasRef.current) return;
          const TubesCursor = mod.default;
          instance = TubesCursor(canvasRef.current, {
            bloom: {
              threshold: 0,
              strength: 1.45,
              radius: 0.5,
            },
            sleepRadiusX: 280,
            sleepRadiusY: 150,
            sleepTimeScale1: 0.9,
            sleepTimeScale2: 1.6,
            tubes: {
              count: 16,
              colors: ["#10b981", "#065f46", "#34d399"],
              lerp: 0.45,
              noise: 0.05,
              lights: {
                intensity: 200,
                colors: ["#10b981", "#34d399", "#6ee7b7", "#065f46"],
              },
            },
          });
        })
        .catch(() => {
          if (!disposed && canvasRef.current) {
            fallbackCleanup = startFallbackSpiral(canvasRef.current);
          }
        });
    }, 100);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      if (instance && typeof instance.dispose === "function") {
        instance.dispose();
      }
      if (fallbackCleanup) {
        fallbackCleanup();
      }
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 transition-colors duration-300 ${
        theme === "dark" ? "bg-black" : "bg-[#fafafa]"
      }`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="fixed inset-0 block h-full w-full" />
    </div>
  );
}

function startFallbackSpiral(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let width = window.innerWidth;
  let height = window.innerHeight;
  let rafId = 0;
  let time = 0;
  const pointer = { x: width * 0.5, y: height * 0.5, active: false, lastMove: 0 };

  const nodes = Array.from({ length: 3 }, (_, idx) =>
    Array.from({ length: 36 }, () => ({
      x: width * 0.5,
      y: height * 0.5,
      phase: (idx * Math.PI * 2) / 3,
    }))
  );

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    time += 0.025;
    const idle = !pointer.active || performance.now() - pointer.lastMove > 2200;
    const tx = idle ? width * 0.5 + Math.cos(time * 0.85) * 220 : pointer.x;
    const ty = idle ? height * 0.5 + Math.sin(time * 1.35) * 140 : pointer.y;

    ctx.save();
    ctx.lineCap = "round";
    ctx.globalCompositeOperation = "lighter";

    for (const strand of nodes) {
      const head = strand[0];
      const ang = time * 2 + head.phase;
      head.x += (tx + Math.cos(ang) * 48 - head.x) * 0.14;
      head.y += (ty + Math.sin(ang) * 48 - head.y) * 0.14;

      for (let i = 1; i < strand.length; i++) {
        strand[i].x += (strand[i - 1].x - strand[i].x) * 0.35;
        strand[i].y += (strand[i - 1].y - strand[i].y) * 0.35;
      }

      ctx.beginPath();
      ctx.moveTo(strand[0].x, strand[0].y);
      for (let i = 1; i < strand.length; i++) {
        ctx.lineTo(strand[i].x, strand[i].y);
      }
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    ctx.restore();
    rafId = requestAnimationFrame(render);
  };

  const onMove = (e: MouseEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.lastMove = performance.now();
  };

  resize();
  render();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", onMove, { passive: true });

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("mousemove", onMove);
  };
}
