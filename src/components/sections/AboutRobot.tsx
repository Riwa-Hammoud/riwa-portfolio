"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * The standing robot beside the About story. The markup alone is the complete still image;
 * the animation code loads after first paint, and not at all for people who prefer reduced
 * motion. See src/lib/about-robot-animation.ts for how the layers are used.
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
      <div data-about-robot-part="enter">
        <div data-about-robot-part="idle">
          <div data-about-robot-part="react" className="cursor-pointer select-none">
            <Image
              src="/images/robot/standing.webp"
              alt=""
              width={527}
              height={906}
              unoptimized
              draggable={false}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
