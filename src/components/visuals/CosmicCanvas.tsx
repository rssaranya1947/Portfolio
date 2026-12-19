"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface TubeNode {
  x: number;
  y: number;
  z: number;
}

interface TubeStrand {
  nodes: TubeNode[];
  lerp: number;
  phase: number;
  radius: number;
  baseWidth: number;
  outerColor: string;
  bodyColor: string;
  coreColor: string;
}

interface AmbientParticle {
  x: number;
  y: number;
  z: number;
  r: number;
  alpha: number;
}

const NODE_COUNT = 42;

export function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let time = 0;

    const pointer = {
      x: 0,
      y: 0,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
      active: false,
      lastMoveAt: 0,
    };

    const createStrands = (cx: number, cy: number): TubeStrand[] => {
      const configs = [
        {
          lerp: 0.16,
          phase: 0,
          radius: 52,
          baseWidth: 16,
          outerColor: "rgba(16, 185, 129, 0.14)",
          bodyColor: "rgba(16, 185, 129, 0.55)",
          coreColor: "rgba(167, 243, 208, 0.78)",
        },
        {
          lerp: 0.125,
          phase: (Math.PI * 2) / 3,
          radius: 66,
          baseWidth: 13,
          outerColor: "rgba(52, 211, 153, 0.12)",
          bodyColor: "rgba(52, 211, 153, 0.48)",
          coreColor: "rgba(209, 250, 229, 0.65)",
        },
        {
          lerp: 0.095,
          phase: (Math.PI * 4) / 3,
          radius: 78,
          baseWidth: 18,
          outerColor: "rgba(6, 95, 70, 0.22)",
          bodyColor: "rgba(5, 150, 105, 0.52)",
          coreColor: "rgba(110, 231, 183, 0.6)",
        },
      ];

      return configs.map((cfg) => ({
        ...cfg,
        nodes: Array.from({ length: NODE_COUNT }, () => ({ x: cx, y: cy, z: 0 })),
      }));
    };

    let strands: TubeStrand[] = [];
    let stars: AmbientParticle[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.5;
      const cy = height * 0.46;
      if (strands.length === 0) {
        pointer.x = cx;
        pointer.y = cy;
        strands = createStrands(cx, cy);
      }

      const starCount = width < 640 ? 28 : 56;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.2 + 0.4,
        alpha: Math.random() * 0.32 + 0.12,
      }));
    };

    const project = (x: number, y: number, z: number, tiltX: number, tiltY: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = 760;

      // Apply subtle 3D camera perspective shift based on cursor position
      const dx = x - cx;
      const dy = y - cy;
      const rotX = dx * Math.cos(tiltX) - z * Math.sin(tiltX);
      const rotZ1 = dx * Math.sin(tiltX) + z * Math.cos(tiltX);
      const rotY = dy * Math.cos(tiltY) - rotZ1 * Math.sin(tiltY);
      const rotZ = dy * Math.sin(tiltY) + rotZ1 * Math.cos(tiltY);

      const depth = Math.max(220, fov + rotZ);
      const scale = fov / depth;
      return {
        sx: cx + rotX * scale,
        sy: cy + rotY * scale,
        scale,
      };
    };

    const drawStrand = (
      strand: TubeStrand,
      tiltX: number,
      tiltY: number,
      isDark: boolean
    ) => {
      const projected = strand.nodes.map((n) => project(n.x, n.y, n.z, tiltX, tiltY));
      if (projected.length < 3) return;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (isDark) {
        ctx.globalCompositeOperation = "lighter";
      }

      // Draw segmented smooth curve so width & alpha taper naturally with 3D Z-depth
      for (let i = 1; i < projected.length - 1; i++) {
        const prev = projected[i - 1];
        const curr = projected[i];
        const next = projected[i + 1];

        const mx1 = (prev.sx + curr.sx) * 0.5;
        const my1 = (prev.sy + curr.sy) * 0.5;
        const mx2 = (curr.sx + next.sx) * 0.5;
        const my2 = (curr.sy + next.sy) * 0.5;

        const progress = 1 - i / projected.length;
        const widthFactor = Math.pow(progress, 0.72) * curr.scale;

        // Pass 1: Soft outer neon bloom
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.sx, curr.sy, mx2, my2);
        ctx.strokeStyle = isDark
          ? strand.outerColor
          : "rgba(16, 185, 129, 0.08)";
        ctx.lineWidth = Math.max(1.5, strand.baseWidth * 2.35 * widthFactor);
        ctx.stroke();

        // Pass 2: Volumetric emerald tube body
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.sx, curr.sy, mx2, my2);
        ctx.strokeStyle = isDark
          ? strand.bodyColor
          : "rgba(5, 150, 105, 0.22)";
        ctx.lineWidth = Math.max(1, strand.baseWidth * widthFactor);
        ctx.stroke();

        // Pass 3: Specular center highlight ridge
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.sx, curr.sy, mx2, my2);
        ctx.strokeStyle = isDark
          ? strand.coreColor
          : "rgba(16, 185, 129, 0.35)";
        ctx.lineWidth = Math.max(0.5, strand.baseWidth * 0.28 * widthFactor);
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = () => {
      const isDark = theme === "dark";
      ctx.clearRect(0, 0, width, height);

      const now = performance.now();
      const idle = !pointer.active || now - pointer.lastMoveAt > 2200;

      if (!reducedMotion) {
        time += 0.022;
      }

      // Autonomous smooth 3D spiral/infinity orbit when idle or on mobile touch devices
      const orbitRx = Math.min(width * 0.28, 300);
      const orbitRy = Math.min(height * 0.2, 175);
      const autoX = width * 0.5 + Math.cos(time * 0.9) * orbitRx;
      const autoY = height * 0.48 + Math.sin(time * 1.45) * orbitRy;

      const targetBaseX = idle ? autoX : pointer.x;
      const targetBaseY = idle ? autoY : pointer.y;

      const targetNormX = idle ? Math.cos(time * 0.7) * 0.35 : pointer.normX;
      const targetNormY = idle ? Math.sin(time * 0.5) * 0.25 : pointer.normY;

      pointer.smoothNormX += (targetNormX - pointer.smoothNormX) * 0.045;
      pointer.smoothNormY += (targetNormY - pointer.smoothNormY) * 0.045;

      const tiltX = pointer.smoothNormX * 0.28;
      const tiltY = -pointer.smoothNormY * 0.22;

      // Subtle parallax ambient stars in deep background
      for (const s of stars) {
        const px = s.x - pointer.smoothNormX * 26 * s.z;
        const py = s.y - pointer.smoothNormY * 20 * s.z;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${s.alpha})`
          : `rgba(16, 185, 129, ${s.alpha * 0.5})`;
        ctx.fill();
      }

      // Update each 3D spiral strand
      for (const strand of strands) {
        const head = strand.nodes[0];
        const spiralAngle = time * 2.1 + strand.phase;
        const spiralRadius = strand.radius * (idle ? 1.15 : 0.78);

        const goalX = targetBaseX + Math.cos(spiralAngle) * spiralRadius;
        const goalY = targetBaseY + Math.sin(spiralAngle * 1.12) * spiralRadius * 0.72;
        const goalZ = Math.sin(spiralAngle) * 140;

        if (!reducedMotion) {
          head.x += (goalX - head.x) * strand.lerp;
          head.y += (goalY - head.y) * strand.lerp;
          head.z += (goalZ - head.z) * strand.lerp;

          for (let i = 1; i < strand.nodes.length; i++) {
            const prev = strand.nodes[i - 1];
            const curr = strand.nodes[i];
            const twist = time * 1.6 + strand.phase - i * 0.24;
            const localSpread = (i / NODE_COUNT) * 18;

            const tx = prev.x + Math.cos(twist) * localSpread * 0.25;
            const ty = prev.y + Math.sin(twist) * localSpread * 0.25;
            const tz = prev.z + Math.cos(twist * 0.85) * 8;

            curr.x += (tx - curr.x) * 0.34;
            curr.y += (ty - curr.y) * 0.34;
            curr.z += (tz - curr.z) * 0.34;
          }
        } else {
          // Static graceful spiral pose for reduced-motion preference
          for (let i = 0; i < strand.nodes.length; i++) {
            const angle = strand.phase + i * 0.22;
            const r = 40 + i * 3.4;
            strand.nodes[i].x = width * 0.5 + Math.cos(angle) * r;
            strand.nodes[i].y = height * 0.46 + Math.sin(angle) * r * 0.65;
            strand.nodes[i].z = Math.sin(angle) * 90;
          }
        }

        drawStrand(strand, tiltX, tiltY, isDark);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.normX = clientX / Math.max(1, width) - 0.5;
      pointer.normY = clientY / Math.max(1, height) - 0.5;
      pointer.active = true;
      pointer.lastMoveAt = performance.now();
    };

    const onMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [theme]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[#fafafa] transition-colors duration-300 dark:bg-black"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
    </div>
  );
}
