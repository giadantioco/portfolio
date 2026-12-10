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

// Physics, same numbers as the prototype
const PUSH_RADIUS = 72; // px around the pointer
const PUSH_RADIUS_SQUARED = PUSH_RADIUS * PUSH_RADIUS;
const PUSH_STRENGTH = 3.4; // outward kick
const DRAG_STRENGTH = 0.22; // how much the pointer's own movement drags grains along
const SPRING = 0.0016; // pull back towards home
const DAMPING = 0.86; // velocity kept each frame
const SETTLED_SPEED_SQUARED = 0.0004; // below this a grain counts as still
const FAR_AWAY = -1e4; // pointer position when it's outside the section

// "#dccbff" → [220, 203, 255]. Our theme colors are 6-digit hex.
function hexToRgb(value: string) {
  const hex = value.trim().replace("#", "");
  return [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

// The prototype's `Sand()`: one pixel per grain, drawn straight into an ImageData buffer.
// The pointer pushes grains away, then they spring back home.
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
    let velocityX = new Float32Array(0);
    let velocityY = new Float32Array(0);
    let homeX = new Float32Array(0); // where each grain springs back to
    let homeY = new Float32Array(0);
    let colors = new Uint32Array(0);
    let image: ImageData | null = null;
    let pixels = new Uint32Array(0); // same memory as image.data, one number per pixel

    let frame = 0; // requestAnimationFrame id, 0 when the loop is stopped
    let isVisible = false;
    let isPointerInside = false;
    let pointerX = FAR_AWAY;
    let pointerY = FAR_AWAY;
    let pointerVelocityX = 0;
    let pointerVelocityY = 0;

    function draw() {
      if (!context || !image) return;
      pixels.fill(0);
      for (let i = 0; i < grainCount; i++) {
        const x = positionX[i] | 0;
        const y = positionY[i] | 0;
        if (x >= 0 && x < width && y >= 0 && y < height)
          pixels[y * width + x] = colors[i];
      }
      context.putImageData(image, 0, 0);
    }

    function buildGrains() {
      if (!canvas || !section || !context) return;
      // Fresh loop state: stop the old loop, it would read the old arrays
      cancelAnimationFrame(frame);
      frame = 0;
      isPointerInside = false;
      pointerX = pointerY = FAR_AWAY;
      pointerVelocityX = pointerVelocityY = 0;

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
      velocityX = new Float32Array(grainCount);
      velocityY = new Float32Array(grainCount);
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

    // Moves every grain one frame. Returns how many are still moving.
    function step() {
      let movingCount = 0;
      for (let i = 0; i < grainCount; i++) {
        const deltaX = positionX[i] - pointerX;
        const deltaY = positionY[i] - pointerY;
        const distanceSquared = deltaX * deltaX + deltaY * deltaY;
        if (distanceSquared < PUSH_RADIUS_SQUARED) {
          const distance = Math.sqrt(distanceSquared) || 0.01;
          const force = 1 - distance / PUSH_RADIUS; // stronger near the pointer
          velocityX[i] +=
            (deltaX / distance) * force * PUSH_STRENGTH +
            pointerVelocityX * force * DRAG_STRENGTH;
          velocityY[i] +=
            (deltaY / distance) * force * PUSH_STRENGTH +
            pointerVelocityY * force * DRAG_STRENGTH;
        }
        velocityX[i] =
          (velocityX[i] + (homeX[i] - positionX[i]) * SPRING) * DAMPING;
        velocityY[i] =
          (velocityY[i] + (homeY[i] - positionY[i]) * SPRING) * DAMPING;
        positionX[i] += velocityX[i];
        positionY[i] += velocityY[i];
        if (
          velocityX[i] * velocityX[i] + velocityY[i] * velocityY[i] >
          SETTLED_SPEED_SQUARED
        )
          movingCount++;
      }
      pointerVelocityX *= 0.5;
      pointerVelocityY *= 0.5;
      return movingCount;
    }

    // Keeps going only while something can change; when it stops, the last frame stays drawn.
    function loop() {
      frame = 0;
      const movingCount = step();
      draw();
      if (isVisible && (movingCount > 0 || isPointerInside))
        frame = requestAnimationFrame(loop);
    }

    // Starts the loop if it isn't running already, so there's never two.
    function startLoop() {
      if (!frame && isVisible) frame = requestAnimationFrame(loop);
    }

    function handlePointerMove(event: PointerEvent) {
      if (!section) return;
      const bounds = section.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (isPointerInside) {
        pointerVelocityX = x - pointerX;
        pointerVelocityY = y - pointerY;
      }
      pointerX = x;
      pointerY = y;
      isPointerInside = true;
      startLoop();
    }

    function handlePointerLeave() {
      isPointerInside = false;
      pointerX = pointerY = FAR_AWAY;
    }

    // Rebuild once resizing stops. Skip tiny height changes (e.g. mobile URL bar).
    let resizeTimeout = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (
        section.clientWidth === width &&
        Math.abs(section.clientHeight - height) < 2
      )
        return;
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(buildGrains, RESIZE_DELAY);
    });

    buildGrains();
    resizeObserver.observe(section);

    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (isReducedMotion) {
      // Static sand only: no loop, no listeners
      return () => {
        resizeObserver.disconnect();
        clearTimeout(resizeTimeout);
      };
    }

    // The canvas has pointer-events: none, so listen on the section (mouse and touch alike)
    section.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    section.addEventListener("pointerleave", handlePointerLeave);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startLoop();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    intersectionObserver.observe(section);

    return () => {
      resizeObserver.disconnect();
      clearTimeout(resizeTimeout);
      intersectionObserver.disconnect();
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(frame);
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
