import { Fragment } from "react";
import { cn } from "@/lib/cn";
import type { FlowDiagramProps } from "@/types";
import { Icon } from "./Icon";

/**
 * A pipeline or architecture drawn from plain data. Stages stack top to bottom on a phone and
 * run left to right on desktop, so it stays readable at 390px without shrinking the text.
 */
export function FlowDiagram({ label, caption, stages }: FlowDiagramProps) {
  return (
    <figure className="flex flex-col gap-3">
      <ol
        aria-label={label}
        className="flex flex-col items-stretch gap-1 rounded-card border border-border bg-card p-4 md:flex-row md:gap-0 md:p-5"
      >
        {stages.map((stage, stageIndex) => (
          <Fragment key={stage.map((node) => node.label).join("|")}>
            <li className="flex flex-col justify-center gap-2 md:flex-1">
              {stage.map((node) => (
                <div
                  key={node.label}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-center",
                    node.highlight
                      ? "border-accent-soft/50 bg-accent-soft/10"
                      : "border-white/10 bg-white/4",
                  )}
                >
                  <p className="text-sm leading-5 font-medium text-foreground">{node.label}</p>
                  {node.detail ? <p className="mt-0.5 text-detail text-muted">{node.detail}</p> : null}
                </div>
              ))}
            </li>
            {stageIndex < stages.length - 1 ? (
              <li aria-hidden className="flex items-center justify-center py-1 text-muted md:px-2 md:py-0">
                <Icon name="arrowRight" className="size-4 rotate-90 md:rotate-0" />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
      <figcaption className="text-sm leading-6 text-muted">{caption}</figcaption>
    </figure>
  );
}
