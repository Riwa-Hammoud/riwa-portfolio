"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ABOUT_ROBOT_EXPRESSIONS,
  ABOUT_ROBOT_PIVOTS,
  ABOUT_ROBOT_SIZE,
} from "@/lib/about-robot-config";

const LAYER = "pointer-events-none absolute inset-0 size-full select-none";

function Layer({
  name,
  face,
  className = "",
}: {
  name: string;
  face?: string;
  className?: string;
}) {
  return (
    <Image
      data-about-robot-face={face}
      src={`/images/robot/standing/${name}.webp`}
      alt=""
      width={ABOUT_ROBOT_SIZE.width}
      height={ABOUT_ROBOT_SIZE.height}
      sizes="(min-width: 768px) 320px, 176px"
      unoptimized
      draggable={false}
      loading="eager"
      className={`${LAYER} ${className}`}
    />
  );
}

/** A transparent full-size box that carries one transform, so each motion owns its own element. */
function Rig({
  part,
  origin,
  children,
}: {
  part: string;
  origin?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-about-robot-part={part}
      className="absolute inset-0"
      style={origin ? { transformOrigin: origin } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * The standing robot beside the About story, drawn as stacked layers (body, two arms, head and
 * five eye expressions) and moved by GSAP. The markup alone is a complete still image with
 * open eyes; the animation code loads after first paint, and not at all for people who prefer
 * reduced motion. See src/lib/about-robot-animation.ts.
 */
export function AboutRobot() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop: (() => void) | undefined;
    let cancelled = false;
    void import("@/lib/about-robot-animation").then(({ startAboutRobot }) => {
      if (!cancelled) stop = startAboutRobot(root);
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={rootRef} data-about-robot className="mx-auto w-44 md:w-full md:max-w-xs">
      <div
        className="relative w-full"
        style={{ aspectRatio: `${ABOUT_ROBOT_SIZE.width} / ${ABOUT_ROBOT_SIZE.height}` }}
      >
        <Rig part="enter" origin={ABOUT_ROBOT_PIVOTS.feet}>
          <Rig part="idle" origin={ABOUT_ROBOT_PIVOTS.feet}>
            <div
              data-about-robot-part="react"
              className="absolute inset-0 cursor-pointer select-none"
              style={{ transformOrigin: ABOUT_ROBOT_PIVOTS.feet }}
            >
              <Layer name="body" />
              <Rig part="arm-right" origin={ABOUT_ROBOT_PIVOTS.armRight}>
                <Rig part="arm-right-fx" origin={ABOUT_ROBOT_PIVOTS.armRight}>
                  <Layer name="arm-right" />
                </Rig>
              </Rig>
              <Rig part="arm-left" origin={ABOUT_ROBOT_PIVOTS.armLeft}>
                <Rig part="arm-left-fx" origin={ABOUT_ROBOT_PIVOTS.armLeft}>
                  <Layer name="arm-left" />
                </Rig>
              </Rig>
              <Rig part="head" origin={ABOUT_ROBOT_PIVOTS.neck}>
                <Rig part="tilt" origin={ABOUT_ROBOT_PIVOTS.neck}>
                  <Layer name="head" />
                  <Rig part="eyes">
                    {ABOUT_ROBOT_EXPRESSIONS.map((name) => (
                      <Layer
                        key={name}
                        name={`eyes-${name}`}
                        face={name}
                        className={name === "open" ? "" : "opacity-0"}
                      />
                    ))}
                  </Rig>
                </Rig>
              </Rig>
            </div>
          </Rig>
        </Rig>
      </div>
    </div>
  );
}
