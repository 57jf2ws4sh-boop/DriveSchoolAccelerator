"use client";

import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

const FLOW: { title: string; body: string; icon: IconName }[] = [
  {
    title: "A learner cancels",
    body: "Sarah can’t make today’s 16:00 lesson.",
    icon: "chat",
  },
  {
    title: "The 16:00 slot becomes available",
    body: "One tap releases it back into your availability.",
    icon: "clock",
  },
  {
    title: "Suitable learners nearby are notified",
    body: "Learners who match your area and transmission see it.",
    icon: "bell",
  },
  {
    title: "A learner books the slot",
    body: "They confirm and pay through the platform.",
    icon: "card",
  },
  {
    title: "You recover income you’d have lost",
    body: "The gap in your day is filled without a single message.",
    icon: "chart",
  },
];

export function CancellationFlow() {
  const [booked, setBooked] = React.useState(false);

  return (
    <Section id="cancellations" tone="paper" labelledBy="cancel-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="cancel-heading"
            eyebrow="Empty slots"
            title="Turn cancellations into opportunities."
            lede="Last-minute cancellations happen. Instead of losing the slot completely, Drive School Accelerator can make that availability visible to suitable learners nearby."
          />

          <ol className="mt-9 space-y-1">
            {FLOW.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} as="li">
                <div className="group flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-raise ring-1 ring-inset ring-ink-900/[0.07] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] group-hover:-translate-y-0.5">
                      <Icon name={f.icon} className="h-[18px] w-[18px]" />
                    </span>
                    {i < FLOW.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="my-1 w-px flex-1 bg-gradient-to-b from-ink-200 to-transparent"
                      />
                    ) : null}
                  </div>
                  <div className="pb-5">
                    <h3 className="text-[15.5px] font-bold text-ink-900">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-500">
                      {f.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Learner-side notification */}
        <Reveal delay={100}>
          <div className="relative mx-auto w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(65%_55%_at_50%_30%,rgba(23,128,95,.16),transparent_70%)] blur-2xl"
            />

            {/* Phone frame */}
            <div className="rounded-[36px] bg-ink-900 p-2.5 shadow-lift">
              <div className="relative overflow-hidden rounded-[28px] bg-paper">
                <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[11px] font-semibold text-ink-500">
                  <span className="tabular-nums">15:32</span>
                  <span
                    aria-hidden="true"
                    className="h-4 w-16 rounded-full bg-ink-900"
                  />
                  <span className="tabular-nums">72%</span>
                </div>

                <div className="px-3 pb-5 pt-2">
                  <div className="rounded-2xl bg-white p-4 shadow-float ring-1 ring-inset ring-ink-900/[0.06]">
                    <div className="flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-600 text-white">
                        <Icon name="car" className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
                        Drive School Accelerator
                      </span>
                    </div>

                    <p className="mt-3 text-[14.5px] font-bold leading-snug text-ink-900">
                      🚗 A lesson slot has just become available near you
                    </p>

                    <div className="mt-3 flex items-center gap-3 rounded-xl bg-paper p-3">
                      <Avatar
                        initials="AM"
                        name="Alex Morgan"
                        className="h-10 w-10 text-[13px]"
                        ring={false}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-ink-900">
                          Alex Morgan
                        </p>
                        <p className="text-[11.5px] text-ink-400">
                          Today at 16:00 · Chorlton
                        </p>
                      </div>
                      <span className="font-display text-[15px] font-extrabold tabular-nums text-ink-900">
                        £35
                      </span>
                    </div>

                    <Button
                      className={cx("mt-3.5 w-full", booked && "!bg-brand-700")}
                      onClick={() => setBooked((v) => !v)}
                      aria-pressed={booked}
                    >
                      {booked ? (
                        <>
                          <Icon
                            name="check"
                            className="h-4 w-4"
                            strokeWidth={2.6}
                          />
                          Slot booked
                        </>
                      ) : (
                        "Book This Slot"
                      )}
                    </Button>

                    <p
                      aria-live="polite"
                      className="mt-2 text-center text-[11px] text-ink-400"
                    >
                      {booked
                        ? "Demo only — Alex’s 16:00 slot is filled."
                        : "Only shown to learners who match the lesson."}
                    </p>
                  </div>

                  <div
                    className={cx(
                      "mt-2.5 rounded-2xl bg-white/70 p-3 text-[11.5px] text-ink-400 ring-1 ring-inset ring-ink-900/[0.05] transition-opacity duration-300",
                      booked ? "opacity-40" : "opacity-100"
                    )}
                  >
                    Earlier · Your lesson with Alex Morgan on Thursday at 09:00
                    is confirmed.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
