import { Link } from "@tanstack/react-router";
import type { ReactNode, ButtonHTMLAttributes } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald";

const variants = {
  primary: "gradient-emerald text-primary-foreground shadow-elegant hover:opacity-90",
  outline: "border border-border/80 text-foreground hover:border-emerald hover:text-emerald",
  gold: "bg-gold text-gold-foreground hover:brightness-105",
  ghost: "text-foreground/80 hover:text-foreground",
} as const;

type Variant = keyof typeof variants;

export function CtaLink({
  to,
  children,
  variant = "primary",
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}

export function CtaButton({
  children,
  variant = "primary",
  type = "button",
  ...rest
}: { children: ReactNode; variant?: Variant } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${base} ${variants[variant]}`} {...rest}>
      {children}
    </button>
  );
}
