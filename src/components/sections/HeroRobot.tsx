"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  CONFETTI_COUNT,
  ROBOT_CONFETTI_ORIGIN,
  ROBOT_CROP,
  ROBOT_FRAME,
  ROBOT_GLOW,
  ROBOT_ORIGINS,
  ROBOT_SHADOW,
} from "@/lib/robot-config";

const LAYER = "pointer-events-none absolute inset-0 size-full select-none";
const CONFETTI_COLORS = ["#7e5fd0", "#7e5fd0", "#7e5fd0", "#c4b5fd", "#f4f4f5", "#00f0ff"];

function Layer({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Image
      src={`/images/robot/${name}.webp`}
      alt=""
      width={ROBOT_CROP.width}
      height={ROBOT_CROP.height}
      sizes="(min-width: 1024px) 240px, 30vw"
      unoptimized
      draggable={false}
      loading="eager"
      className={`${LAYER} ${className}`}
    />
  );
}

/**
 * The robot on the shoulder, drawn as stacked layers over the portrait and moved by GSAP.
 * The markup alone is a complete still image. The animation code loads after first paint,
 * and not at all for people who prefer reduced motion.
 */
export function HeroRobot() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      void import("@/lib/robot-animation").then(({ startRobot }) => {
        if (!cancelled) stop = startRobot(root);
      });
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 400);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      stop?.();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute" style={ROBOT_SHADOW.frame}>
        <Image
          data-robot="shadow"
          src={ROBOT_SHADOW.src}
          alt=""
          width={ROBOT_SHADOW.crop.width}
          height={ROBOT_SHADOW.crop.height}
          sizes="(min-width: 1024px) 260px, 32vw"
          unoptimized
          draggable={false}
          loading="eager"
          className={`${LAYER} will-change-[opacity]`}
        />
      </div>

      <div className="absolute" style={ROBOT_FRAME}>
        <div
          data-robot="stack"
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: ROBOT_ORIGINS.stack }}
        >
          <div data-robot="rest" className="absolute inset-0">
            <Layer name="body" />
            <div
              data-robot="head"
              className="absolute inset-0 will-change-transform"
              style={{ transformOrigin: ROBOT_ORIGINS.head }}
            >
              <Layer name="head" />
              <div
                data-robot="eye-left"
                className="absolute inset-0 will-change-transform"
                style={{ transformOrigin: ROBOT_ORIGINS.eyeLeft }}
              >
                <Layer name="eye-left" />
              </div>
              <div
                data-robot="eye-right"
                className="absolute inset-0 will-change-transform"
                style={{ transformOrigin: ROBOT_ORIGINS.eyeRight }}
              >
                <Layer name="eye-right" />
              </div>
            </div>
            <div
              data-robot="glow"
              className="absolute rounded-full opacity-0"
              style={{
                ...ROBOT_GLOW,
                background:
                  "radial-gradient(circle, rgb(140 180 255 / 0.55) 0%, rgb(110 150 255 / 0.22) 45%, transparent 70%)",
              }}
            />
          </div>
          <div data-robot="celebrate" className="absolute inset-0 opacity-0">
            <Layer name="celebrating" />
          </div>
        </div>
      </div>

      <div className="absolute size-0" style={ROBOT_CONFETTI_ORIGIN}>
        {Array.from({ length: CONFETTI_COUNT }, (_, i) => (
          <span
            key={i}
            data-robot="confetti"
            className="absolute top-0 left-0 block opacity-0"
            style={{
              width: i % 3 === 0 ? 5 : 7,
              height: i % 3 === 0 ? 5 : 3,
              borderRadius: i % 3 === 0 ? 9999 : 1,
              backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            }}
          />
        ))}
      </div>
    </div>
  );
}
