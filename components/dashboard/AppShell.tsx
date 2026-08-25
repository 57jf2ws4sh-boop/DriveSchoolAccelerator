"use client";

import * as React from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { LogoMark } from "@/components/ui/Logo";
import { cx } from "@/lib/cx";

export type TabId =
  | "dashboard"
  | "calendar"
  | "learners"
  | "messages"
  | "packages"
  | "reviews"
  | "earnings"
  | "settings";

export const TABS: { id: TabId; label: string; icon: IconName; badge?: number }[] =
  [
    { id: "dashboard", label: "Dashboard", icon: "grid" },
    { id: "calendar", label: "Calendar", icon: "calendar" },
    { id: "learners", label: "Learners", icon: "users" },
    { id: "messages", label: "Messages", icon: "chat", badge: 3 },
    { id: "packages", label: "Packages", icon: "package" },
    { id: "reviews", label: "Reviews", icon: "star" },
    { id: "earnings", label: "Earnings", icon: "chart" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];

export function AppShell({
  tab,
  onTabChange,
  children,
  toolbar,
}: {
  tab: TabId;
  onTabChange: (t: TabId) => void;
  children: React.ReactNode;
  toolbar?: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-lift ring-1 ring-ink-900/10 sm:rounded-[24px]">
      <div className="grid md:grid-cols-[228px_minmax(0,1fr)]">
        {/* Sidebar (desktop) */}
        <aside className="hidden border-r border-ink-900/[0.07] bg-paper/80 p-4 md:block">
          <div className="flex items-center gap-2.5 px-1.5 pb-5">
            <LogoMark className="h-8 w-8" />
            <span className="font-display text-[13.5px] font-extrabold leading-tight tracking-[-0.03em] text-ink-900">
              Drive School
              <br />
              <span className="text-brand-600">Accelerator</span>
            </span>
          </div>

          <nav aria-label="Dashboard demo sections">
            <ul className="space-y-0.5">
              {TABS.map((t) => {
                const active = t.id === tab;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onTabChange(t.id)}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-semibold transition duration-200",
                        active
                          ? "bg-white text-ink-900 shadow-raise ring-1 ring-inset ring-ink-900/[0.06]"
                          : "text-ink-500 hover:bg-white/70 hover:text-ink-800"
                      )}
                    >
                      <Icon
                        name={t.icon}
                        className={cx(
                          "h-[17px] w-[17px]",
                          active ? "text-brand-600" : "text-ink-400"
                        )}
                      />
                      <span className="flex-1">{t.label}</span>
                      {t.badge ? (
                        <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-clay-500 px-1 text-[10.5px] font-bold text-white">
                          {t.badge}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 rounded-xl bg-ink-900 p-3.5 text-white">
            <p className="font-display text-[12.5px] font-bold">
              Founding instructor
            </p>
            <p className="mt-1 text-[11.5px] leading-snug text-ink-300">
              Commission-free during the launch period.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-ink-900/[0.07] px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <LogoMark className="h-7 w-7 md:hidden" />
              <div className="min-w-0">
                <p className="truncate font-display text-[15px] font-bold tracking-[-0.02em] text-ink-900 sm:text-[16px]">
                  Good morning, Alex 👋
                </p>
                <p className="truncate text-[11.5px] text-ink-400">
                  Tuesday 14 April · Manchester
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {toolbar}
              <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-paper text-ink-500">
                <Icon name="bell" className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-clay-500 ring-2 ring-paper" />
              </span>
              <Avatar
                initials="AM"
                name="Alex Morgan"
                className="h-9 w-9 text-[12px]"
              />
            </div>
          </div>

          {/* Mobile tab bar */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-ink-900/[0.07] px-3 py-2 md:hidden">
            {TABS.map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onTabChange(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition",
                    active
                      ? "bg-ink-900 text-white"
                      : "bg-paper text-ink-500 active:bg-paper-dim"
                  )}
                >
                  <Icon name={t.icon} className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="min-h-[520px] bg-white p-4 sm:p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
