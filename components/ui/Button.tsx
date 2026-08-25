"use client";

import * as React from "react";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "signal";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-xl font-display font-semibold " +
  "transition duration-200 ease-[cubic-bezier(0.22,1.14,0.36,1)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_1px_1px_rgba(4,42,33,.3),0_6px_14px_-6px_rgba(4,42,33,.55)] " +
    "hover:bg-brand-500 hover:-translate-y-px hover:shadow-[0_2px_2px_rgba(4,42,33,.28),0_14px_26px_-10px_rgba(4,42,33,.6)] " +
    "active:translate-y-0 active:bg-brand-700 focus-visible:outline-brand-600",
  secondary:
    "bg-white text-ink-900 hairline shadow-raise hover:-translate-y-px hover:border-ink-200 hover:shadow-float " +
    "active:translate-y-0 active:bg-paper-dim focus-visible:outline-ink-700",
  ghost:
    "text-ink-700 hover:bg-ink-900/[0.05] active:bg-ink-900/[0.09] focus-visible:outline-ink-700",
  onDark:
    "bg-white/10 text-white hairline-dark backdrop-blur-sm hover:bg-white/[0.16] hover:-translate-y-px " +
    "active:translate-y-0 active:bg-white/[0.12] focus-visible:outline-signal-300",
  signal:
    "bg-signal-300 text-ink-900 shadow-[0_1px_1px_rgba(6,13,11,.2),0_10px_22px_-10px_rgba(168,212,49,.75)] " +
    "hover:bg-signal-200 hover:-translate-y-px active:translate-y-0 active:bg-signal-400 focus-visible:outline-signal-400",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-[14.5px]",
  lg: "h-[52px] px-7 text-[15.5px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cx(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cx(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </a>
  );
}
