"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/** The layer files share one 660 x 920 canvas, so stacking them rebuilds the robot. */
function Layer({ name }: { name: string }) {
  return (
    <Image
      src={`/images/robot/standing-${name}.webp`}
      alt=""
      width={660}
      height={920}
      unoptimized
      draggable={false}
      className="absolute inset-0 size-full select-none"
    />
  );
}

const EYES = [
  { name: "eye-left", origin: "48.5% 25.1%" },
  { name: "eye-right", origin: "69.4% 27.7%" },
];

/**
 * The standing robot. She waves when she comes on screen and keeps greeting while the
 * page is scrolled with her in view. The markup alone is a complete still image; the
 * motion is CSS in globals.css, switched on with `data-waving`.
 */
export function MascotGreeting() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    let visible = false;
    const wave = () => {
      if (visible) root.setAttribute("data-waving", "");
    };
    const rest = (event: AnimationEvent) => {
      if (event.animationName === "mascot-wave") root.removeAttribute("data-waving");
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wave();
        else root.removeAttribute("data-waving");
      },
      { threshold: 0.4 },
    );

    observer.observe(root);
    window.addEventListener("scroll", wave, { passive: true });
    root.addEventListener("pointerenter", wave);
    root.addEventListener("animationend", rest);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", wave);
      root.removeEventListener("pointerenter", wave);
      root.removeEventListener("animationend", rest);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="mascot relative aspect-[660/920] w-full">
      {/* Behind the body, so the shoulder seam stays hidden while the arm turns. */}
      <div className="mascot-arm absolute inset-0">
        <Layer name="arm" />
      </div>
      <Layer name="body" />
      <Layer name="head" />
      {EYES.map((eye) => (
        <div
          key={eye.name}
          className="mascot-eye absolute inset-0"
          style={{ transformOrigin: eye.origin }}
        >
          <Layer name={eye.name} />
        </div>
      ))}
    </div>
  );
}
