import Image from "next/image";
import { cn } from "@/lib/cn";
import type { MediaCardProps } from "@/types";
import { AppLink } from "./AppLink";
import { Card } from "./Card";
import { Icon } from "./Icon";
import { arrowNudge } from "./button-variants";

/**
 * Image, title and description card shared by projects and blog posts. When it has
 * an `href` the whole card is clickable through the title link.
 */
export function MediaCard({
  title,
  eyebrow,
  description,
  highlights,
  image,
  href,
  actionLabel,
  footer,
  featured = false,
}: MediaCardProps) {
  return (
    <Card
      as="article"
      className={cn(
        "group flex h-full flex-col gap-4 p-6 transition-colors duration-200 ease-smooth",
        href && "hover:border-blue/50",
        featured && "lg:flex-row lg:gap-8",
      )}
    >
      <div
        className={cn(
          "relative aspect-[3/2] overflow-hidden rounded-xl",
          featured && "lg:aspect-[16/9] lg:w-1/2 lg:shrink-0 lg:self-center",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={featured ? "(min-width: 1024px) 700px, 90vw" : "(min-width: 1024px) 600px, (min-width: 640px) 45vw, 90vw"}
          style={image.position ? { objectPosition: image.position } : undefined}
          className="object-cover"
        />
      </div>

      <div className={cn("flex flex-1 flex-col gap-4", featured && "lg:justify-center lg:gap-5")}>
        <div className="flex flex-col gap-1.5">
          {eyebrow ? <p className="text-detail text-muted">{eyebrow}</p> : null}
          <h3 className={cn("text-title font-semibold text-foreground", featured && "lg:text-3xl")}>
            {href ? (
              <AppLink
                href={href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-card"
              >
                {title}
              </AppLink>
            ) : (
              title
            )}
          </h3>
          <p className={cn("text-detail text-muted", featured ? "lg:line-clamp-none lg:text-lg" : "line-clamp-3")}>
            {description}
          </p>
          {highlights?.length ? (
            <ul className="mt-2 flex flex-col gap-2 text-sm text-foreground/75 lg:text-base">
              {highlights.map((point) => (
                <li key={point} className="flex gap-2">
                  <Icon name="check" className="mt-1 size-4 text-blue" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {footer || href ? (
          <div className={cn("flex flex-col items-start gap-4", !featured && "mt-auto")}>
            {footer}
            {href ? (
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue transition-colors duration-200 ease-smooth group-hover:text-blue-hover"
              >
                {actionLabel}
                <Icon name="arrowRight" className={arrowNudge.right} />
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
