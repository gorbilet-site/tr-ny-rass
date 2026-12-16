"use client";

import { useEffect, useRef } from "react";

const tau = 2 * Math.PI;
const random = (min: number, max: number) => min + Math.random() * (max - min);

// Paint a small library of snow textures once. The animation only moves the sprites.
function texture(kind: "powder" | "tuft" | "crystal" | "blur") {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 80;
  const ctx = sprite.getContext("2d")!;
  ctx.translate(40, 40);

  function puff(x: number, y: number, radius: number, core: number) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, "#fff");
    gradient.addColorStop(core, "rgba(255,255,255,.90)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  if (kind === "crystal") {
    // Six arms with uneven offshoots and a soft, compact centre.
    const length = random(26, 34);
    ctx.lineCap = "round";
    ctx.strokeStyle = "white";
    ctx.lineWidth = random(2.5, 4);
    for (let arm = 0; arm < 6; arm++) {
      ctx.rotate(tau / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length * random(0.85, 1.05));
      for (const h of [0.32, 0.62]) {
        for (const side of [-1, 1]) {
          const branch = random(5, 10);
          ctx.moveTo(0, -length * h);
          ctx.lineTo(side * branch, -length * h - branch);
        }
      }
      ctx.stroke();
    }
    puff(0, 0, 19, 0.27);
  } else if (kind === "tuft") {
    puff(0, 0, 24, 0.55);
    for (let j = 0; j < 9; j++) {
      const angle = j * tau / 9;
      const r = random(9, 21);
      puff(Math.cos(angle) * r, Math.sin(angle) * r, random(7, 16), 0.32);
    }
  } else {
    puff(0, 0, 39, kind === "powder" ? 0.48 : 0.04);
  }
  return sprite;
}

function startSnow(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const powder = texture("powder");
  const tufts = Array.from({ length: 6 }, () => texture("tuft"));
  const crystals = Array.from({ length: 4 }, () => texture("crystal"));
  const blur = texture("blur");
  let width = 0, height = 0, time = 0, previous = 0, frame = 0;
  let visible = false;

  function flake() {
    const depth = Math.random();
    const sharp = depth > 0.84 && depth < 0.89;
    const near = depth >= 0.89;
    const sprite = near ? blur : sharp ? crystals[Math.floor(Math.random() * crystals.length)]
      : depth < 0.48 ? powder : tufts[Math.floor(Math.random() * tufts.length)];
    return {
      x: Math.random(), y: Math.random(), sprite,
      size: near ? random(13, 34) : sharp ? random(12, 23) : (2 + depth ** 2 * 12) * random(0.7, 1.3),
      opacity: near ? random(0.36, 0.82) : random(0.68, 1),
      speed: (13 + depth ** 2 * 56) * random(0.74, 1.24),
      phase: random(0, tau), sway: random(0.65, 1.6), spin: random(-0.65, 0.65),
    };
  }
  const flakes: ReturnType<typeof flake>[] = [];

  function paint(dt: number) {
    time += dt;
    ctx.clearRect(0, 0, width, height);
    const wind = 0.28 + 0.38 * Math.sin(time * 0.54) + 0.17 * Math.sin(time * 1.13);
    const spanX = width + 64, spanY = height + 64;
    for (const f of flakes) {
      const wave = Math.sin(time * f.sway + f.phase);
      const breeze = wind + 0.32 * wave + 0.16 * Math.sin(time * 0.8 + f.y * 5 + f.phase);
      f.x = (f.x + 1 + dt * f.speed * breeze / spanX) % 1;
      f.y = (f.y + dt * f.speed * (1 - 0.09 * wave) / spanY) % 1;
      const x = f.x * spanX - 32, y = f.y * spanY - 32;
      const size = f.size * (width < 600 ? 0.82 : 1);
      ctx.globalAlpha = f.opacity * (0.93 + 0.07 * wave);
      if (f.sprite === powder || f.sprite === blur) {
        ctx.drawImage(f.sprite, x - size / 2, y - size / 2, size, size);
      } else {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(f.phase + time * f.spin + 0.24 * wave);
        const w = size * (0.9 + wave * 0.1);
        ctx.drawImage(f.sprite, -w / 2, -size / 2, w, size);
        ctx.restore();
      }
    }
  }

  function tick(now: number) {
    const elapsed = now - previous;
    if (elapsed >= 1000 / 60 - 1) {
      paint(Math.min(elapsed / 1000, 0.06));
      previous = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !width || !height) return;
    paint(0);
    if (!motion.matches) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(2_000_000 / (width * height)));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(440, Math.round((width + 64) * (height + 64) / (width < 600 ? 3300 : 3900)));
    while (flakes.length < count) flakes.push(flake());
    flakes.length = count;
    sync();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resize.observe(canvas);
  visibility.observe(canvas);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) return startSnow(canvas, ctx);
  }, []);
  return <canvas ref={ref} className="winter-snow" aria-hidden="true" />;
}
