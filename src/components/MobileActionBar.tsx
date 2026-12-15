"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Persistent bottom action bar on mobile — two-column split between
 * Ta kontakt and Be om tilbud. "Få prisestimat" lives in the header,
 * so the bar carries the two contact routes. Hidden on `lg` and above
 * (desktop nav has its own "Be om tilbud" CTA), and on routes where it
 * would fight with the primary in-page CTA (`/kontakt`, `/prisestimat`).
 */
export default function MobileActionBar() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/kontakt") || pathname.startsWith("/prisestimat")) {
    return null;
  }
  return (
    <div
      role="navigation"
      aria-label="Handlingsmeny"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto grid max-w-[var(--page-max)] grid-cols-2">
        <Link
          href="/kontakt"
          className="group flex items-center justify-center gap-3 border-r border-line py-4 text-[0.9375rem] press text-charcoal"
        >
          Ta kontakt
          <span
            aria-hidden
            className="transition-transform duration-500 ease-swoop group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
        <Link
          href="/kontakt?type=tilbud"
          className="group flex items-center justify-center gap-3 bg-charcoal py-4 text-[0.9375rem] press text-paper"
        >
          Be om tilbud
          <span
            aria-hidden
            className="transition-transform duration-500 ease-swoop group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
