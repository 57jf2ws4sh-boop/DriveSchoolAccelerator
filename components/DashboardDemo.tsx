"use client";

import * as React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { AppShell, type TabId } from "@/components/dashboard/AppShell";
import {
  DashboardPanel,
  type SlotStage,
} from "@/components/dashboard/DashboardPanel";
import {
  CalendarPanel,
  EarningsPanel,
  LearnersPanel,
  MessagesPanel,
  PackagesPanel,
  ReviewsPanel,
  SettingsPanel,
} from "@/components/dashboard/panels";
import { TODAY_LESSONS, type Lesson } from "@/lib/mockData";

const CANCELLED_ID = "l4";

function lessonsForStage(stage: SlotStage): Lesson[] {
  return TODAY_LESSONS.map((l) => {
    if (l.id !== CANCELLED_ID) return l;
    if (stage === "cancelled")
      return {
        ...l,
        status: "cancelled",
        type: "Cancelled by learner",
        amount: "—",
      };
    if (stage === "released")
      return {
        ...l,
        learner: null,
        initials: null,
        status: "released",
        type: "Offered to 12 learners nearby",
        amount: "—",
      };
    return {
      ...l,
      learner: "Ellis Turner",
      initials: "ET",
      status: "rebooked",
      type: "First lesson · paid online",
      amount: "£35",
    };
  });
}

export function DashboardDemo() {
  const [tab, setTab] = React.useState<TabId>("dashboard");
  const [stage, setStage] = React.useState<SlotStage>("cancelled");
  const [toast, setToast] = React.useState(false);
  const timers = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  const release = () => {
    clearTimers();
    setStage("released");
    setToast(false);
    timers.current.push(
      window.setTimeout(() => {
        setStage("booked");
        setToast(true);
      }, 2400),
      window.setTimeout(() => setToast(false), 8400)
    );
  };

  const reset = () => {
    clearTimers();
    setStage("cancelled");
    setToast(false);
  };

  const lessons = lessonsForStage(stage);

  return (
    <section
      id="for-instructors"
      aria-labelledby="dashboard-heading"
      className="field-dark grain relative isolate scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto w-full max-w-[1180px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-[640px]">
            <div className="mb-5">
              <Eyebrow tone="dark">Instructor dashboard</Eyebrow>
            </div>
            <h2
              id="dashboard-heading"
              className="text-balance text-[30px] leading-[1.08] text-white sm:text-[38px] md:text-[44px]"
            >
              Your whole week, on one screen.
            </h2>
            <p className="mt-5 text-[16.5px] text-ink-200 md:text-[17.5px]">
              This is a live prototype of the instructor dashboard. Try it:
              Sarah has cancelled today&rsquo;s 16:00 lesson — offer the slot to
              learners nearby and watch it refill.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="signal"
                onClick={() => {
                  setTab("dashboard");
                  release();
                }}
              >
                <Icon name="play" filled className="h-3 w-3" />
                Run the cancellation demo
              </Button>
              <Button variant="onDark" onClick={reset}>
                <Icon name="refresh" className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="relative mt-12">
          <AppShell
            tab={tab}
            onTabChange={setTab}
            toolbar={
              <span className="hidden items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Demo data
              </span>
            }
          >
            {tab === "dashboard" && (
              <DashboardPanel
                stage={stage}
                onRelease={release}
                lessons={lessons}
              />
            )}
            {tab === "calendar" && <CalendarPanel />}
            {tab === "learners" && <LearnersPanel />}
            {tab === "messages" && <MessagesPanel />}
            {tab === "packages" && <PackagesPanel />}
            {tab === "reviews" && <ReviewsPanel />}
            {tab === "earnings" && <EarningsPanel />}
            {tab === "settings" && <SettingsPanel />}
          </AppShell>

          {/* Toast */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4"
          >
            {toast ? (
              <div className="animate-pop-in flex items-center gap-3 rounded-xl bg-ink-950/95 px-4 py-3 text-white shadow-lift ring-1 ring-white/10 backdrop-blur">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-signal-300 text-ink-900">
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">
                    16:00 slot refilled
                  </p>
                  <p className="text-[11.5px] text-ink-300">
                    Ellis Turner booked and paid online · £35 recovered
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-6 text-center text-[12px] text-ink-400">
            Interactive prototype · all learners, lessons and figures shown are
            fictional
          </p>
        </Reveal>
      </div>
    </section>
  );
}
