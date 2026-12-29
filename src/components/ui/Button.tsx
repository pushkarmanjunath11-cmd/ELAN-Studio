import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "light";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 font-sans text-xs uppercase tracking-[0.28em] px-9 py-4 min-h-[52px] transition-colors duration-500 select-none overflow-hidden";

const variants: Record<Variant, string> = {
  // Espresso fill with a champagne wash that slides up on hover.
  primary:
    "bg-espresso text-ivory hover:text-espresso before:absolute before:inset-0 before:-z-0 before:translate-y-full before:bg-champagne before:transition-transform before:duration-500 hover:before:translate-y-0",
  // Hairline outline that fills on hover.
  outline:
    "border border-espresso/40 text-espresso hover:text-ivory before:absolute before:inset-0 before:-z-0 before:translate-y-full before:bg-espresso before:transition-transform before:duration-500 hover:before:translate-y-0",
  // Light outline for use on dark imagery.
  light:
    "border border-ivory/50 text-ivory hover:text-espresso before:absolute before:inset-0 before:-z-0 before:translate-y-full before:bg-ivory before:transition-transform before:duration-500 hover:before:translate-y-0",
  ghost:
    "text-espresso hover:text-champagne-deep px-0 tracking-[0.28em] min-h-0 py-1",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: CommonProps & { href: string }) {
  const external = href.startsWith("http");
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = <span className="relative z-10">{children}</span>;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
}: CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
