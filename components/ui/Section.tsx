import * as React from "react";
import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";

export function Section({
  id,
  children,
  className,
  tone = "paper",
  labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "paper" | "white" | "dark" | "none";
  labelledBy?: string;
}) {
  const tones = {
    paper: "bg-paper text-ink-900",
    white: "bg-white text-ink-900",
    dark: "field-dark grain text-white",
    none: "",
  } as const;

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        "relative isolate overflow-hidden scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:py-32",
        tones[tone],
        className
      )}
    >
      <div className="relative mx-auto w-full max-w-[1180px]">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  icon,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em]",
        tone === "light"
          ? "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"
          : "bg-white/[0.07] text-signal-200 ring-1 ring-inset ring-white/10"
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
  className,
  id,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <Reveal
      className={cx(
        align === "center" ? "mx-auto text-center" : "",
        "max-w-[680px]",
        className
      )}
    >
      {eyebrow ? (
        <div className="mb-5">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2
        id={id}
        className={cx(
          "text-balance text-[30px] leading-[1.08] sm:text-[38px] md:text-[44px]",
          tone === "dark" ? "text-white" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={cx(
            "mt-5 text-[16.5px] md:text-[17.5px]",
            tone === "dark" ? "text-ink-200" : "text-ink-500"
          )}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}
