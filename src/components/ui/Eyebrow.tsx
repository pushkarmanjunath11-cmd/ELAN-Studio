import type { ReactNode } from "react";

/**
 * Small all-caps label with a leading champagne rule — the editorial
 * section marker used throughout the site.
 */
export function Eyebrow({
  children,
  className = "",
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  const color = tone === "light" ? "text-ivory/70" : "text-muted";
  const rule = tone === "light" ? "bg-ivory/50" : "bg-champagne-deep";
  return (
    <span className={`inline-flex items-center gap-4 eyebrow ${color} ${className}`}>
      <span className={`h-px w-8 ${rule}`} />
      {children}
    </span>
  );
}
