/**
 * Geometry of the standing robot layers. Every layer is the same 513 x 882 crop of the 947 x 1056
 * source canvas, so they stack exactly and any layer can be hidden or moved on its own.
 * Pivots are percentages of that crop.
 */
export const ABOUT_ROBOT_SIZE = { width: 513, height: 882 } as const;

export const ABOUT_ROBOT_PIVOTS = {
  /** Under the shoes, so squash and hops grow from the floor. */
  feet: "58% 99%",
  /** The neck, so the head leans from where a head leans. */
  neck: "59% 41%",
  /** Shoulder of the arm that holds the laptop. */
  armLeft: "50% 47%",
  /** Shoulder of the hanging arm. */
  armRight: "87% 47%",
} as const;

export const ABOUT_ROBOT_EXPRESSIONS = ["open", "half", "closed", "surprised", "thinking"] as const;
export type AboutRobotExpression = (typeof ABOUT_ROBOT_EXPRESSIONS)[number];
