"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  Color,
  IcosahedronGeometry,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";

interface BlobSceneProps {
  palette?: [string, string, string]; // active project's blobPalette
  cardStackRef: RefObject<HTMLDivElement | null>; // the blob sits behind its front card
}

// Same numbers as the prototype
const CAMERA_Z = 10;
const CAMERA_FOV = 40; // degrees
const HALF_FOV_TAN = Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180);
const MAX_PIXEL_RATIO = 2;
const BLOB_DETAIL = 40; // icosahedron subdivisions
const WOBBLE_AMOUNT = 0.22;
const ROTATION_SPEED = 0.12;
const REDUCED_MOTION_SPEED = 0.25;
const CARD_MAX_WIDTH = 447; // matches the card width in CardStack: min(447px, 80%)
const COLOR_EASE = 0.05; // per frame, toward the new project's palette
const MOUSE_EASE = 0.06;
const VELOCITY_EASE = 0.08;
const WOBBLE_EASE = 0.05;
const WOBBLE_BOOST = 0.12; // extra wobble at full mouse speed
const CAMERA_SHIFT_X = 0.25;
const CAMERA_SHIFT_Y = 0.18;
const MOUSE_ROTATION_Y = 0.4;
const MOUSE_ROTATION_X = 0.3;
const FRAMES_PER_SECOND = 60; // the prototype measures mouse speed per frame, at 60fps

// 3D simplex noise (Ashima Arts / Stefan Gustavson), copied from the prototype
const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
 const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
 vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
 vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
 vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
 i=mod289(i);
 vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
 float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
 vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
 vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
 vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
 vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
 vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
 p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
 vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
 return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

// Pushes each vertex along its normal by two layers of moving noise
const BLOB_VERTEX_SHADER = `${NOISE}
uniform float uTime;
uniform float uAmp;
varying vec3 vView;
varying float vN;
void main() {
  float n = snoise(position * 0.8 + vec3(uTime * 0.2));
  n += 0.15 * snoise(position * 1.9 - vec3(uTime * 0.3));
  vec3 p = position + normal * n * uAmp;
  vN = n;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

// Gradient between the palette colors, darker rim, one soft highlight
const BLOB_FRAGMENT_SHADER = `
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
varying vec3 vView;
varying float vN;
void main() {
  vec3 N = normalize(cross(dFdx(vView), dFdy(vView)));
  vec3 V = normalize(-vView);
  if (dot(N, V) < 0.0) N = -N;
  float f = pow(1.0 - dot(N, V), 1.6);
  vec3 col = mix(uB, uA, smoothstep(-0.5, 0.9, N.y * 0.7 + vN * 0.6));
  col = mix(col, uC, smoothstep(0.25, 0.85, f));
  col *= 1.0 - smoothstep(0.82, 1.0, f) * 0.9;
  vec3 Lg = normalize(vec3(-0.5, 0.8, 0.7));
  col += pow(max(dot(reflect(-Lg, N), V), 0.0), 28.0) * 0.55;
  gl_FragColor = vec4(col, 1.0);
}`;

// Checked up front so a missing WebGL doesn't log three.js errors: we just keep the CSS gradient
function hasWebGL2() {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

// The prototype's three.js blob: a noisy sphere behind the front card, in the active project's colors.
export default function BlobScene({ palette, cardStackRef }: BlobSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Colors the blob fades toward. useState keeps the same objects across renders and effect re-runs
  const [targetColors] = useState<[Color, Color, Color]>(() => [new Color(), new Color(), new Color()]);

  useEffect(() => {
    const host = hostRef.current;
    const section = host?.parentElement;
    const cardStack = cardStackRef.current;
    if (!host || !section || !cardStack || !hasWebGL2()) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const background = getComputedStyle(document.documentElement).getPropertyValue("--color-violet").trim();
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(new Color(background), 1);
    renderer.domElement.className = "block size-full";
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(CAMERA_FOV, 1, 0.1, 100);
    camera.position.set(0, 0, CAMERA_Z);

    const colors: [Color, Color, Color] = [new Color(), new Color(), new Color()];
    let isFirstFrame = true; // the first frame takes the palette as is, later ones fade

    const geometry = new IcosahedronGeometry(1, BLOB_DETAIL);
    const material = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: WOBBLE_AMOUNT },
        uA: { value: colors[0] },
        uB: { value: colors[1] },
        uC: { value: colors[2] },
      },
      vertexShader: BLOB_VERTEX_SHADER,
      fragmentShader: BLOB_FRAGMENT_SHADER,
    });
    const blob = new Mesh(geometry, material);
    scene.add(blob);

    // Puts the blob behind the front card, peeking out on the right (prototype's resize())
    const blobCenter = new Vector3();
    function resize() {
      if (!section || !cardStack) return;
      const width = Math.max(1, section.clientWidth);
      const height = Math.max(1, section.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const halfHeight = CAMERA_Z * HALF_FOV_TAN; // visible half-height at z = 0, in scene units
      const halfWidth = halfHeight * camera.aspect;
      const pixelsPerUnit = height / (2 * halfHeight);
      const sectionBounds = section.getBoundingClientRect();
      const stackBounds = cardStack.getBoundingClientRect();
      const cardWidth = Math.min(CARD_MAX_WIDTH, stackBounds.width * 0.8);
      const centerX = stackBounds.left - sectionBounds.left + stackBounds.width / 2 + cardWidth * 0.17;
      const centerY = stackBounds.top - sectionBounds.top + stackBounds.height / 2 - cardWidth * 0.02;
      blobCenter.set(((centerX / width) * 2 - 1) * halfWidth, -((centerY / height) * 2 - 1) * halfHeight, 0);
      blob.position.copy(blobCenter);
      blob.scale.setScalar((cardWidth * 0.3) / pixelsPerUnit);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    resizeObserver.observe(cardStack);
    resize();

    // Mouse relative to the section, -1…1. The canvas has pointer-events: none, so we listen on the section
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, previousX: 0, previousY: 0, velocity: 0 };
    function handlePointerMove(event: PointerEvent) {
      if (!section) return;
      const bounds = section.getBoundingClientRect();
      mouse.targetX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      mouse.targetY = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
    }
    function handlePointerLeave() {
      mouse.targetX = 0;
      mouse.targetY = 0;
    }
    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = isReducedMotion ? REDUCED_MOTION_SPEED : 1;

    let frame = 0; // requestAnimationFrame id, 0 when the loop is stopped
    let isVisible = false;

    function tick(timestamp: number) {
      frame = 0;
      const time = (timestamp / 1000) * speed;

      mouse.x = MathUtils.lerp(mouse.x, mouse.targetX, MOUSE_EASE);
      mouse.y = MathUtils.lerp(mouse.y, mouse.targetY, MOUSE_EASE);
      const distance = Math.hypot(mouse.x - mouse.previousX, mouse.y - mouse.previousY);
      mouse.velocity = MathUtils.lerp(mouse.velocity, distance * FRAMES_PER_SECOND, VELOCITY_EASE);
      mouse.previousX = mouse.x;
      mouse.previousY = mouse.y;

      // Parallax: the camera drifts with the mouse but keeps looking at the center
      camera.position.set(mouse.x * CAMERA_SHIFT_X, mouse.y * CAMERA_SHIFT_Y, CAMERA_Z);
      camera.lookAt(0, 0, 0);

      material.uniforms.uTime.value = time;
      const targetWobble = WOBBLE_AMOUNT + Math.min(mouse.velocity, 1) * WOBBLE_BOOST;
      material.uniforms.uAmp.value = MathUtils.lerp(material.uniforms.uAmp.value, targetWobble, WOBBLE_EASE);
      colors.forEach((color, index) => {
        if (isFirstFrame) color.copy(targetColors[index]);
        else color.lerp(targetColors[index], COLOR_EASE);
      });
      isFirstFrame = false;

      blob.rotation.y = time * ROTATION_SPEED + mouse.x * MOUSE_ROTATION_Y;
      blob.rotation.x = mouse.y * MOUSE_ROTATION_X;
      renderer.render(scene, camera);
      host?.setAttribute("data-shown", ""); // fades the canvas in after the first frame
      if (isVisible) frame = requestAnimationFrame(tick);
    }

    // Only animate while the section is on screen
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !frame) frame = requestAnimationFrame(tick);
      else if (!isVisible) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    intersectionObserver.observe(section);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss(); // free the GPU context now, not at garbage collection
      renderer.domElement.remove();
      host.removeAttribute("data-shown");
    };
  }, [cardStackRef, targetColors]);

  // Only moves the targets: the loop above fades the blob's colors toward them
  useEffect(() => {
    if (!palette) return;
    // three converts hex to linear colors; the prototype's shader mixes the plain sRGB values, so convert back
    targetColors.forEach((color, index) => color.set(palette[index]).convertLinearToSRGB());
  }, [palette, targetColors]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-1200 mask-y-from-93% data-shown:opacity-100 motion-reduce:transition-none"
    />
  );
}
