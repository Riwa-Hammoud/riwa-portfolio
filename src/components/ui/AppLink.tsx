import Link from "next/link";
import type { AppLinkProps } from "@/types";

const HTTP_URL = /^https?:\/\//i;
const FILE_PATH = /\.[a-z0-9]{2,5}$/i;

/** Only absolute app paths without a file extension go through the Next.js router. */
function isRouterPath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//") && !FILE_PATH.test(href);
}

/**
 * One place that decides how a link is rendered: router links for pages,
 * plain anchors for hashes, mail, phone and files, and safe new-tab links for
 * external sites.
 */
export function AppLink({ href, children, ...props }: AppLinkProps) {
  if (isRouterPath(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const externalProps = HTTP_URL.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a href={href} {...externalProps} {...props}>
      {children}
    </a>
  );
}
