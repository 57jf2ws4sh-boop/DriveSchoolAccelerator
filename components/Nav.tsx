"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Logo";
import { cx } from "@/lib/cx";
import { scrollToId } from "@/lib/scrollToId";

const LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Instructors", href: "#for-instructors" },
  { label: "For Learners", href: "#for-learners" },
  { label: "Features", href: "#features" },
  { label: "FAQs", href: "#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(href.replace("#", ""));
  };

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition duration-300 ease-[cubic-bezier(0.22,0.68,0.28,1)]",
        scrolled
          ? "border-b border-ink-900/[0.07] bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={go("#top")}
          className="rounded-lg"
          aria-label="Drive School Accelerator — back to top"
        >
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={go(l.href)}
                className="relative inline-flex h-9 items-center rounded-lg px-3 text-[14px] font-medium text-ink-600 transition-colors duration-200 hover:text-ink-900 focus-visible:outline-ink-700"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToId("signup")}
            className="!font-medium"
          >
            Log in
          </Button>
          <Button size="sm" onClick={() => scrollToId("signup")}>
            Become a Founding Instructor
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-grid h-11 w-11 place-items-center rounded-xl bg-white text-ink-800 hairline shadow-raise transition-transform duration-200 active:scale-95 lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="lg:hidden"
      >
        <div
          className="fixed inset-0 top-[72px] z-40 bg-ink-950/25 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div className="relative z-50 mx-3 mb-3 animate-pop-in rounded-2xl bg-white p-3 shadow-lift hairline">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-[15px] font-semibold text-ink-800 transition-colors hover:bg-paper active:bg-paper-dim"
                >
                  {l.label}
                  <Icon name="chevron-right" className="h-4 w-4 text-ink-300" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid gap-2 border-t border-ink-900/[0.07] pt-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setOpen(false);
                scrollToId("signup");
              }}
            >
              Log in
            </Button>
            <Button
              size="md"
              onClick={() => {
                setOpen(false);
                scrollToId("signup");
              }}
            >
              Become a Founding Instructor
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
