import * as React from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { TODAY_LESSONS } from "@/lib/mockData";
import { cx } from "@/lib/cx";

function StatPill({
  label,
  value,
  tone = "plain",
}: {
  label: string;
  value: string;
  tone?: "plain" | "brand";
}) {
  return (
    <div
      className={cx(
        "rounded-xl px-3 py-2.5",
        tone === "brand"
          ? "bg-brand-600 text-white"
          : "bg-paper text-ink-900 hairline"
      )}
    >
      <div className="font-display text-[17px] font-extrabold leading-none tracking-[-0.02em]">
        {value}
      </div>
      <div
        className={cx(
          "mt-1 text-[11px] font-medium leading-none",
          tone === "brand" ? "text-brand-100" : "text-ink-400"
        )}
      >
        {label}
      </div>
    </div>
  );
}

export function HeroDashboard() {
  return (
    <div className="relative">
      {/* Glow behind the app window */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_60%_20%,rgba(23,128,95,.18),transparent_70%)] blur-2xl"
      />

      <div className="relative rounded-[22px] bg-white p-2.5 shadow-lift hairline">
        {/* App chrome */}
        <div className="flex items-center gap-2 px-2 pb-2.5 pt-1">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-100" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-100" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-100" />
          </span>
          <div className="ml-2 flex h-6 flex-1 items-center gap-1.5 rounded-md bg-paper px-2.5 text-[10.5px] font-medium text-ink-400">
            <Icon name="lock" className="h-3 w-3" strokeWidth={1.8} />
            app.driveschoolaccelerator.com
          </div>
        </div>

        <div className="overflow-hidden rounded-[16px] bg-white ring-1 ring-inset ring-ink-900/[0.07]">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-ink-900/[0.07] px-4 py-3.5">
            <div>
              <p className="font-display text-[15px] font-bold tracking-[-0.02em] text-ink-900">
                Good morning, Alex
              </p>
              <p className="text-[11.5px] text-ink-400">
                Tuesday · 4 lessons scheduled
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-paper text-ink-500">
                <Icon name="bell" className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-clay-500 ring-2 ring-white" />
              </span>
              <Avatar
                initials="AM"
                name="Alex Morgan"
                className="h-8 w-8 text-[11px]"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-2 px-4 py-3.5">
            <StatPill label="Lessons" value="4" tone="brand" />
            <StatPill label="Expected" value="£240" />
            <StatPill label="Open slot" value="1" />
            <StatPill label="Requests" value="2" />
          </div>

          {/* Today list */}
          <div className="px-4 pb-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-400">
                Today
              </p>
              <span className="text-[11px] font-medium text-brand-600">
                View calendar
              </span>
            </div>

            <ul className="space-y-1.5">
              {TODAY_LESSONS.slice(0, 4).map((l) => (
                <li
                  key={l.id}
                  className={cx(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5",
                    l.status === "available"
                      ? "border border-dashed border-brand-300 bg-brand-50/70"
                      : "bg-paper"
                  )}
                >
                  <span className="w-11 shrink-0 font-display text-[12.5px] font-bold tabular-nums text-ink-700">
                    {l.time}
                  </span>
                  {l.learner ? (
                    <Avatar
                      initials={l.initials ?? ""}
                      name={l.learner}
                      className="h-7 w-7 text-[10px]"
                      ring={false}
                    />
                  ) : (
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-dashed border-brand-300 text-brand-500">
                      <Icon name="spark" className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-semibold text-ink-900">
                      {l.learner ?? "Available"}
                    </span>
                    <span className="block truncate text-[11px] text-ink-400">
                      {l.type} · {l.duration}
                    </span>
                  </span>
                  <span className="shrink-0 text-[12px] font-semibold tabular-nums text-ink-500">
                    {l.amount ?? "—"}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-2.5 text-center text-[11px] font-medium text-ink-300">
              + 1 more lesson today · 17:30 intensive block
            </p>
          </div>
        </div>
      </div>

      {/* Floating: new learner request */}
      <div className="pointer-events-none absolute -bottom-12 -left-6 hidden w-[236px] rounded-2xl bg-white p-3 shadow-float hairline sm:block lg:-left-16">
        <div className="flex items-start gap-2.5">
          <Avatar
            initials="ET"
            name="Ellis Turner"
            className="h-8 w-8 text-[11px]"
            ring={false}
          />
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-ink-900">
              New learner request
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-ink-400">
              Ellis T. · First lesson · Chorlton
            </p>
          </div>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          <span className="flex-1 rounded-lg bg-brand-600 py-1.5 text-center text-[11px] font-semibold text-white">
            Accept
          </span>
          <span className="flex-1 rounded-lg bg-paper py-1.5 text-center text-[11px] font-semibold text-ink-500">
            Decline
          </span>
        </div>
      </div>

      {/* Floating: cancellation */}
      <div className="pointer-events-none absolute -right-6 -top-14 hidden w-[228px] rounded-2xl bg-ink-900 p-3 shadow-lift sm:block lg:-right-14">
        <div className="flex items-center gap-2">
          <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-clay-500/20 text-clay-300">
            <Icon name="refresh" className="h-3.5 w-3.5" />
            <span className="absolute inset-0 rounded-lg bg-clay-500/30 animate-pulse-ring" />
          </span>
          <p className="font-display text-[12px] font-bold text-white">
            Cancellation
          </p>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-ink-300">
          Sarah cancelled today&rsquo;s 16:00 lesson.
        </p>
        <div className="mt-2.5 rounded-lg bg-signal-300 py-1.5 text-center text-[11px] font-bold text-ink-900">
          Make slot available
        </div>
      </div>
    </div>
  );
}
