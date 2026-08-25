"use client";

import * as React from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { LEARNER_REQUESTS, TODAY_LESSONS, type Lesson } from "@/lib/mockData";

export type SlotStage = "cancelled" | "released" | "booked";

const CANCELLED_ID = "l4";

function statusStyles(status: Lesson["status"]) {
  switch (status) {
    case "available":
      return "border border-dashed border-brand-300 bg-brand-50/70";
    case "cancelled":
      return "border border-clay-300 bg-clay-100/60";
    case "released":
      return "border border-dashed border-brand-400 bg-brand-50";
    case "rebooked":
      return "border border-brand-400 bg-brand-50";
    default:
      return "bg-paper";
  }
}

function StatCard({
  value,
  label,
  tone = "plain",
  icon,
}: {
  value: string;
  label: string;
  tone?: "plain" | "dark" | "signal";
  icon: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "rounded-xl p-3.5",
        tone === "dark"
          ? "bg-ink-900 text-white"
          : tone === "signal"
            ? "bg-brand-600 text-white"
            : "bg-paper text-ink-900 ring-1 ring-inset ring-ink-900/[0.06]"
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cx(
            "grid h-7 w-7 place-items-center rounded-lg",
            tone === "plain"
              ? "bg-white text-ink-500 ring-1 ring-inset ring-ink-900/[0.06]"
              : "bg-white/12 text-white"
          )}
        >
          {icon}
        </span>
      </div>
      <div className="mt-3 font-display text-[24px] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
        {value}
      </div>
      <div
        className={cx(
          "mt-1.5 text-[12px] font-medium",
          tone === "plain" ? "text-ink-400" : "text-white/70"
        )}
      >
        {label}
      </div>
    </div>
  );
}

export function DashboardPanel({
  stage,
  onRelease,
  lessons,
}: {
  stage: SlotStage;
  onRelease: () => void;
  lessons: Lesson[];
}) {
  const [requests, setRequests] = React.useState(LEARNER_REQUESTS);
  const [accepted, setAccepted] = React.useState<string[]>([]);

  const openSlots =
    lessons.filter((l) => l.status === "available" || l.status === "released")
      .length;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <StatCard
            value="4"
            label="Lessons today"
            tone="dark"
            icon={<Icon name="calendar" className="h-4 w-4" />}
          />
          <StatCard
            value="£240"
            label="Expected today"
            tone="signal"
            icon={<Icon name="card" className="h-4 w-4" />}
          />
          <StatCard
            value={String(openSlots)}
            label={openSlots === 1 ? "Available slot" : "Available slots"}
            icon={<Icon name="clock" className="h-4 w-4" />}
          />
          <StatCard
            value={String(requests.length)}
            label="New requests"
            icon={<Icon name="users" className="h-4 w-4" />}
          />
        </div>

        <div className="mt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-400">
              Today · Tuesday 14 April
            </h3>
            <span className="text-[11.5px] font-semibold text-brand-600">
              Open calendar
            </span>
          </div>

          <ul className="space-y-2">
            {lessons.map((l) => {
              const isTarget = l.id === CANCELLED_ID;
              return (
                <li
                  key={l.id}
                  className={cx(
                    "flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)]",
                    statusStyles(l.status),
                    isTarget && stage !== "cancelled" && "animate-pop-in"
                  )}
                >
                  <span className="w-12 shrink-0 font-display text-[13px] font-bold tabular-nums text-ink-700">
                    {l.time}
                  </span>

                  {l.learner ? (
                    <Avatar
                      initials={l.initials ?? ""}
                      name={l.learner}
                      className="h-8 w-8 text-[11px]"
                      ring={false}
                    />
                  ) : (
                    <span
                      className={cx(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-dashed",
                        l.status === "released"
                          ? "border-brand-400 text-brand-600"
                          : "border-brand-300 text-brand-500"
                      )}
                    >
                      <Icon name="spark" className="h-4 w-4" />
                    </span>
                  )}

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[13.5px] font-semibold text-ink-900">
                        {l.learner ?? "Available"}
                      </span>
                      {l.status === "cancelled" ? (
                        <span className="shrink-0 rounded-md bg-clay-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-clay-600">
                          Cancelled
                        </span>
                      ) : null}
                      {l.status === "released" ? (
                        <span className="shrink-0 rounded-md bg-brand-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          Offered
                        </span>
                      ) : null}
                      {l.status === "rebooked" ? (
                        <span className="shrink-0 rounded-md bg-signal-300 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-900">
                          Rebooked
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block truncate text-[11.5px] text-ink-400">
                      {l.type} · {l.duration}
                    </span>
                  </span>

                  <span className="shrink-0 text-[12.5px] font-semibold tabular-nums text-ink-500">
                    {l.amount ?? "—"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Right rail */}
      <div className="space-y-3">
        {/* Cancellation → fill slot */}
        <div
          className={cx(
            "relative overflow-hidden rounded-xl p-4 transition-colors duration-300",
            stage === "booked"
              ? "bg-brand-600 text-white"
              : "bg-ink-900 text-white"
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-white">
              <Icon
                name={stage === "booked" ? "check" : "refresh"}
                className="h-4 w-4"
                strokeWidth={2}
              />
              {stage === "released" ? (
                <span className="absolute inset-0 rounded-lg bg-signal-300/40 animate-pulse-ring" />
              ) : null}
            </span>
            <div>
              <p className="font-display text-[13.5px] font-bold">
                {stage === "cancelled"
                  ? "Cancellation"
                  : stage === "released"
                    ? "Slot offered nearby"
                    : "Slot refilled"}
              </p>
              <p className="text-[11px] text-white/60">Today · 16:00</p>
            </div>
          </div>

          {stage === "cancelled" ? (
            <div className="animate-pop-in">
              <p className="mt-3 text-[12.5px] leading-snug text-ink-200">
                Sarah cancelled today&rsquo;s 16:00 lesson.
              </p>
              <div className="mt-3.5 rounded-lg bg-white/[0.07] p-3 hairline-dark">
                <p className="text-[12.5px] font-semibold text-white">
                  Fill this slot?
                </p>
                <p className="mt-1 text-[11.5px] leading-snug text-ink-300">
                  We can offer it to learners nearby who match your availability.
                </p>
                <Button
                  variant="signal"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={onRelease}
                >
                  Make Available
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : stage === "released" ? (
            <div className="animate-pop-in">
              <p className="mt-3 text-[12.5px] leading-snug text-ink-200">
                Your 16:00 slot is now visible to{" "}
                <span className="font-semibold text-signal-300">
                  12 learners
                </span>{" "}
                within 8 miles.
              </p>
              <div className="mt-3.5 flex items-center gap-2 rounded-lg bg-white/[0.07] px-3 py-2.5 hairline-dark">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-signal-300" />
                <p className="text-[11.5px] text-ink-200">
                  Waiting for a booking…
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-pop-in">
              <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-white/[0.12] p-3">
                <Avatar
                  initials="ET"
                  name="Ellis Turner"
                  className="h-8 w-8 text-[11px]"
                  ring={false}
                />
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold text-white">
                    Ellis Turner booked 16:00
                  </p>
                  <p className="text-[11px] text-white/70">
                    Paid online · £35 recovered
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[11.5px] leading-snug text-white/80">
                A cancellation became a booking without a single message.
              </p>
            </div>
          )}
        </div>

        {/* New learner requests */}
        <div className="rounded-xl p-4 ring-1 ring-inset ring-ink-900/[0.07]">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="font-display text-[13.5px] font-bold text-ink-900">
              New learner requests
            </h3>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
              {requests.length}
            </span>
          </div>

          {requests.length === 0 ? (
            <p className="rounded-lg bg-paper px-3 py-4 text-center text-[12.5px] text-ink-400">
              All caught up.
            </p>
          ) : (
            <ul className="space-y-2">
              {requests.map((r) => (
                <li
                  key={r.id}
                  className="rounded-lg bg-paper p-3 ring-1 ring-inset ring-ink-900/[0.05]"
                >
                  <div className="flex items-start gap-2.5">
                    <Avatar
                      initials={r.initials}
                      name={r.name}
                      className="h-8 w-8 text-[11px]"
                      ring={false}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink-900">
                        {r.name}
                      </p>
                      <p className="truncate text-[11.5px] text-ink-400">
                        {r.detail}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-ink-300">
                        {r.when}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <Button
                      size="sm"
                      className="h-8 flex-1 !text-[12px]"
                      onClick={() => {
                        setAccepted((a) => [...a, r.name]);
                        setRequests((list) =>
                          list.filter((x) => x.id !== r.id)
                        );
                      }}
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 flex-1 !text-[12px]"
                      onClick={() =>
                        setRequests((list) =>
                          list.filter((x) => x.id !== r.id)
                        )
                      }
                    >
                      Decline
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div aria-live="polite" className="sr-only">
            {accepted.length
              ? `${accepted[accepted.length - 1]} added to your calendar.`
              : ""}
          </div>

          {accepted.length ? (
            <p className="mt-2.5 flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-[11.5px] font-medium text-brand-700 animate-pop-in">
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
              {accepted[accepted.length - 1]} added to your calendar.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
