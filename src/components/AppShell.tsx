import React, { useState } from 'react';
import { MODE_META } from '../data/workspaceData';
import { NotificationItem, WorkspaceMode } from '../types';

interface AppShellProps {
  mode: WorkspaceMode;
  isDark: boolean;
  compact: boolean;
  globalSearch: string;
  notifications: NotificationItem[];
  onGlobalSearchChange: (q: string) => void;
  onNavigate: (mode: WorkspaceMode) => void;
  onToggleTheme: () => void;
  onOpenHistory: () => void;
  onOpenCustomize: () => void;
  onMarkAllNotificationsRead: () => void;
  onNotificationClick: (item: NotificationItem) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: WorkspaceMode;
  label: string;
  icon: string;
}[] = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'analytics', label: 'Analytics', icon: 'monitoring' },
  { id: 'transaction', label: 'Transactions', icon: 'receipt_long' },
  { id: 'customer', label: 'Customers', icon: 'group' },
  { id: 'urgent', label: 'Operations', icon: 'bolt' },
];

export const AppShell: React.FC<AppShellProps> = ({
  mode,
  isDark,
  compact,
  globalSearch,
  notifications,
  onGlobalSearchChange,
  onNavigate,
  onToggleTheme,
  onOpenHistory,
  onOpenCustomize,
  onMarkAllNotificationsRead,
  onNotificationClick,
  children,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const meta = MODE_META[mode];
  const unreadCount = notifications.filter((n) => n.unread).length;
  const badgeCount = mode === 'urgent' ? Math.max(unreadCount, 8) : unreadCount;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row pb-16 lg:pb-0">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 min-h-screen bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border flex-col justify-between sticky top-0 h-screen">
        <div className="p-gutter-xl flex flex-col gap-gutter-2xl">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-gutter-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue rounded"
          >
            <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="8"
                  height="8"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary"
                />
                <rect x="13" y="3" width="8" height="5" rx="1.5" className="fill-electric-blue" />
                <rect
                  x="13"
                  y="10"
                  width="8"
                  height="11"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary opacity-80"
                />
                <rect
                  x="3"
                  y="13"
                  width="8"
                  height="8"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary opacity-60"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tracking-tight">
                MORPH AI
              </span>
              <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">
                Adaptive OS
              </span>
            </div>
          </button>

          <nav aria-label="Workspace navigation" className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded transition-colors duration-state-change whitespace-nowrap ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenHistory}
              className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                history
              </span>
              <span className="font-label text-label-lg">Workspace History</span>
            </button>

            <button
              type="button"
              onClick={onOpenCustomize}
              className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                settings
              </span>
              <span className="font-label text-label-lg">Settings</span>
            </button>
          </nav>
        </div>

        <div className="p-gutter-xl border-t border-light-border dark:border-dark-border flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span
              role="status"
              aria-label="MORPH AI Active"
              className="inline-block w-2 h-2 rounded-full bg-electric-blue"
            />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tracking-wide">
              MORPH AI ACTIVE
            </span>
          </div>
          <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
            {meta.sidebarFooterMode}
          </p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Top Header */}
        <header className="hidden lg:flex h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-2xl items-center justify-between gap-gutter-lg sticky top-0 z-20">
          <div className="flex items-center gap-gutter-md min-w-0">
            <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              {meta.title}
            </span>
            <span className="text-light-border dark:text-dark-border">/</span>
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs whitespace-nowrap">
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                className="font-body text-body-sm text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                Workspace
              </button>
              <span className="text-light-muted dark:text-dark-muted">/</span>
              <span
                className={`font-label text-label-lg ${
                  mode === 'urgent'
                    ? 'text-danger-text dark:text-red-400'
                    : 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {meta.breadcrumb}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-gutter-md shrink-0">
            <div className="relative">
              <span
                className="material-symbols-outlined text-[18px] text-light-muted dark:text-dark-muted absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => onGlobalSearchChange(e.target.value)}
                placeholder={
                  mode === 'transaction'
                    ? 'Search TXN ID, error code...'
                    : mode === 'customer'
                    ? 'Search customer, email...'
                    : mode === 'urgent'
                    ? 'Filter alerts, approvals...'
                    : 'Search metrics, IDs, customers...'
                }
                aria-label="Global search"
                className="w-64 pl-9 pr-3 py-1.5 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:border-electric-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label={`Notifications (${badgeCount} active)`}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface text-light-secondary dark:text-dark-secondary border border-light-border dark:border-dark-border hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  notifications
                </span>
                {badgeCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-danger-text text-light-on-primary font-label text-[11px] tabular-nums"
                  >
                    {badgeCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  role="region"
                  aria-label="Notifications panel"
                  className="absolute right-0 mt-2 w-80 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-lg p-gutter-lg z-40 flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={onMarkAllNotificationsRead}
                      className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <ul className="flex flex-col gap-gutter-sm">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            onNotificationClick(n);
                          }}
                          className="w-full text-left p-2 rounded hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle flex items-start gap-2.5 transition-colors"
                        >
                          <span
                            className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                              n.tone === 'danger'
                                ? 'bg-danger'
                                : n.tone === 'warning'
                                ? 'bg-warning'
                                : n.tone === 'info'
                                ? 'bg-electric-blue'
                                : 'bg-success'
                            }`}
                          />
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <span
                              className={`font-label text-label-sm truncate ${
                                n.unread
                                  ? 'text-light-on-surface dark:text-dark-on-surface font-semibold'
                                  : 'text-light-secondary dark:text-dark-secondary'
                              }`}
                            >
                              {n.title}
                            </span>
                            <span className="font-body text-label-sm text-light-muted dark:text-dark-muted tabular-nums">
                              {n.meta}
                            </span>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle light or dark mode"
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface text-light-secondary dark:text-dark-secondary border border-light-border dark:border-dark-border hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <div className="flex items-center gap-gutter-sm pl-gutter-sm border-l border-light-border dark:border-dark-border">
              <div className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-label text-label-sm">
                RK
              </div>
              <div className="hidden xl:flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                  Rohan Kapoor
                </span>
                <span className="font-label text-label-sm text-light-muted dark:text-dark-muted whitespace-nowrap">
                  VP Operations
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Top Header */}
        <header className="lg:hidden h-14 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-lg flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-gutter-sm">
            {mode !== 'overview' ? (
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                aria-label="Back to Overview"
                className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  menu
                </span>
              </button>
            )}
            <div className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="8"
                  height="8"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary"
                />
                <rect x="13" y="3" width="8" height="5" rx="1.5" className="fill-electric-blue" />
                <rect
                  x="13"
                  y="10"
                  width="8"
                  height="11"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary opacity-80"
                />
                <rect
                  x="3"
                  y="13"
                  width="8"
                  height="8"
                  rx="2"
                  className="fill-light-on-primary dark:fill-dark-on-primary opacity-60"
                />
              </svg>
            </div>
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {mode === 'urgent' ? 'Urgent Operations' : 'MORPH AI'}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            {mode !== 'overview' && (
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                className="inline-flex items-center gap-1 px-gutter-md py-1 rounded border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  undo
                </span>
                <span>Undo</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-secondary dark:text-dark-secondary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <div className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-label text-label-sm">
              RK
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-deep-navy/40 flex"
            onClick={() => setMobileDrawerOpen(false)}
          >
            <nav
              aria-label="Mobile navigation"
              className="w-64 min-h-screen bg-light-surface dark:bg-dark-surface p-gutter-xl flex flex-col gap-gutter-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-gutter-md mb-gutter-sm border-b border-light-border dark:border-dark-border">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  MORPH AI
                </span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close menu"
                  className="text-light-secondary dark:text-dark-secondary"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {NAV_ITEMS.map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      onNavigate(item.id);
                    }}
                    className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded font-label text-label-lg ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenHistory();
                }}
                className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  history
                </span>
                <span>Workspace History</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenCustomize();
                }}
                className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  settings
                </span>
                <span>Settings</span>
              </button>
            </nav>
          </div>
        )}

        {/* Main Viewport */}
        <main
          className={`max-w-[1440px] w-full flex flex-col ${
            compact
              ? 'p-gutter-lg gap-gutter-md'
              : 'p-gutter-lg sm:p-gutter-2xl gap-gutter-lg sm:gap-gutter-xl'
          }`}
        >
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation */}
      <nav
        aria-label="Bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border flex items-center justify-around z-30"
      >
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          aria-current={mode === 'overview' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 ${
            mode === 'overview'
              ? 'text-electric-blue-text dark:text-electric-blue'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            dashboard
          </span>
          <span className="font-label text-label-sm">Overview</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('transaction')}
          aria-current={mode === 'transaction' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 ${
            mode === 'transaction'
              ? 'text-electric-blue-text dark:text-electric-blue'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            receipt_long
          </span>
          <span className="font-label text-label-sm">Failures</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('customer')}
          aria-current={mode === 'customer' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 ${
            mode === 'customer'
              ? 'text-electric-blue-text dark:text-electric-blue'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            group
          </span>
          <span className="font-label text-label-sm">Customers</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('urgent')}
          aria-current={mode === 'urgent' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 ${
            mode === 'urgent'
              ? 'text-danger-text dark:text-red-400'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            bolt
          </span>
          <span className="font-label text-label-sm">Urgent</span>
        </button>
      </nav>
    </div>
  );
};
