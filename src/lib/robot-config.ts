/**
 * Geometry of the robot layers. Every number is in pixels of the source art, a 947 x 1056
 * canvas that shares its frame with the portrait, so percentages of the portrait line up.
 * The layer files are the robot's bounding box cropped out of that canvas.
 */
export const ROBOT_CANVAS = { width: 947, height: 1056 } as const;
export const ROBOT_CROP = { x: 548, y: 240, width: 272, height: 352 } as const;

const toPercentX = (x: number) => `${(((x - ROBOT_CROP.x) / ROBOT_CROP.width) * 100).toFixed(3)}%`;
const toPercentY = (y: number) => `${(((y - ROBOT_CROP.y) / ROBOT_CROP.height) * 100).toFixed(3)}%`;
const origin = (x: number, y: number) => `${toPercentX(x)} ${toPercentY(y)}`;

/** Where the layer stack sits inside the portrait frame. */
export const ROBOT_FRAME = {
  left: `${((ROBOT_CROP.x / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  top: `${((ROBOT_CROP.y / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
  width: `${((ROBOT_CROP.width / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  height: `${((ROBOT_CROP.height / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
} as const;

/**
 * Soft contact shadow on the shoulder, under the shoes and seat. It is a separate, larger crop
 * of the same canvas (it reaches below the feet), already masked to the portrait.
 */
export const ROBOT_SHADOW = {
  src: "/images/robot/shadow.webp",
  crop: { x: 540, y: 430, width: 290, height: 210 },
  frame: {
    left: `${((540 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
    top: `${((430 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
    width: `${((290 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
    height: `${((210 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
  },
} as const;

/** Pivot points for each moving layer. */
export const ROBOT_ORIGINS = {
  /** Base of the shoes, so a hop lifts the whole robot off the shoulder. */
  stack: origin(680, 580),
  /** The collar, so the head leans from the neck. */
  head: origin(690, 425),
  eyeLeft: origin(664.5, 327.5),
  eyeRight: origin(723.5, 344),
} as const;

/** Soft screen glow over the laptop lid logo, used while "working". */
export const ROBOT_GLOW = {
  left: `${(((624 - 22 - ROBOT_CROP.x) / ROBOT_CROP.width) * 100).toFixed(3)}%`,
  top: `${(((456 - 22 - ROBOT_CROP.y) / ROBOT_CROP.height) * 100).toFixed(3)}%`,
  width: `${((44 / ROBOT_CROP.width) * 100).toFixed(3)}%`,
  height: `${((44 / ROBOT_CROP.height) * 100).toFixed(3)}%`,
} as const;

/** Where confetti leaves from: the raised hand of the celebrating pose. */
export const ROBOT_CONFETTI_ORIGIN = {
  left: `${((800 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  top: `${((262 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
} as const;

export const CONFETTI_COUNT = 26;

/** Clickable area over the robot (head and body), so a poke on the portrait itself does nothing. */
export const ROBOT_HIT = {
  left: `${((585 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  top: `${((250 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
  width: `${((215 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  height: `${((340 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
} as const;

/** Where hearts leave from: just above the head. */
export const ROBOT_HEART_ORIGIN = {
  left: `${((705 / ROBOT_CANVAS.width) * 100).toFixed(3)}%`,
  top: `${((262 / ROBOT_CANVAS.height) * 100).toFixed(3)}%`,
} as const;

export const HEART_COUNT = 3;
