import type { CSSProperties } from "react";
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

/**
 * The standing robot, which waves when About scrolls into view and again on hover.
 * The markup alone is a complete still image; all motion is CSS in globals.css.
 */
export function MascotGreeting() {
  return (
    <div aria-hidden="true" className="mascot relative aspect-[660/920] w-full">
      {/* Behind the body, so the shoulder seam stays hidden while the arm turns. */}
      <div className="mascot-wave absolute inset-0">
        <div className="mascot-wave-again absolute inset-0">
          <Layer name="arm" />
        </div>
      </div>
      <Layer name="body" />
      <Layer name="head" />
      {[
        { name: "eye-left", origin: "48.5% 25.1%" },
        { name: "eye-right", origin: "69.4% 27.7%" },
      ].map((eye) => (
        <div
          key={eye.name}
          className="mascot-eye absolute inset-0"
          style={{ transformOrigin: eye.origin } as CSSProperties}
        >
          <Layer name={eye.name} />
        </div>
      ))}
    </div>
  );
}
