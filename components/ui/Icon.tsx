import * as React from "react";

export type IconName =
  | "calendar"
  | "clock"
  | "card"
  | "bell"
  | "chat"
  | "star"
  | "users"
  | "chart"
  | "settings"
  | "grid"
  | "package"
  | "shield"
  | "check"
  | "chevron-down"
  | "chevron-right"
  | "arrow-right"
  | "close"
  | "menu"
  | "play"
  | "pin"
  | "car"
  | "spark"
  | "refresh"
  | "search"
  | "wheel"
  | "phone"
  | "lock";

const paths: Record<IconName, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="4.5" width="18" height="16" rx="3" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="M2.5 10h19M6.5 15h4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8.5a6 6 0 1 0-12 0c0 4.2-1.5 5.6-2 6.4-.3.5 0 1.1.6 1.1h14.8c.6 0 .9-.6.6-1.1-.5-.8-2-2.2-2-6.4Z" />
      <path d="M9.8 20a2.4 2.4 0 0 0 4.4 0" />
    </>
  ),
  chat: (
    <>
      <path d="M20.5 12.2c0 4-3.8 7.2-8.5 7.2-1 0-2-.15-2.9-.42L4 20.5l1.3-3.3A6.9 6.9 0 0 1 3.5 12.2C3.5 8.2 7.3 5 12 5s8.5 3.2 8.5 7.2Z" />
    </>
  ),
  star: (
    <>
      <path d="m12 3.7 2.6 5.3 5.9.85-4.25 4.14 1 5.86L12 17.1l-5.25 2.75 1-5.86L3.5 9.85l5.9-.85L12 3.7Z" />
    </>
  ),
  users: (
    <>
      <circle cx="9.5" cy="8.5" r="3.5" />
      <path d="M3 20c.7-3.4 3.4-5.2 6.5-5.2S15.3 16.6 16 20" />
      <path d="M16.5 5.6a3.4 3.4 0 0 1 0 6.4M18 14.9c2 .7 3.3 2.4 3.8 5.1" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4.5M16 20v-7M22 20H2" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 14.5a1.7 1.7 0 0 0 .35 1.9l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.9-.35 1.7 1.7 0 0 0-1.05 1.57V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.9.35l-.06.06A2 2 0 1 1 4.1 16.9l.06-.06a1.7 1.7 0 0 0 .35-1.9 1.7 1.7 0 0 0-1.56-1.05H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.35-1.9L4.24 6.8A2 2 0 1 1 7.07 4l.06.06a1.7 1.7 0 0 0 1.9.35H9.1a1.7 1.7 0 0 0 1.05-1.56V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1.05 1.56 1.7 1.7 0 0 0 1.9-.35l.06-.06A2 2 0 1 1 20 6.97l-.06.06a1.7 1.7 0 0 0-.35 1.9v.08a1.7 1.7 0 0 0 1.56 1.05H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.55 1.05Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </>
  ),
  package: (
    <>
      <path d="m12 2.8 8.5 4.4v9.6L12 21.2 3.5 16.8V7.2L12 2.8Z" />
      <path d="M3.7 7.3 12 11.7l8.3-4.4M12 11.7V21" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 4.8 5.9v5.5c0 4.4 3 7.7 7.2 9.8 4.2-2.1 7.2-5.4 7.2-9.8V5.9L12 2.8Z" />
      <path d="m9.2 12 2 2 3.6-3.8" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  "chevron-down": <path d="m6 9.5 6 6 6-6" />,
  "chevron-right": <path d="m9.5 6 6 6-6 6" />,
  "arrow-right": <path d="M4 12h15.5m0 0-6-6m6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  play: <path d="M8 5.6v12.8L19 12 8 5.6Z" />,
  pin: (
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  car: (
    <>
      <path d="M4 15.5h16M5.5 15.5v2.2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.1l2-4.6A2 2 0 0 1 6.9 6.8h10.2a2 2 0 0 1 1.9 1.2l2 4.6v5.1a1 1 0 0 1-1 1h-.5a1 1 0 0 1-1-1v-2.2" />
      <path d="M3.4 12.2h17.2" />
      <circle cx="7.6" cy="13" r="0.2" />
      <circle cx="16.4" cy="13" r="0.2" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.2 13.7 9l5.8 1.7-5.8 1.7L12 18.2l-1.7-5.8-5.8-1.7L10.3 9 12 3.2Z" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11.5A8 8 0 0 0 6.3 6.3L3.5 9" />
      <path d="M4 12.5a8 8 0 0 0 13.7 5.2l2.8-2.7" />
      <path d="M3.5 4.5V9H8M20.5 19.5V15H16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3v5.6M4.3 16.4l4.8-2.8M19.7 16.4l-4.8-2.8" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="11" rx="2.6" />
      <path d="M8.2 10V7.5a3.8 3.8 0 0 1 7.6 0V10" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.6,
  filled = false,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
