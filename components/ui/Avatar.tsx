import * as React from "react";
import { cx } from "@/lib/cx";

const TINTS = [
  "from-brand-600 to-brand-400",
  "from-ink-800 to-ink-600",
  "from-brand-700 to-brand-500",
  "from-clay-600 to-clay-500",
  "from-ink-700 to-brand-500",
  "from-brand-500 to-signal-500",
];

function tintFor(seed: string) {
  let n = 0;
  for (let i = 0; i < seed.length; i++) n = (n + seed.charCodeAt(i)) % 997;
  return TINTS[n % TINTS.length];
}

export function Avatar({
  initials,
  name,
  className = "h-11 w-11 text-[14px]",
  ring = true,
}: {
  initials: string;
  name?: string;
  className?: string;
  ring?: boolean;
}) {
  return (
    <span
      role="img"
      aria-label={name ? `${name} avatar` : "Avatar"}
      className={cx(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br font-display font-bold text-white",
        tintFor(initials + (name ?? "")),
        ring && "ring-2 ring-white/70",
        "shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_2px_5px_-2px_rgba(6,13,11,.35)]",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_25%_0%,rgba(255,255,255,.35),transparent_60%)] mix-blend-soft-light" />
      <span className="relative tracking-[0.02em]">{initials}</span>
    </span>
  );
}
