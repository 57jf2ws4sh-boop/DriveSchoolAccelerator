"use client";

import * as React from "react";
import { Wordmark } from "@/components/ui/Logo";
import { scrollToId } from "@/lib/scrollToId";

const COLUMNS: {
  title: string;
  links: { label: string; href: string; placeholder?: boolean }[];
}[] = [
  {
    title: "Platform",
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "For Instructors", href: "#for-instructors" },
      { label: "For Learners", href: "#for-learners" },
      { label: "Features", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#top", placeholder: true },
      { label: "Contact", href: "#signup" },
      { label: "FAQs", href: "#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#top", placeholder: true },
      { label: "Terms", href: "#top", placeholder: true },
      { label: "Cancellation policy", href: "#top", placeholder: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 px-5 py-14 text-ink-300 sm:px-8">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]">
          <div>
            <Wordmark tone="dark" />
            <p className="mt-4 max-w-[38ch] text-[13.5px] leading-[1.7] text-ink-400">
              Helping driving instructors spend less time managing and more time
              teaching.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
                  {col.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToId(l.href.replace("#", ""));
                        }}
                        className="inline-flex items-center gap-2 rounded-md text-[13.5px] text-ink-300 transition-colors duration-200 hover:text-white"
                      >
                        {l.label}
                        {l.placeholder ? (
                          <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                            Placeholder
                          </span>
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-ink-500">
            © 2026 Drive School Accelerator
          </p>
          <p className="max-w-[60ch] text-[12px] leading-relaxed text-ink-500">
            Pre-launch prototype. All instructors, learners, bookings and
            figures shown are fictional demo data. Legal pages are placeholders
            and no legal documents exist yet.
          </p>
        </div>
      </div>
    </footer>
  );
}
