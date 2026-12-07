"use client";

import { useState } from "react";
import Link from "next/link";

interface HeaderProps {
  title: string;
  breadcrumb: string;
  notificationCount?: number;
}

export default function Header({ title, breadcrumb, notificationCount = 3 }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <header className="h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <span className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">{title}</span>
        <span className="text-light-border dark:text-dark-border">/</span>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1">
          <Link href="/" className="text-[13px] text-light-muted hover:text-light-on-surface">Workspace</Link>
          <span className="text-light-muted">/</span>
          <span className="text-[13px] font-medium text-light-secondary dark:text-dark-secondary">{breadcrumb}</span>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <span className="material-symbols-outlined text-[18px] text-light-muted absolute left-3 top-1/2 -translate-y-1/2">search</span>
          <input
            type="search"
            placeholder="Search..."
            className="w-56 pl-9 pr-3 py-1.5 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border text-[13px] focus:border-electric-blue outline-none"
          />
        </div>

        <button className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-subtle">
          <span className="material-symbols-outlined text-[18px] text-light-secondary">notifications</span>
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-danger-text text-white text-[11px] font-medium">
              {notificationCount}
            </span>
          )}
        </button>

        <button onClick={toggleTheme} className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-subtle">
          <span className="material-symbols-outlined text-[18px] text-light-secondary">{isDark ? "light_mode" : "dark_mode"}</span>
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-light-border dark:border-dark-border">
          <div className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center text-[12px] font-medium">
            RK
          </div>
          <div className="hidden xl:flex flex-col">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">Rohan Kapoor</span>
            <span className="text-[12px] text-light-muted">VP Operations</span>
          </div>
        </div>
      </div>
    </header>
  );
}
