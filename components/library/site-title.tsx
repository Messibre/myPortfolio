"use client";

import { usePathname } from "next/navigation";

/** The name is the page heading on the shelf; on a book page the book title takes the h1. */
export function SiteTitle({ name, className }: { name: string; className: string }) {
  const pathname = usePathname();
  return pathname === "/" ? (
    <h1 className={className}>{name}</h1>
  ) : (
    <p className={className}>{name}</p>
  );
}
