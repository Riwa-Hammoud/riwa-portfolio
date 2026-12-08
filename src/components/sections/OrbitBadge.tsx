import { cn } from "@/lib/cn";
import { getBadgeOffset, toStageUnits } from "@/lib/orbit";
import type { OrbitBadgeProps, OrbitTile, OrbitTone } from "@/types";
import { Icon } from "@/components/ui/Icon";

const TILE_CLASSES: Record<OrbitTile, string> = {
  circle: "rounded-full bg-tile",
  rounded: "rounded-xl bg-tile",
  none: "",
};

const TONE_CLASSES: Record<OrbitTone, string> = {
  brand: "",
  muted: "text-muted",
  contrast: "text-foreground",
};

/** One technology badge, positioned from the centre of its ring. */
export function OrbitBadge({ item, orbit }: OrbitBadgeProps) {
  const { x, y } = getBadgeOffset(item, orbit);
  const stageWidth = orbit.stage.width;

  return (
    <div
      className={cn(
        "absolute grid place-items-center",
        TILE_CLASSES[item.tile],
        TONE_CLASSES[item.tone],
      )}
      style={{
        left: toStageUnits(x, stageWidth),
        top: toStageUnits(y, stageWidth),
        width: toStageUnits(item.size, stageWidth),
        height: toStageUnits(item.size / (item.aspect ?? 1), stageWidth),
        translate: "-50% -50%",
        rotate: item.rotate ? `${item.rotate}deg` : undefined,
      }}
    >
      <Icon name={item.icon} className={item.tile === "none" ? "size-full" : "size-[56%]"} />
    </div>
  );
}
