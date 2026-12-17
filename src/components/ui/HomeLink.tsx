"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import type { HomeLinkProps } from "@/types";

/**
 * The logo link. From any page it goes to the home page, and on the home page
 * it scrolls back to the top and drops any section hash from the address.
 */
export function HomeLink({ children, onClick, ...props }: HomeLinkProps) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || pathname !== "/") return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

    event.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  return (
    <Link href="/" onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
