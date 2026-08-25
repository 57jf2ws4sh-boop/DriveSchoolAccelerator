"use client";

import * as React from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

export function PanelHeading({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h3 className="font-display text-[16px] font-bold tracking-[-0.02em] text-ink-900">
          {title}
        </h3>
        {hint ? (
          <p className="mt-0.5 text-[12.5px] text-ink-400">{hint}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

/* ---------------------------------------------------------------- Calendar */

const WEEK = [
  { day: "Mon", date: "13" },
  { day: "Tue", date: "14", today: true },
  { day: "Wed", date: "15" },
  { day: "Thu", date: "16" },
  { day: "Fri", date: "17" },
];

const GRID: Record<string, { time: string; who?: string; open?: boolean }[]> = {
  Mon: [
    { time: "09:00", who: "Priya" },
    { time: "13:00", who: "Tom" },
    { time: "16:00", open: true },
  ],
  Tue: [
    { time: "09:00", who: "James" },
    { time: "11:30", who: "Michael" },
    { time: "14:00", open: true },
    { time: "16:00", who: "Sarah" },
  ],
  Wed: [
    { time: "08:30", open: true },
    { time: "10:00", who: "Ellis" },
    { time: "14:30", open: true },
  ],
  Thu: [
    { time: "09:00", who: "Nadia" },
    { time: "12:00", who: "Grace" },
    { time: "17:30", who: "Ryan" },
  ],
  Fri: [
    { time: "10:00", who: "Chloe" },
    { time: "13:30", open: true },
    { time: "18:00", open: true },
  ],
};

export function CalendarPanel() {
  return (
    <div>
      <PanelHeading
        title="This week"
        hint="Open slots are visible to learners searching in your area."
        action={
          <span className="hidden items-center gap-2 text-[12px] font-medium text-ink-400 sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-brand-600" /> Booked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-dashed border-brand-400 bg-brand-50" />{" "}
              Open
            </span>
          </span>
        }
      />
      <div className="grid grid-cols-5 gap-2">
        {WEEK.map((d) => (
          <div key={d.day} className="min-w-0">
            <div
              className={cx(
                "mb-2 rounded-lg py-1.5 text-center",
                d.today ? "bg-ink-900 text-white" : "bg-paper text-ink-500"
              )}
            >
              <div className="font-display text-[10.5px] font-bold uppercase tracking-[0.12em]">
                {d.day}
              </div>
              <div className="text-[13px] font-semibold tabular-nums">
                {d.date}
              </div>
            </div>
            <div className="space-y-1.5">
              {GRID[d.day].map((s) => (
                <div
                  key={s.time}
                  className={cx(
                    "rounded-lg px-1.5 py-2 text-center transition-transform duration-200 hover:-translate-y-0.5",
                    s.open
                      ? "border border-dashed border-brand-300 bg-brand-50 text-brand-700"
                      : "bg-brand-600 text-white"
                  )}
                >
                  <div className="text-[11px] font-bold tabular-nums">
                    {s.time}
                  </div>
                  <div className="truncate text-[10.5px] opacity-80">
                    {s.who ?? "Open"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Learners */

const LEARNERS = [
  {
    name: "Sarah Doyle",
    initials: "SD",
    plan: "10-lesson package",
    done: 6,
    total: 10,
    next: "Today 16:00",
  },
  {
    name: "James Whitaker",
    initials: "JW",
    plan: "Test preparation",
    done: 8,
    total: 8,
    next: "Test 22 April",
  },
  {
    name: "Michael Osei",
    initials: "MO",
    plan: "10-lesson package",
    done: 3,
    total: 10,
    next: "Today 11:30",
  },
  {
    name: "Nadia Brookes",
    initials: "NB",
    plan: "Intensive course",
    done: 11,
    total: 24,
    next: "Today 17:30",
  },
  {
    name: "Ellis Turner",
    initials: "ET",
    plan: "Pay as you go",
    done: 1,
    total: 1,
    next: "Wed 10:00",
  },
];

export function LearnersPanel() {
  return (
    <div>
      <PanelHeading
        title="Your learners"
        hint="Progress, packages and what's booked next — without a spreadsheet."
      />
      <ul className="divide-y divide-ink-900/[0.06] overflow-hidden rounded-xl ring-1 ring-inset ring-ink-900/[0.07]">
        {LEARNERS.map((l) => (
          <li
            key={l.name}
            className="flex items-center gap-3 px-3 py-3 transition-colors hover:bg-paper sm:px-4"
          >
            <Avatar
              initials={l.initials}
              name={l.name}
              className="h-9 w-9 text-[12px]"
              ring={false}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-semibold text-ink-900">
                {l.name}
              </p>
              <p className="truncate text-[11.5px] text-ink-400">{l.plan}</p>
            </div>
            <div className="hidden w-32 shrink-0 sm:block">
              <div className="h-1.5 overflow-hidden rounded-full bg-paper-dim">
                <div
                  className="h-full rounded-full bg-brand-500"
                  style={{ width: `${(l.done / l.total) * 100}%` }}
                />
              </div>
              <p className="mt-1 text-[10.5px] tabular-nums text-ink-400">
                {l.done} of {l.total} lessons
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-paper px-2.5 py-1.5 text-[11.5px] font-semibold text-ink-600">
              {l.next}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- Messages */

const THREADS = [
  {
    name: "Sarah Doyle",
    initials: "SD",
    preview: "So sorry — something's come up, can I move today's 16:00?",
    when: "09:12",
    unread: true,
  },
  {
    name: "Ellis Turner",
    initials: "ET",
    preview: "Great, see you Wednesday. Do I need my provisional with me?",
    when: "08:47",
    unread: true,
  },
  {
    name: "Michael Osei",
    initials: "MO",
    preview: "Thanks for the recap notes, the roundabout bit really helped.",
    when: "Yesterday",
    unread: true,
  },
  {
    name: "James Whitaker",
    initials: "JW",
    preview: "Booked my test for the 22nd 🎉",
    when: "Yesterday",
    unread: false,
  },
];

export function MessagesPanel() {
  return (
    <div>
      <PanelHeading
        title="Messages"
        hint="Lesson conversations in one thread per learner — not scattered across your phone."
      />
      <ul className="divide-y divide-ink-900/[0.06] overflow-hidden rounded-xl ring-1 ring-inset ring-ink-900/[0.07]">
        {THREADS.map((t) => (
          <li
            key={t.name}
            className={cx(
              "flex items-start gap-3 px-3 py-3.5 transition-colors hover:bg-paper sm:px-4",
              t.unread && "bg-brand-50/40"
            )}
          >
            <Avatar
              initials={t.initials}
              name={t.name}
              className="h-9 w-9 text-[12px]"
              ring={false}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-[13.5px] font-semibold text-ink-900">
                  {t.name}
                </p>
                {t.unread ? (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                ) : null}
              </div>
              <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-ink-400">
                {t.preview}
              </p>
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-ink-300">
              {t.when}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- Packages */

const PACKS = [
  {
    name: "First Lesson",
    price: "£35",
    meta: "60 minutes",
    sold: 14,
    live: true,
  },
  {
    name: "10 Lesson Package",
    price: "£330",
    meta: "10 × 60 minutes · save £20",
    sold: 9,
    live: true,
  },
  {
    name: "Intensive Course",
    price: "From £850",
    meta: "20 hours over 2 weeks",
    sold: 3,
    live: true,
  },
  {
    name: "Test Preparation",
    price: "£75",
    meta: "2 hours + mock test",
    sold: 6,
    live: false,
  },
];

export function PackagesPanel() {
  const [live, setLive] = React.useState(() => PACKS.map((p) => p.live));

  return (
    <div>
      <PanelHeading
        title="Lesson packages"
        hint="You set the prices. Turn a package on or off whenever you like."
      />
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {PACKS.map((p, i) => (
          <li
            key={p.name}
            className="rounded-xl p-4 ring-1 ring-inset ring-ink-900/[0.07] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-raise"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-bold text-ink-900">{p.name}</p>
                <p className="mt-0.5 text-[12px] text-ink-400">{p.meta}</p>
              </div>
              <span className="font-display text-[16px] font-extrabold tabular-nums text-ink-900">
                {p.price}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11.5px] text-ink-400">
                {p.sold} sold in the last 90 days
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={live[i]}
                aria-label={`${live[i] ? "Hide" : "Show"} ${p.name} on your profile`}
                onClick={() =>
                  setLive((prev) =>
                    prev.map((v, idx) => (idx === i ? !v : v))
                  )
                }
                className={cx(
                  "relative h-6 w-11 rounded-full transition-colors duration-200",
                  live[i] ? "bg-brand-600" : "bg-ink-200"
                )}
              >
                <span
                  className={cx(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-[cubic-bezier(0.22,1.14,0.36,1)]",
                    live[i] ? "translate-x-[22px]" : "translate-x-0.5"
                  )}
                />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------------- Reviews */

const REVIEWS = [
  {
    name: "Priya S.",
    initials: "PS",
    rating: 5,
    when: "2 weeks ago",
    body: "I was terrified of roundabouts. Alex broke them down step by step and never made me feel rushed. Passed first time.",
  },
  {
    name: "Tom H.",
    initials: "TH",
    rating: 5,
    when: "1 month ago",
    body: "Really clear feedback after every lesson and always on time. The recap notes were genuinely useful.",
  },
  {
    name: "Grace W.",
    initials: "GW",
    rating: 4,
    when: "2 months ago",
    body: "Great instructor. Only marking four stars because evening slots were hard to get — worth the wait though.",
  },
];

export function Stars({
  rating,
  className = "h-3.5 w-3.5",
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon
          key={n}
          name="star"
          filled
          className={cx(
            className,
            n <= Math.round(rating) ? "text-amber-soft" : "text-ink-200"
          )}
        />
      ))}
    </span>
  );
}

export function ReviewsPanel() {
  return (
    <div>
      <PanelHeading
        title="Reviews"
        hint="Reviews come from completed bookings and appear on your public profile."
        action={
          <div className="text-right">
            <div className="font-display text-[20px] font-extrabold leading-none text-ink-900">
              4.9
            </div>
            <div className="mt-1 text-[11px] text-ink-400">68 reviews</div>
          </div>
        }
      />
      <ul className="space-y-2.5">
        {REVIEWS.map((r) => (
          <li
            key={r.name}
            className="rounded-xl p-4 ring-1 ring-inset ring-ink-900/[0.07]"
          >
            <div className="flex items-center gap-2.5">
              <Avatar
                initials={r.initials}
                name={r.name}
                className="h-8 w-8 text-[11px]"
                ring={false}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-semibold text-ink-900">
                  {r.name}
                </p>
                <p className="text-[11px] text-ink-400">{r.when}</p>
              </div>
              <Stars rating={r.rating} />
            </div>
            <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-500">
              “{r.body}”
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- Earnings */

const DAYS = [
  { d: "Mon", v: 175 },
  { d: "Tue", v: 240 },
  { d: "Wed", v: 140 },
  { d: "Thu", v: 210 },
  { d: "Fri", v: 265 },
  { d: "Sat", v: 190 },
  { d: "Sun", v: 70 },
];

export function EarningsPanel() {
  const max = Math.max(...DAYS.map((d) => d.v));
  return (
    <div>
      <PanelHeading
        title="Earnings"
        hint="Illustrative demo data for a single fictional instructor week."
      />
      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          ["This week", "£1,290"],
          ["Paid online", "£980"],
          ["Awaiting payment", "£310"],
        ].map(([label, value], i) => (
          <div
            key={label}
            className={cx(
              "rounded-xl p-4",
              i === 0
                ? "bg-ink-900 text-white"
                : "bg-paper text-ink-900 ring-1 ring-inset ring-ink-900/[0.06]"
            )}
          >
            <div className="font-display text-[22px] font-extrabold tabular-nums leading-none tracking-[-0.02em]">
              {value}
            </div>
            <div
              className={cx(
                "mt-1.5 text-[11.5px]",
                i === 0 ? "text-ink-300" : "text-ink-400"
              )}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl p-4 ring-1 ring-inset ring-ink-900/[0.07]">
        <div className="flex h-40 items-end gap-2 sm:gap-3">
          {DAYS.map((d) => (
            <div key={d.d} className="flex min-w-0 flex-1 flex-col items-center">
              <span className="mb-1.5 text-[10.5px] font-semibold tabular-nums text-ink-400">
                £{d.v}
              </span>
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-brand-700 to-brand-500 transition-[height] duration-500 ease-[cubic-bezier(0.22,1.14,0.36,1)]"
                style={{ height: `${(d.v / max) * 100}%` }}
              />
              <span className="mt-1.5 text-[10.5px] text-ink-400">{d.d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Settings */

export function SettingsPanel() {
  return (
    <div>
      <PanelHeading
        title="Settings"
        hint="A preview of the instructor profile settings. Nothing here is saved in this demo."
      />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {[
          { label: "Display name", value: "Alex Morgan" },
          { label: "Base town", value: "Manchester" },
          { label: "Hourly rate", value: "£35" },
          { label: "Vehicle", value: "Volkswagen Polo (2022)" },
        ].map((f) => (
          <label key={f.label} className="block">
            <span className="mb-1.5 block text-[12px] font-semibold text-ink-500">
              {f.label}
            </span>
            <input
              defaultValue={f.value}
              className="h-10 w-full rounded-lg bg-paper px-3 text-[13.5px] font-medium text-ink-900 ring-1 ring-inset ring-ink-900/[0.07] transition focus:bg-white focus:ring-brand-400"
            />
          </label>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {[
          ["Automatic lesson reminders", "24 hours and 2 hours before"],
          ["Offer cancelled slots to nearby learners", "Within 8 miles"],
          ["Accept online payments", "Card and Apple Pay"],
        ].map(([title, meta]) => (
          <div
            key={title}
            className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1 ring-inset ring-ink-900/[0.07]"
          >
            <div>
              <p className="text-[13.5px] font-semibold text-ink-900">
                {title}
              </p>
              <p className="text-[11.5px] text-ink-400">{meta}</p>
            </div>
            <span className="grid h-6 w-11 place-items-start rounded-full bg-brand-600 px-0.5 py-0.5">
              <span className="ml-[22px] h-5 w-5 rounded-full bg-white shadow" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
