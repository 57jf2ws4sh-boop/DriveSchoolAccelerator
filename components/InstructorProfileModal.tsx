"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/dashboard/panels";
import { cx } from "@/lib/cx";
import type { Instructor } from "@/lib/mockData";

export function InstructorProfileModal({
  instructor,
  onClose,
}: {
  instructor: Instructor | null;
  onClose: () => void;
}) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [booked, setBooked] = React.useState<string | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!instructor) return;
    setBooked(null);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>("button")?.focus(),
      40
    );

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [instructor, onClose]);

  if (!instructor || !mounted) return null;
  const i = instructor;

  // Rendered into <body> so the dialog escapes each section's stacking context.
  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-title"
    >
      <div
        className="absolute inset-0 bg-ink-950/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="animate-pop-in relative flex max-h-[92vh] w-full max-w-[860px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden bg-ink-900 px-5 pb-5 pt-6 text-white sm:px-7">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(40rem 20rem at 15% -30%, rgba(23,128,95,.55), transparent 60%), radial-gradient(30rem 18rem at 90% 0%, rgba(194,234,85,.16), transparent 60%)",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructor profile"
            className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            <Icon name="close" className="h-4 w-4" strokeWidth={2} />
          </button>

          <div className="relative flex flex-wrap items-center gap-4">
            <Avatar
              initials={i.initials}
              name={i.name}
              className="h-16 w-16 text-[19px]"
            />
            <div className="min-w-0">
              <h3
                id="profile-title"
                className="font-display text-[22px] font-extrabold tracking-[-0.03em] sm:text-[26px]"
              >
                {i.name}
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-200">
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={i.rating} className="h-3.5 w-3.5" />
                  <span className="font-semibold text-white">
                    {i.rating.toFixed(1)}
                  </span>
                  <span>({i.reviews} reviews)</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon name="pin" className="h-3.5 w-3.5" /> {i.location}
                </span>
                <span>{i.years} years teaching</span>
                <span>{i.lessons} completed lessons</span>
              </div>
            </div>
          </div>

          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {i.badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] font-medium text-ink-100 ring-1 ring-inset ring-white/10"
              >
                <Icon name="shield" className="h-3.5 w-3.5 text-signal-300" />
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div>
              <h4 className="font-display text-[13.5px] font-bold text-ink-900">
                About {i.name.split(" ")[0]}
              </h4>
              <p className="mt-2 text-[14px] leading-[1.7] text-ink-500">
                {i.about}
              </p>

              <dl className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {[
                  { label: "Vehicle", value: i.vehicle, icon: "car" as const },
                  {
                    label: "Transmission",
                    value: i.transmissions.join(" · "),
                    icon: "wheel" as const,
                  },
                  {
                    label: "Areas covered",
                    value: i.areas.join(", "),
                    icon: "pin" as const,
                  },
                  {
                    label: "Next available",
                    value: i.nextAvailable,
                    icon: "clock" as const,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl bg-paper p-3 ring-1 ring-inset ring-ink-900/[0.06]"
                  >
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-400">
                      <Icon name={row.icon} className="h-3.5 w-3.5" />
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-[13px] font-medium leading-snug text-ink-800">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <h4 className="mt-7 font-display text-[13.5px] font-bold text-ink-900">
                Availability preview
              </h4>
              <div className="mt-2.5 space-y-2">
                {i.slots.map((s) => (
                  <div key={s.day} className="flex items-center gap-3">
                    <span className="w-12 shrink-0 text-[12px] font-bold text-ink-500">
                      {s.day}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {s.times.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setBooked(`${s.day} ${t}`)}
                          className={cx(
                            "rounded-lg px-2.5 py-1.5 text-[12px] font-semibold tabular-nums transition duration-200",
                            booked === `${s.day} ${t}`
                              ? "bg-brand-600 text-white"
                              : "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 hover:-translate-y-px hover:bg-brand-100 active:translate-y-0"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <h4 className="mt-7 font-display text-[13.5px] font-bold text-ink-900">
                Recent reviews
              </h4>
              <ul className="mt-2.5 space-y-2">
                {i.reviewList.map((r) => (
                  <li
                    key={r.id}
                    className="rounded-xl p-3.5 ring-1 ring-inset ring-ink-900/[0.07]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-ink-900">
                        {r.author}
                      </span>
                      <span className="flex items-center gap-2">
                        <Stars rating={r.rating} className="h-3 w-3" />
                        <span className="text-[11px] text-ink-300">
                          {r.when}
                        </span>
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-500">
                      “{r.body}”
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Packages / booking rail */}
            <div>
              <div className="rounded-2xl bg-paper p-4 ring-1 ring-inset ring-ink-900/[0.07]">
                <h4 className="font-display text-[13.5px] font-bold text-ink-900">
                  Lesson packages
                </h4>
                <ul className="mt-3 space-y-2">
                  {i.packages.map((p) => (
                    <li
                      key={p.id}
                      className={cx(
                        "flex items-center justify-between gap-3 rounded-xl bg-white p-3.5 transition-transform duration-200 hover:-translate-y-0.5",
                        p.highlight
                          ? "ring-2 ring-brand-500"
                          : "ring-1 ring-inset ring-ink-900/[0.07]"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-bold text-ink-900">
                          {p.name}
                        </p>
                        <p className="truncate text-[11.5px] text-ink-400">
                          {p.meta}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-display text-[15px] font-extrabold tabular-nums text-ink-900">
                          {p.price}
                        </p>
                        {p.note ? (
                          <p className="text-[10.5px] font-bold text-brand-600">
                            {p.note}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>

                <Button
                  className="mt-4 w-full"
                  size="lg"
                  onClick={() => setBooked(booked ?? i.slots[0].day + " " + i.slots[0].times[0])}
                >
                  Book Lesson
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Button>

                <p aria-live="polite" className="mt-2.5 min-h-[18px] text-center text-[11.5px] text-ink-400">
                  {booked
                    ? `Demo only — ${booked} selected with ${i.name}.`
                    : "Prototype: no real booking is created."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
