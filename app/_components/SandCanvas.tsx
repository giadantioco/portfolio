"use client";

import { useEffect, useRef } from "react";

// Which edges of the section the sand fades out at.
const FADE_STYLES = {
  bottom: "mask-b-from-85%", // hero
  edges: "mask-y-from-88%", // stack: top and bottom
} as const;

interface SandCanvasProps {
  fade?: keyof typeof FADE_STYLES;
}

const DENSITY = 0.05; // grains per canvas pixel
const SMALL_SCREEN_DENSITY = 0.8; // multiplier under 600px
const ACCENT_SHARE = 0.14; // share of melon grains, the rest is sand
const RESIZE_DELAY = 120; // ms to wait after the last resize

// "#dccbff" → [220, 203, 255]. Our theme colors are 6-digit hex.
function hexToRgb(value: string) {
  const hex = value.trim().replace("#", "");
  return [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

// The prototype's `Sand()`: one pixel per grain, drawn straight into an ImageData buffer.
// Grains are drawn still here; the push/spring-back loop is added in ticket 05b.
export default function SandCanvas({ fade = "bottom" }: SandCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !section || !context) return;

    let width = 0;
    let height = 0;
    let grainCount = 0;
    let positionX = new Float32Array(0);
    let positionY = new Float32Array(0);
    let homeX = new Float32Array(0); // where each grain springs back to (05b)
    let homeY = new Float32Array(0);
    let colors = new Uint32Array(0);
    let image: ImageData | null = null;
    let pixels = new Uint32Array(0); // same memory as image.data, one number per pixel

    function draw() {
      if (!context || !image) return;
      pixels.fill(0);
      for (let i = 0; i < grainCount; i++) {
        const x = positionX[i] | 0;
        const y = positionY[i] | 0;
        if (x >= 0 && x < width && y >= 0 && y < height) pixels[y * width + x] = colors[i];
      }
      context.putImageData(image, 0, 0);
    }

    function buildGrains() {
      if (!canvas || !section || !context) return;
      width = Math.max(1, section.clientWidth);
      height = Math.max(1, section.clientHeight);
      canvas.width = width;
      canvas.height = height;

      const styles = getComputedStyle(document.documentElement);
      const sand = hexToRgb(styles.getPropertyValue("--color-sand"));
      const melon = hexToRgb(styles.getPropertyValue("--color-melon"));

      grainCount = Math.floor(
        width * height * DENSITY * (width < 600 ? SMALL_SCREEN_DENSITY : 1),
      );
      positionX = new Float32Array(grainCount);
      positionY = new Float32Array(grainCount);
      homeX = new Float32Array(grainCount);
      homeY = new Float32Array(grainCount);
      colors = new Uint32Array(grainCount);

      for (let i = 0; i < grainCount; i++) {
        positionX[i] = homeX[i] = Math.random() * width;
        positionY[i] = homeY[i] = Math.random() * height;
        const [red, green, blue] = Math.random() < ACCENT_SHARE ? melon : sand;
        const alpha = (60 + Math.random() * 120) | 0;
        // ImageData pixels are RGBA bytes; read as one little-endian number that's ABGR
        colors[i] = ((alpha << 24) | (blue << 16) | (green << 8) | red) >>> 0;
      }

      image = context.createImageData(width, height);
      pixels = new Uint32Array(image.data.buffer);
      draw();
    }

    // Rebuild once resizing stops. Skip tiny height changes (e.g. mobile URL bar).
    let resizeTimeout = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (section.clientWidth === width && Math.abs(section.clientHeight - height) < 2) return;
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(buildGrains, RESIZE_DELAY);
    });

    buildGrains();
    resizeObserver.observe(section);

    return () => {
      resizeObserver.disconnect();
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 size-full ${FADE_STYLES[fade]}`}
    />
  );
}
