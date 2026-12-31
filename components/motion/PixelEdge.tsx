"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
/** A fixed "random" number from 0 to 1 for each square, so the grid looks the same every time. */
const chance = (col: number, row: number, salt: number) => {
  const v = Math.sin(col * 127.1 + row * 311.7 + salt * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * Into the automation film: the playhead lands on a switch, and the glow turns into the pixels of a screen.
 * The squares grow from dots to a solid screen in step with the scroll. When the switch turns on, a wave of light runs out through them.
 * Everything is drawn on one canvas, and only while it is on the screen. With reduced motion it is drawn once, finished.
 */
export function PixelEdge() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current;
    const view = canvas.current;
    const ctx = view?.getContext("2d");
    if (!el || !view || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(el);
    const colour = (name: string) => css.getPropertyValue(name).trim();
    const [dark, blue, green] = [colour("--color-automation"), colour("--color-automation-blue"), colour("--color-automation-green")];

    let [width, height] = [0, 0];
    let grown = still ? 1 : 0; // how far the squares have grown, from 0 to 1. It follows the scroll with a little ease
    let on = still;
    let since = still ? 1e6 : 0; // when the switch turned on
    let before = 0;
    let drawn = 0;
    let frame = 0;

    const draw = (now: number) => {
      const cell = width < 700 ? 18 : Math.max(22, width / 60);
      const cols = Math.ceil(width / cell / 2) * 2 + 1;
      const left = (width - cols * cell) / 2; // one column sits right under the switch
      const rows = Math.ceil(height / cell);
      const wave = on ? (still ? 1e6 : (now - since) * 1.5) : -1e6; // how far the light has run, in pixels
      const lights: [number, number, number, number, string][] = [];
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = left + (col + 0.5) * cell;
          const y = height - (rows - row - 0.5) * cell;
          const side = (x - width / 2) / Math.max(width / 2, 420);
          // the sides fill first, so the squares make a bowl around the switch
          const full = smooth(clamp((y / height) * 1.75 - 0.88 + side * side * 0.3 + grown * 0.42 + (chance(col, row, 1) - 0.5) * 0.16));
          if (full < 0.03) continue;
          const size = full > 0.97 ? cell + 0.6 : full * cell;
          ctx.rect(x - size / 2, y - size / 2, size, size);

          // the light: a soft ring that runs outward, and a few squares that stay lit after it
          const gap = wave - Math.hypot(x - width / 2, y);
          const ring = gap > -90 && gap < 260 ? (gap < 0 ? 1 + gap / 90 : (1 - gap / 260) ** 2) : 0;
          const pick = chance(col, row, 2);
          const kept = pick < 0.11 && gap > 0 ? clamp(gap / 120) * (still ? 0.85 : 0.62 + 0.38 * Math.sin(now / 900 + pick * 400)) : 0;
          const light = Math.max(ring * (0.35 + 0.65 * chance(col, row, 3)), kept);
          if (light < 0.02) continue;
          const lit = size * 0.72;
          lights.push([x - lit / 2, y - lit / 2, lit, light, pick < 0.025 ? green : blue]);
        }
      }
      // all the dark squares in one go, then the few that are lit
      ctx.fillStyle = dark;
      ctx.fill();
      for (const [x, y, lit, light, tone] of lights) {
        ctx.globalAlpha = light;
        ctx.fillStyle = tone;
        ctx.fillRect(x, y, lit, lit);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const top = el.getBoundingClientRect().top;
      const screen = window.innerHeight;
      if (!on && top < screen * 0.66) {
        on = true;
        since = now;
        el.dataset.on = "yes";
      } else if (on && top > screen) {
        on = false;
        el.dataset.on = "no";
      }
      const goal = clamp((screen - top) / (screen * 0.85));
      const passed = Math.min(60, now - before);
      before = now;
      const move = (goal - grown) * (1 - Math.exp(-passed / 90));
      grown += move;
      // full speed while something moves, and a calm 20 pictures a second for the slow twinkle
      if (Math.abs(move) < 0.0004 && now - since > 1800 && now - drawn < 48) return;
      drawn = now;
      draw(now);
    };

    const fit = () => {
      const sharp = Math.min(window.devicePixelRatio || 1, 2);
      [width, height] = [el.clientWidth, el.clientHeight];
      view.width = Math.round(width * sharp);
      view.height = Math.round(height * sharp);
      ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
      draw(performance.now());
    };
    const resized = new ResizeObserver(fit);
    resized.observe(el);
    if (still) return () => resized.disconnect();

    if (el.getBoundingClientRect().top > window.innerHeight) el.dataset.on = "no";
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      else if (entry.boundingClientRect.top > 0) {
        // back below the screen: ready to play again
        on = false;
        grown = 0;
        el.dataset.on = "no";
      }
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      delete el.dataset.on;
    };
  }, []);

  return (
    <div ref={box} className="edge edge-pixels" aria-hidden="true">
      <canvas ref={canvas} />
      <span className="power">
        <span className="power-knob" />
      </span>
    </div>
  );
}
