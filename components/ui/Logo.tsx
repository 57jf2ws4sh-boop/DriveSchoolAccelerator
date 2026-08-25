import * as React from "react";
import { cx } from "@/lib/cx";

/** Speedometer dial + accelerating needle — drawn, not imported. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={cx(
        "relative inline-grid place-items-center rounded-[11px] bg-brand-600 text-white",
        "shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_2px_6px_-2px_rgba(4,42,33,.55)]",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 rounded-[11px] bg-[radial-gradient(120%_100%_at_20%_0%,rgba(194,234,85,.42),transparent_58%)]" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="relative h-[62%] w-[62%]"
        aria-hidden="true"
      >
        <path
          d="M3.6 17.4a9.6 9.6 0 1 1 16.8 0"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12 15.6 17.2 8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="12" cy="16.6" r="1.9" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Wordmark({
  tone = "light",
  className,
  markClassName,
}: {
  tone?: "light" | "dark";
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cx("h-9 w-9", markClassName)} />
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            "font-display text-[15.5px] font-extrabold tracking-[-0.035em]",
            tone === "dark" ? "text-white" : "text-ink-900"
          )}
        >
          Drive School
        </span>
        <span
          className={cx(
            "font-display text-[15.5px] font-extrabold tracking-[-0.035em]",
            tone === "dark" ? "text-signal-300" : "text-brand-600"
          )}
        >
          Accelerator
        </span>
      </span>
    </span>
  );
}
