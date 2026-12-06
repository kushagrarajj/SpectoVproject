"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: "dashboard",      label: "Overview",          href: "/" },
  { icon: "monitoring",     label: "Analytics",         href: "/analytics" },
  { icon: "receipt_long",   label: "Transactions",      href: "/transactions" },
  { icon: "group",          label: "Customers",         href: "/customers" },
  { icon: "bolt",           label: "Operations",        href: "/operations" },
  { icon: "history",        label: "Workspace History", href: "/history" },
  { icon: "settings",       label: "Settings",          href: "/settings" },
];

const modeLabels: Record<string, string> = {
  "/":             "One workspace. Infinite interfaces.",
  "/transactions": "Mode: Investigation",
  "/customers":    "Mode: Customer Intelligence",
  "/operations":   "Mode: Urgent Triage",
};

export default function Sidebar() {
  const path = usePathname();
  const mode = modeLabels[path] ?? "Adaptive OS";

  return (
    <aside className="w-60 shrink-0 min-h-screen bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border flex flex-col justify-between">
      <div className="p-5 flex flex-col gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue rounded">
          <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3"  y="3"  width="8" height="8"  rx="2" fill="white" />
              <rect x="13" y="3"  width="8" height="5"  rx="1.5" fill="#3B82F6" />
              <rect x="13" y="10" width="8" height="11" rx="2" fill="white" fillOpacity="0.8" />
              <rect x="3"  y="13" width="8" height="8"  rx="2" fill="white" fillOpacity="0.6" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface tracking-tight">MORPH AI</span>
            <span className="text-[12px] font-medium text-light-muted dark:text-dark-muted">Adaptive OS</span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5">
          {navItems.map(({ icon, label, href }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-3 py-2 rounded text-[13px] font-medium transition-colors duration-[120ms] ${
                  active
                    ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    : "text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{icon}</span>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-light-border dark:border-dark-border flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-electric-blue" />
          <span className="text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface tracking-wide">MORPH AI ACTIVE</span>
        </div>
        <p className="text-[13px] text-light-muted dark:text-dark-muted">{mode}</p>
      </div>
    </aside>
  );
}
