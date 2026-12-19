"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface RGB {
  r: number;
  g: number;
  b: number;
}

class TextParticle {
  pos = { x: 0, y: 0 };
  vel = { x: 0, y: 0 };
  acc = { x: 0, y: 0 };
  target = { x: 0, y: 0 };
  closeEnoughTarget = 85;
  maxSpeed = 1;
  maxForce = 0.1;
  particleSize = 10;
  isKilled = false;
  startColor: RGB = { r: 0, g: 0, b: 0 };
  targetColor: RGB = { r: 0, g: 0, b: 0 };
  colorWeight = 0;
  colorBlendRate = 0.02;

  move(dt = 1) {
    let proximityMult = 1;
    const distance = Math.hypot(this.pos.x - this.target.x, this.pos.y - this.target.y);
    if (distance < this.closeEnoughTarget) {
      proximityMult = distance / this.closeEnoughTarget;
    }

    const toTarget = {
      x: this.target.x - this.pos.x,
      y: this.target.y - this.pos.y,
    };
    const mag = Math.hypot(toTarget.x, toTarget.y);
    if (mag > 0) {
      toTarget.x = (toTarget.x / mag) * this.maxSpeed * proximityMult;
      toTarget.y = (toTarget.y / mag) * this.maxSpeed * proximityMult;
    }

    const steer = {
      x: toTarget.x - this.vel.x,
      y: toTarget.y - this.vel.y,
    };
    const steerMag = Math.hypot(steer.x, steer.y);
    if (steerMag > 0) {
      steer.x = (steer.x / steerMag) * this.maxForce;
      steer.y = (steer.y / steerMag) * this.maxForce;
    }

    this.acc.x += steer.x * dt;
    this.acc.y += steer.y * dt;
    this.vel.x += this.acc.x;
    this.vel.y += this.acc.y;
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.acc.x = 0;
    this.acc.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D, dt = 1) {
    if (this.colorWeight < 1) {
      this.colorWeight = Math.min(this.colorWeight + this.colorBlendRate * dt, 1);
    }
    const r = Math.round(
      this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight
    );
    const g = Math.round(
      this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight
    );
    const b = Math.round(
      this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight
    );
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.fillRect(this.pos.x, this.pos.y, 2.2, 2.2);
  }

  kill(width: number, height: number) {
    if (!this.isKilled) {
      const pos = generateRandomEdgePos(width / 2, height / 2, (width + height) / 2, width, height);
      this.target.x = pos.x;
      this.target.y = pos.y;
      this.startColor = {
        r: this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight,
        g: this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight,
        b: this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight,
      };
      this.targetColor = { r: 0, g: 0, b: 0 };
      this.colorWeight = 0;
      this.isKilled = true;
    }
  }
}

function generateRandomEdgePos(
  cx: number,
  cy: number,
  mag: number,
  width: number,
  height: number
) {
  const dir = { x: Math.random() * width - cx, y: Math.random() * height - cy };
  const len = Math.hypot(dir.x, dir.y);
  if (len > 0) {
    dir.x = (dir.x / len) * mag;
    dir.y = (dir.y / len) * mag;
  }
  return { x: cx + dir.x, y: cy + dir.y };
}

const INTRO_WORDS = ["WELCOME TO", "SARANYA'S PORTFOLIO"];
const PALETTE: RGB[] = [
  { r: 56, g: 189, b: 248 },
  { r: 59, g: 130, b: 246 },
  { r: 147, g: 197, b: 253 },
];

export function ColdOpenIntro() {
  const [phase, setPhase] = useState<"active" | "fading" | "done">("active");
  const [reducedMotion, setReducedMotion] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<TextParticle[]>([]);
  const wordIndexRef = useRef(0);
  const completedRef = useRef(false);
  const fadeTimeoutRef = useRef<number | null>(null);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPhase("fading");
    document.body.style.overflow = "";
    window.dispatchEvent(new Event("saranya:intro-fading"));
    fadeTimeoutRef.current = window.setTimeout(() => {
      setPhase("done");
    }, 550);
  }, []);

  useEffect(() => {
    completedRef.current = false;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const reducedId = window.setTimeout(() => setReducedMotion(true), 0);
      const timer = window.setTimeout(finishIntro, 1400);
      return () => {
        window.clearTimeout(reducedId);
        window.clearTimeout(timer);
        if (fadeTimeoutRef.current) window.clearTimeout(fadeTimeoutRef.current);
      };
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (!["Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // Failsafe timer well past the ~2.2s sequence so it can never get stuck
    const failsafeTimer = window.setTimeout(finishIntro, 4200);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(failsafeTimer);
      if (fadeTimeoutRef.current) window.clearTimeout(fadeTimeoutRef.current);
    };
  }, [finishIntro]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    particlesRef.current = [];
    wordIndexRef.current = 0;

    let rafId = 0;
    let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
    let startTime = performance.now();
    let lastTime = startTime;
    let currentFontSize = 72;

    // Fast 1-second title reveal:
    // 0 -> 450ms: "WELCOME TO" snaps cleanly
    // 450ms -> 950ms: Morphs swiftly into "SARANYA'S PORTFOLIO" + crisp text reveal completes by ~1.0s
    // 950ms -> 2150ms: Holds the crisp, readable title briefly before smoothly fading into homepage
    const WORD_HOLD_MS = 450;
    const TITLE_CRISP_START_MS = 600;
    const TITLE_CRISP_END_MS = 950;
    const TOTAL_SEQUENCE_MS = 2150;

    const fitFontSize = (ctx: CanvasRenderingContext2D, word: string, w: number, h: number) => {
      let fontSize = Math.floor(h * 0.18);
      ctx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
      while (ctx.measureText(word).width > w * 0.86 && fontSize > 14) {
        fontSize -= 2;
        ctx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
      }
      return fontSize;
    };

    const nextWord = (word: string, targetCanvas: HTMLCanvasElement) => {
      const offscreen = document.createElement("canvas");
      offscreen.width = targetCanvas.width;
      offscreen.height = targetCanvas.height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const fontSize = fitFontSize(offCtx, word, targetCanvas.width, targetCanvas.height);
      currentFontSize = fontSize;

      offCtx.fillStyle = "white";
      offCtx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillText(word, targetCanvas.width / 2, targetCanvas.height / 2);

      const data = offCtx.getImageData(0, 0, targetCanvas.width, targetCanvas.height).data;
      const color = PALETTE[wordIndexRef.current % PALETTE.length];
      const particles = particlesRef.current;
      let pIdx = 0;

      const step = Math.max(
        4,
        Math.round(5 * Math.sqrt((targetCanvas.width * targetCanvas.height) / 500000))
      );
      const indices: number[] = [];
      for (let i = 0; i < data.length; i += 4 * step) {
        indices.push(i);
      }

      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }

      for (const pixelIndex of indices) {
        if (data[pixelIndex + 3] > 0) {
          const x = (pixelIndex / 4) % targetCanvas.width;
          const y = Math.floor(pixelIndex / 4 / targetCanvas.width);
          let particle: TextParticle;

          if (pIdx < particles.length) {
            particle = particles[pIdx];
            particle.isKilled = false;
            pIdx++;
          } else {
            particle = new TextParticle();
            const spawn = generateRandomEdgePos(
              targetCanvas.width / 2,
              targetCanvas.height / 2,
              (targetCanvas.width + targetCanvas.height) / 2,
              targetCanvas.width,
              targetCanvas.height
            );
            particle.pos.x = spawn.x;
            particle.pos.y = spawn.y;
            particle.maxSpeed = Math.random() * 11 + 14;
            particle.maxForce = particle.maxSpeed * 0.14;
            particle.particleSize = Math.random() * 5 + 5;
            particle.colorBlendRate = Math.random() * 0.05 + 0.025;
            particles.push(particle);
          }

          particle.startColor = {
            r:
              particle.startColor.r +
              (particle.targetColor.r - particle.startColor.r) * particle.colorWeight,
            g:
              particle.startColor.g +
              (particle.targetColor.g - particle.startColor.g) * particle.colorWeight,
            b:
              particle.startColor.b +
              (particle.targetColor.b - particle.startColor.b) * particle.colorWeight,
          };
          particle.targetColor = color;
          particle.colorWeight = 0;
          particle.target.x = x;
          particle.target.y = y;
        }
      }

      for (let i = pIdx; i < particles.length; i++) {
        particles[i].kill(targetCanvas.width, targetCanvas.height);
      }
    };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
      nextWord(INTRO_WORDS[wordIndexRef.current], canvas);
    };

    const animate = (now: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dt = Math.min(2.2, Math.max(0.4, (now - lastTime) / 16.6667));
      lastTime = now;
      const elapsed = now - startTime;

      ctx.fillStyle = "rgba(7, 20, 38, 0.28)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.move(dt);
        p.draw(ctx, dt);
        if (
          p.isKilled &&
          (p.pos.x < 0 || p.pos.x > canvas.width || p.pos.y < 0 || p.pos.y > canvas.height)
        ) {
          particles.splice(i, 1);
        }
      }

      if (wordIndexRef.current === 0 && elapsed >= WORD_HOLD_MS) {
        wordIndexRef.current = 1;
        nextWord(INTRO_WORDS[1], canvas);
      }

      // Smoothly bring the complete "SARANYA'S PORTFOLIO" title to crisp, instant readability by ~950ms
      if (wordIndexRef.current === 1 && elapsed >= TITLE_CRISP_START_MS) {
        const t = Math.min(
          1,
          (elapsed - TITLE_CRISP_START_MS) / (TITLE_CRISP_END_MS - TITLE_CRISP_START_MS)
        );
        const eased = 1 - Math.pow(1 - t, 3);
        const scale = 0.985 + 0.015 * eased;

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.scale(scale, scale);
        ctx.font = `900 ${currentFontSize}px Inter, Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(56, 189, 248, 0.35)";
        ctx.shadowBlur = 18 * eased;
        ctx.fillStyle = `rgba(248, 250, 252, ${0.96 * eased})`;
        ctx.fillText(INTRO_WORDS[1], 0, 0);
        ctx.restore();
      }

      if (
        wordIndexRef.current === INTRO_WORDS.length - 1 &&
        elapsed >= TOTAL_SEQUENCE_MS &&
        !completedRef.current
      ) {
        finishIntro();
      }

      rafId = requestAnimationFrame(animate);
    };

    syncSize();
    startTime = performance.now();
    lastTime = startTime;
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(syncSize, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener("resize", onResize);
    };
  }, [finishIntro, reducedMotion]);

  if (phase === "done") return null;

  return (
    <div
      onClick={finishIntro}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "Escape") finishIntro();
      }}
      role="button"
      tabIndex={0}
      aria-label="Skip intro"
      className={`fixed inset-0 z-[100] cursor-pointer bg-[#071426] transition-opacity duration-500 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div ref={containerRef} className="relative h-full w-full">
        {reducedMotion ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#38BDF8]">
              WELCOME TO
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
              SARANYA&apos;S PORTFOLIO
            </h2>
          </div>
        ) : (
          <canvas ref={canvasRef} className="block h-full w-full" />
        )}
      </div>

      {/* Responsive subtle subtitle + skip cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-14 flex flex-col items-center gap-1.5 px-4 text-center">
        <span className="text-[10px] font-black uppercase tracking-[0.32em] text-[#93C5FD]/85">
          Aspiring Java Software Engineer · Computer Science and Engineering
        </span>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black uppercase tracking-[0.3em] text-blue-300/60">
        Click anywhere to skip
      </div>
    </div>
  );
}
