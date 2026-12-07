import React, { useMemo, useState } from 'react';
import {
  INITIAL_OVERDUE_TASKS,
  INITIAL_PENDING_APPROVALS,
  INITIAL_PRIORITY_ALERTS,
} from '../data/workspaceData';
import {
  OverdueTask,
  PendingApproval,
  PriorityAlert,
  WorkspaceMode,
} from '../types';

type UrgentTab = 'alerts' | 'pending' | 'risks' | 'resolution';

interface UrgentOperationsProps {
  compact: boolean;
  globalSearch: string;
  hiddenWidgets: string[];
  initialTab?: UrgentTab;
  onNavigate: (mode: WorkspaceMode) => void;
}

export const UrgentOperations: React.FC<UrgentOperationsProps> = ({
  compact,
  globalSearch,
  hiddenWidgets,
  initialTab = 'alerts',
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<UrgentTab>(initialTab);
  const [alerts, setAlerts] = useState<PriorityAlert[]>(INITIAL_PRIORITY_ALERTS);
  const [approvals, setApprovals] = useState<PendingApproval[]>(INITIAL_PENDING_APPROVALS);
  const [tasks, setTasks] = useState<OverdueTask[]>(INITIAL_OVERDUE_TASKS);
  const [failoverDeployed, setFailoverDeployed] = useState(false);

  const pad = compact ? 'p-gutter-lg' : 'p-gutter-xl';

  const filteredAlerts = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return alerts;
    return alerts.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.level.toLowerCase().includes(q)
    );
  }, [alerts, globalSearch]);

  const filteredApprovals = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return approvals;
    return approvals.filter(
      (a) =>
        a.request.toLowerCase().includes(q) || a.amount.toLowerCase().includes(q)
    );
  }, [approvals, globalSearch]);

  const toggleAlertAction = (alert: PriorityAlert) => {
    if (alert.actionType === 'inspect') {
      onNavigate('transaction');
      return;
    }
    setAlerts((prev) =>
      prev.map((a) => (a.id === alert.id ? { ...a, resolved: true } : a))
    );
  };

  const approveRow = (id: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, approved: true } : a))
    );
  };

  const resolveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, resolved: true } : t))
    );
  };

  return (
    <div className="flex flex-col gap-gutter-lg sm:gap-gutter-xl">
      {/* Mobile Adaptation Strip (matching Mobile Urgent Operations HTML) */}
      <section className="lg:hidden bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-md flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-label text-label-sm text-success-text dark:text-green-400">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              auto_awesome
            </span>
            <span>Adapted for Mobile Triage</span>
          </span>
          <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue">
            MORPH AI ACTIVE
          </span>
        </div>
        <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
          Critical alerts and time-sensitive approvals moved to top.
        </p>
      </section>

      {/* Page Title & Task-Specific Navigation */}
      <div className="hidden lg:flex flex-wrap items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Operations Command Centre
          </h1>
          <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
            Critical issues requiring your attention.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Operations workflow"
          className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
        >
          {(
            [
              { id: 'alerts', label: 'Alerts (8)' },
              { id: 'pending', label: 'Pending Actions (23)' },
              { id: 'risks', label: 'Risks (5)' },
              { id: 'resolution', label: 'Resolution' },
            ] as const
          ).map((tab, idx) => (
            <React.Fragment key={tab.id}>
              {idx > 0 && (
                <span className="text-light-muted text-[12px]" aria-hidden="true">
                  →
                </span>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {tab.label}
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Urgency KPI Strip */}
      {!hiddenWidgets.includes('kpis') && (
        <section
          aria-label="Urgency Metrics"
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md sm:gap-gutter-lg items-stretch"
        >
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-danger rounded-md p-gutter-md sm:${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-danger-text dark:text-red-400">
                Critical Alerts
              </h2>
              <span className="material-symbols-outlined text-[18px] text-danger hidden sm:inline" aria-hidden="true">
                notification_important
              </span>
            </header>
            <div className="flex items-baseline justify-between">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                8
              </p>
              <span className="hidden sm:inline px-gutter-sm py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
                P0 / P1
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-warning rounded-md p-gutter-md sm:${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-warning-text dark:text-amber-300">
                Overdue Tasks
              </h2>
              <span className="material-symbols-outlined text-[18px] text-warning hidden sm:inline" aria-hidden="true">
                alarm
              </span>
            </header>
            <div className="flex items-baseline justify-between">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                14
              </p>
              <span className="hidden sm:inline px-gutter-sm py-0.5 rounded-sm bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300 font-label text-label-sm">
                SLA Breached
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-md sm:${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                <span className="hidden sm:inline">Pending Approvals</span>
                <span className="sm:hidden">Approvals</span>
              </h2>
              <span className="material-symbols-outlined text-[18px] text-electric-blue hidden sm:inline" aria-hidden="true">
                fact_check
              </span>
            </header>
            <div className="flex items-baseline justify-between">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                23
              </p>
              <span className="hidden sm:inline px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm">
                ₹4.8L Value
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-md sm:${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                <span className="hidden sm:inline">High-risk Events</span>
                <span className="sm:hidden">High-Risk</span>
              </h2>
              <span className="material-symbols-outlined text-[18px] text-danger hidden sm:inline" aria-hidden="true">
                shield
              </span>
            </header>
            <div className="flex items-baseline justify-between">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                5
              </p>
              <span className="hidden sm:inline px-gutter-sm py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
                Escalated
              </span>
            </div>
          </article>
        </section>
      )}

      {/* Mobile Touch-Friendly Immediate Action Cards */}
      <section aria-label="Mobile Immediate Actions" className="lg:hidden flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          Immediate Action Required
        </h2>

        <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
              P0 CRITICAL
            </span>
            <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
              2m ago
            </span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              UPI Gateway Timeout Spike
            </h3>
            <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
              46 checkouts failed (₹1,18,400). Switch to PayU failover.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFailoverDeployed(true)}
            className={`w-full py-2.5 rounded font-label text-label-lg transition-colors ${
              failoverDeployed
                ? 'bg-success text-white'
                : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
            }`}
          >
            {failoverDeployed ? 'Failover Deployed ✓' : 'Deploy Failover Route'}
          </button>
        </article>

        <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-sm bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300 font-label text-label-sm">
              22m SLA LEFT
            </span>
            <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary tabular-nums">
              ₹1,12,000
            </span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Approve Refund Batch #409
            </h3>
            <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
              38 customer refunds awaiting final sign-off.
            </p>
          </div>
          <button
            type="button"
            onClick={() => approveRow('APP-409')}
            className="w-full py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
          >
            {approvals.find((a) => a.id === 'APP-409')?.approved
              ? 'Batch Approved ✓'
              : 'Approve Batch'}
          </button>
        </article>
      </section>

      {/* Desktop Triage Command Grid */}
      {(activeTab === 'alerts' || activeTab === 'risks' || activeTab === 'resolution') && (
        <section
          aria-label="Immediate Triage"
          className="hidden lg:grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-stretch"
        >
          {/* Priority Alert List (5 cols) */}
          <article className={`xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Priority Alerts
              </h2>
              <span className="px-2 py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
                Live Feed
              </span>
            </header>
            <ul className="flex flex-col gap-gutter-md">
              {filteredAlerts.map((alert) => (
                <li
                  key={alert.id}
                  className="p-gutter-md rounded border border-light-border dark:border-dark-border flex items-start justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className={`px-1.5 py-0.5 rounded-sm font-label text-label-sm ${
                          alert.level === 'P0 CRITICAL'
                            ? 'bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400'
                            : 'bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300'
                        }`}
                      >
                        {alert.level}
                      </span>
                      <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                        {alert.timeAgo}
                      </span>
                    </div>
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {alert.title}
                    </span>
                    <span className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
                      {alert.description}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAlertAction(alert)}
                    className={`shrink-0 px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors ${
                      alert.actionType === 'inspect'
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : alert.resolved
                        ? 'bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 border border-success'
                        : 'border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                    }`}
                  >
                    {alert.resolved ? alert.completedLabel : alert.actionLabel}
                  </button>
                </li>
              ))}
            </ul>
          </article>

          {/* Recommended Immediate Actions Panel (4 cols) */}
          <article className={`xl:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Recommended Actions
                </h2>
                <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue">
                  AI Prioritized
                </span>
              </header>

              <div className="p-gutter-md rounded bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  1. Switch UPI Traffic to PayU Failover
                </span>
                <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
                  Eliminates 37% of active payment failures immediately.
                </p>
                <button
                  type="button"
                  onClick={() => setFailoverDeployed(true)}
                  className={`self-start px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors ${
                    failoverDeployed
                      ? 'bg-success text-white'
                      : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
                  }`}
                >
                  {failoverDeployed ? 'Failover Deployed ✓' : 'Deploy Failover'}
                </button>
              </div>

              <div className="p-gutter-md rounded bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  2. Sign Off Refund Batch #409
                </span>
                <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
                  SLA deadline expires in 22 minutes (₹1,12,000).
                </p>
                <button
                  type="button"
                  onClick={() => approveRow('APP-409')}
                  className={`self-start px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors ${
                    approvals.find((a) => a.id === 'APP-409')?.approved
                      ? 'border-success bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                      : 'border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {approvals.find((a) => a.id === 'APP-409')?.approved
                    ? 'Batch Approved ✓'
                    : 'Approve Batch'}
                </button>
              </div>
            </div>
          </article>

          {/* Operational Risk Chart (3 cols) */}
          {!hiddenWidgets.includes('charts') && (
            <article className={`xl:col-span-3 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Operational Risk
                </h2>
                <span className="font-label text-label-sm text-danger-text dark:text-red-400">
                  {failoverDeployed ? 'Stabilizing' : 'Elevated'}
                </span>
              </header>
              <svg
                viewBox="0 0 220 140"
                className="w-full h-36 overflow-visible"
                aria-label="Operational risk score over 6 hours"
              >
                <line x1="0" y1="115" x2="220" y2="115" className="stroke-light-border dark:stroke-dark-border" />
                <rect x="10" y="75" width="24" height="40" rx="3" fill="#94A3B8" />
                <rect x="46" y="65" width="24" height="50" rx="3" fill="#94A3B8" />
                <rect x="82" y="52" width="24" height="63" rx="3" fill="#F59E0B" />
                <rect x="118" y="38" width="24" height="77" rx="3" fill="#F59E0B" />
                <rect x="154" y="20" width="24" height="95" rx="3" fill="#EF4444" />
                <rect
                  x="190"
                  y={failoverDeployed ? 54 : 26}
                  width="24"
                  height={failoverDeployed ? 61 : 89}
                  rx="3"
                  fill={failoverDeployed ? '#16A34A' : '#EF4444'}
                />
                <text x="10" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">09h</text>
                <text x="46" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">10h</text>
                <text x="82" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">11h</text>
                <text x="118" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">12h</text>
                <text x="154" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">13h</text>
                <text x="190" y="132" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">14h</text>
              </svg>
              <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                {failoverDeployed
                  ? 'Failover route active. Projected gateway risk dropping below threshold.'
                  : 'Risk index peaked at 84/100 due to gateway latency + SLA backlog.'}
              </p>
            </article>
          )}
        </section>
      )}

      {/* Bottom Split: Pending Approvals Table (7 cols) + Overdue Tasks List (5 cols) */}
      {(activeTab === 'alerts' || activeTab === 'pending') && !hiddenWidgets.includes('table') && (
        <section
          aria-label="Pending Approvals and Overdue Tasks"
          className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start"
        >
          <div className="xl:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm overflow-hidden">
            <header className="px-gutter-xl py-gutter-lg border-b border-light-border dark:border-dark-border flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Pending Approvals (23)
              </h2>
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                Time-sensitive
              </span>
            </header>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                  <tr>
                    <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Request</th>
                    <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Amount</th>
                    <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">SLA</th>
                    <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border">
                  {filteredApprovals.map((item) => (
                    <tr key={item.id}>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                        {item.request}
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">
                        {item.amount}
                      </td>
                      <td className="px-gutter-lg py-gutter-md">
                        <span
                          className={`px-2 py-0.5 rounded-sm font-label text-label-sm tabular-nums ${
                            item.slaTone === 'danger'
                              ? 'bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400'
                              : item.slaTone === 'warning'
                              ? 'bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300'
                              : 'bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue'
                          }`}
                        >
                          {item.sla}
                        </span>
                      </td>
                      <td className="px-gutter-lg py-gutter-md">
                        <button
                          type="button"
                          onClick={() => approveRow(item.id)}
                          className={`px-gutter-md py-1 rounded font-label text-label-sm transition-colors ${
                            item.approved
                              ? 'bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                              : item.actionLabel === 'Approve'
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                          }`}
                        >
                          {item.approved ? 'Approved' : item.actionLabel}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <article className={`xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Overdue Tasks (14)
              </h2>
              <span className="font-label text-label-sm text-danger-text dark:text-red-400">
                Escalated
              </span>
            </header>
            <ul className="flex flex-col gap-gutter-sm">
              {tasks.map((task, idx) => (
                <li
                  key={task.id}
                  className={`flex items-center justify-between gap-2 py-gutter-sm ${
                    idx < tasks.length - 1
                      ? 'border-b border-light-border dark:border-dark-border'
                      : ''
                  }`}
                >
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {task.title}
                    </p>
                    <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                      {task.meta}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => resolveTask(task.id)}
                    className={`shrink-0 px-gutter-md py-1 rounded border font-label text-label-sm transition-colors ${
                      task.resolved
                        ? 'border-success bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                        : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                    }`}
                  >
                    {task.resolved ? task.completedLabel : task.actionLabel}
                  </button>
                </li>
              ))}
            </ul>
          </article>
        </section>
      )}
    </div>
  );
};
