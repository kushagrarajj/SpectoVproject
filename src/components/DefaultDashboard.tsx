import React, { useMemo, useState } from 'react';
import {
  OVERVIEW_PENDING_TASKS,
  RECENT_TRANSACTIONS,
} from '../data/workspaceData';
import { NotificationItem, WorkspaceMode } from '../types';

interface DefaultDashboardProps {
  compact: boolean;
  globalSearch: string;
  hiddenWidgets: string[];
  notifications: NotificationItem[];
  onOpenCustomize: () => void;
  onNavigate: (mode: WorkspaceMode) => void;
  onNotificationClick: (item: NotificationItem) => void;
}

const REVENUE_POINTS = [
  { day: 'Mon', x: 10, y: 105, value: '₹5.8L' },
  { day: 'Tue', x: 68, y: 88, value: '₹6.4L' },
  { day: 'Wed', x: 126, y: 94, value: '₹6.1L' },
  { day: 'Thu', x: 184, y: 62, value: '₹7.2L' },
  { day: 'Fri', x: 242, y: 54, value: '₹7.5L' },
  { day: 'Sat', x: 300, y: 38, value: '₹7.9L' },
  { day: 'Sun', x: 350, y: 24, value: '₹8.0L' },
];

const ACTIVITY_BUCKETS = [
  { time: '04:00', x: 14, okY: 55, okH: 65, failY: 108, failH: 12, okCount: 195, failCount: 12 },
  { time: '08:00', x: 72, okY: 42, okH: 78, failY: 104, failH: 16, okCount: 248, failCount: 16 },
  { time: '10:00', x: 130, okY: 32, okH: 88, failY: 102, failH: 18, okCount: 284, failCount: 19 },
  { time: '12:00', x: 188, okY: 48, okH: 72, failY: 96, failH: 24, okCount: 224, failCount: 25 },
  { time: '14:00', x: 246, okY: 26, okH: 94, failY: 90, failH: 30, okCount: 305, failCount: 31 },
  { time: '16:00', x: 304, okY: 38, okH: 82, failY: 98, failH: 22, okCount: 252, failCount: 21 },
];

const CUSTOMER_GROWTH = [
  { month: 'Jul', x: 18, y: 74, h: 46, count: '9,820', active: false },
  { month: 'Aug', x: 76, y: 64, h: 56, count: '10,340', active: false },
  { month: 'Sep', x: 134, y: 56, h: 64, count: '10,890', active: false },
  { month: 'Oct', x: 192, y: 44, h: 76, count: '11,420', active: true },
  { month: 'Nov', x: 250, y: 34, h: 86, count: '11,940', active: true },
  { month: 'Dec', x: 308, y: 22, h: 98, count: '12,450', active: true },
];

export const DefaultDashboard: React.FC<DefaultDashboardProps> = ({
  compact,
  globalSearch,
  hiddenWidgets,
  notifications,
  onOpenCustomize,
  onNavigate,
  onNotificationClick,
}) => {
  const [hoveredRev, setHoveredRev] = useState<number | null>(null);
  const [hoveredBucket, setHoveredBucket] = useState<number | null>(null);
  const [hoveredGrowth, setHoveredGrowth] = useState<number | null>(null);

  const cardPadding = compact ? 'p-gutter-lg' : 'p-gutter-xl';

  const filteredTxns = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return RECENT_TRANSACTIONS;
    return RECENT_TRANSACTIONS.filter(
      (t) =>
        t.id.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        t.status.toLowerCase().includes(q)
    );
  }, [globalSearch]);

  const showKpis = !hiddenWidgets.includes('kpis');
  const showCharts = !hiddenWidgets.includes('charts');
  const showTable = !hiddenWidgets.includes('table');
  const showNotifications = !hiddenWidgets.includes('notifications');

  return (
    <div className="flex flex-col gap-gutter-xl sm:gap-gutter-2xl">
      {/* Greeting & Header Controls */}
      <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-background dark:text-dark-on-background">
            Good morning, welcome back.
          </h1>
          <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
            Your business overview at a glance.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle font-label text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              tune
            </span>
            <span>Customize Layout</span>
          </button>
        </div>
      </div>

      {/* KPI Row (Widgets 1-6) */}
      {showKpis && (
        <section
          aria-label="Key Business Metrics"
          className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md sm:gap-gutter-lg items-stretch"
        >
          <article
            onClick={() => onNavigate('analytics')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-electric-blue/50 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Total Revenue
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-light-muted dark:text-dark-muted hidden sm:inline"
                aria-hidden="true"
              >
                payments
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹48,92,400
              </p>
              <span className="font-label text-label-sm text-success-text dark:text-green-400 bg-success-soft dark:bg-success/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                +12.4%
              </span>
            </div>
          </article>

          <article
            onClick={() => onNavigate('transaction')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-electric-blue/50 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Total Transactions
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-light-muted dark:text-dark-muted hidden sm:inline"
                aria-hidden="true"
              >
                swap_horiz
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                1,632
              </p>
              <span className="font-label text-label-sm text-success-text dark:text-green-400 bg-success-soft dark:bg-success/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                +8.1%
              </span>
            </div>
          </article>

          <article
            onClick={() => onNavigate('analytics')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-electric-blue/50 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Successful
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-success hidden sm:inline"
                aria-hidden="true"
              >
                check_circle
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                1,508
              </p>
              <span className="font-label text-label-sm text-success-text dark:text-green-400 bg-success-soft dark:bg-success/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                92.4%
              </span>
            </div>
          </article>

          <article
            onClick={() => onNavigate('transaction')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-danger/60 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Failed
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-danger hidden sm:inline"
                aria-hidden="true"
              >
                cancel
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                124
              </p>
              <span className="font-label text-label-sm text-danger-text dark:text-red-400 bg-danger-soft dark:bg-danger/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                7.6%
              </span>
            </div>
          </article>

          <article
            onClick={() => onNavigate('customer')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-electric-blue/50 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Active Customers
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-electric-blue hidden sm:inline"
                aria-hidden="true"
              >
                people
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                12,450
              </p>
              <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue bg-electric-blue-soft dark:bg-electric-blue/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                +4.2%
              </span>
            </div>
          </article>

          <article
            onClick={() => onNavigate('analytics')}
            className={`cursor-pointer h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-electric-blue/50 rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-sm transition-colors`}
          >
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Conversion Rate
              </h2>
              <span
                className="material-symbols-outlined text-[18px] text-light-muted dark:text-dark-muted hidden sm:inline"
                aria-hidden="true"
              >
                trending_up
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                3.84%
              </p>
              <span className="font-label text-label-sm text-success-text dark:text-green-400 bg-success-soft dark:bg-success/15 px-1.5 py-0.5 rounded-sm tabular-nums">
                +0.3%
              </span>
            </div>
          </article>
        </section>
      )}

      {/* Charts Row (Widgets 7, 8, 9) */}
      {showCharts && (
        <section
          aria-label="Performance Charts"
          className="flex lg:grid lg:grid-cols-3 gap-gutter-md lg:gap-gutter-xl overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 items-stretch"
        >
          {/* Widget 7: Revenue Trend Chart */}
          <article
            className={`w-72 sm:w-80 lg:w-auto shrink-0 h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-lg`}
          >
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Revenue Trend
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  Last 7 days (₹ Lakhs)
                </p>
              </div>
              <span className="font-label text-label-sm text-success-text dark:text-green-400 bg-success-soft dark:bg-success/15 px-gutter-sm py-0.5 rounded-sm whitespace-nowrap tabular-nums">
                {hoveredRev !== null
                  ? `${REVENUE_POINTS[hoveredRev].day}: ${REVENUE_POINTS[hoveredRev].value}`
                  : '+12.4% vs prev'}
              </span>
            </header>
            <div className="w-full">
              <svg
                viewBox="0 0 360 150"
                className="w-full h-40 overflow-visible"
                aria-label="Revenue trend line chart"
              >
                <line
                  x1="0"
                  y1="30"
                  x2="360"
                  y2="30"
                  className="stroke-light-border dark:stroke-dark-border"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="75"
                  x2="360"
                  y2="75"
                  className="stroke-light-border dark:stroke-dark-border"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="120"
                  x2="360"
                  y2="120"
                  className="stroke-light-border dark:stroke-dark-border"
                />
                <path
                  d="M 10 105 L 68 88 L 126 94 L 184 62 L 242 54 L 300 38 L 350 24 L 350 120 L 10 120 Z"
                  className="fill-electric-blue-soft dark:fill-electric-blue/15"
                />
                <polyline
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="10,105 68,88 126,94 184,62 242,54 300,38 350,24"
                />
                {REVENUE_POINTS.map((pt, idx) => (
                  <g
                    key={pt.day}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredRev(idx)}
                    onMouseLeave={() => setHoveredRev(null)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={idx === 6 || hoveredRev === idx ? 4.5 : 3.5}
                      fill={idx === 6 ? '#111827' : '#3B82F6'}
                      stroke={idx === 6 || hoveredRev === idx ? '#FFFFFF' : 'none'}
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
                <text x="10" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Mon</text>
                <text x="64" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Tue</text>
                <text x="120" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Wed</text>
                <text x="178" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Thu</text>
                <text x="238" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Fri</text>
                <text x="294" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Sat</text>
                <text x="336" y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">Sun</text>
              </svg>
            </div>
          </article>

          {/* Widget 8: Transaction Activity */}
          <article
            className={`w-72 sm:w-80 lg:w-auto shrink-0 h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-lg`}
          >
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Transaction Activity
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  {hoveredBucket !== null
                    ? `${ACTIVITY_BUCKETS[hoveredBucket].time}: ${ACTIVITY_BUCKETS[hoveredBucket].okCount} ok / ${ACTIVITY_BUCKETS[hoveredBucket].failCount} failed`
                    : 'Successful vs Failed (Today)'}
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                  <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
                  Success
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                  <span className="w-2 h-2 rounded-full bg-danger" />
                  Failed
                </span>
              </div>
            </header>
            <div className="w-full">
              <svg
                viewBox="0 0 360 150"
                className="w-full h-40 overflow-visible"
                aria-label="Transaction activity bar chart"
              >
                <line x1="0" y1="30" x2="360" y2="30" className="stroke-light-border dark:stroke-dark-border" strokeDasharray="3 3" />
                <line x1="0" y1="75" x2="360" y2="75" className="stroke-light-border dark:stroke-dark-border" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="360" y2="120" className="stroke-light-border dark:stroke-dark-border" />
                {ACTIVITY_BUCKETS.map((b, idx) => (
                  <g
                    key={b.time}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredBucket(idx)}
                    onMouseLeave={() => setHoveredBucket(null)}
                    onClick={() => onNavigate('transaction')}
                  >
                    <rect
                      x={b.x}
                      y={b.okY}
                      width="22"
                      height={b.okH}
                      rx="3"
                      className="fill-light-primary dark:fill-dark-primary transition-opacity"
                      opacity={hoveredBucket !== null && hoveredBucket !== idx ? 0.65 : 1}
                    />
                    <rect
                      x={b.x + 24}
                      y={b.failY}
                      width="12"
                      height={b.failH}
                      rx="2"
                      fill="#EF4444"
                      opacity={hoveredBucket !== null && hoveredBucket !== idx ? 0.65 : 1}
                    />
                    <text x={b.x + 2} y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">
                      {b.time}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>

          {/* Widget 9: Customer Growth */}
          <article
            className={`w-72 sm:w-80 lg:w-auto shrink-0 h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${cardPadding} shadow-sm flex flex-col justify-between gap-gutter-lg`}
          >
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Customer Growth
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  Monthly active cohort
                </p>
              </div>
              <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue bg-electric-blue-soft dark:bg-electric-blue/15 px-gutter-sm py-0.5 rounded-sm whitespace-nowrap tabular-nums">
                {hoveredGrowth !== null
                  ? `${CUSTOMER_GROWTH[hoveredGrowth].month}: ${CUSTOMER_GROWTH[hoveredGrowth].count}`
                  : '+510 new'}
              </span>
            </header>
            <div className="w-full">
              <svg
                viewBox="0 0 360 150"
                className="w-full h-40 overflow-visible"
                aria-label="Customer growth bar chart"
              >
                <line x1="0" y1="30" x2="360" y2="30" className="stroke-light-border dark:stroke-dark-border" strokeDasharray="3 3" />
                <line x1="0" y1="75" x2="360" y2="75" className="stroke-light-border dark:stroke-dark-border" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="360" y2="120" className="stroke-light-border dark:stroke-dark-border" />
                {CUSTOMER_GROWTH.map((g, idx) => (
                  <g
                    key={g.month}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredGrowth(idx)}
                    onMouseLeave={() => setHoveredGrowth(null)}
                    onClick={() => onNavigate('customer')}
                  >
                    <rect
                      x={g.x}
                      y={g.y}
                      width="32"
                      height={g.h}
                      rx="4"
                      fill={g.active ? '#3B82F6' : '#94A3B8'}
                      opacity={hoveredGrowth !== null && hoveredGrowth !== idx ? 0.65 : 1}
                    />
                    <text x={g.x + 4} y="140" className="fill-light-muted dark:fill-dark-muted text-[11px] font-label">
                      {g.month}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>
        </section>
      )}

      {/* Bottom Grid: Recent Transactions Table (Widget 10) + Notifications & Pending Tasks (Widgets 11 & 12) */}
      {(showTable || showNotifications) && (
        <section
          aria-label="Operations and Recent Activity"
          className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-stretch"
        >
          {/* Widget 10: Recent Transactions Table */}
          {showTable && (
            <div className="xl:col-span-12 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm flex flex-col overflow-hidden">
              <header className="px-gutter-xl py-gutter-lg border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <div>
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    Recent Transactions
                  </h2>
                  <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                    Latest payment events across gateways
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('transaction')}
                  className="font-label text-label-lg text-electric-blue-text dark:text-electric-blue hover:underline whitespace-nowrap"
                >
                  View Failures
                </button>
              </header>

              {filteredTxns.length === 0 ? (
                <div className="p-gutter-2xl text-center font-body text-body-sm text-light-muted dark:text-dark-muted">
                  No recent transactions match &ldquo;{globalSearch}&rdquo;.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                      <tr>
                        <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                          Transaction ID
                        </th>
                        <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                          Customer
                        </th>
                        <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                          Amount
                        </th>
                        <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-border dark:divide-dark-border">
                      {filteredTxns.map((txn) => (
                        <tr
                          key={txn.id}
                          onClick={() => onNavigate('transaction')}
                          className="hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle cursor-pointer transition-colors"
                        >
                          <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                            {txn.id}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                            {txn.customer}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            {txn.amount}
                          </td>
                          <td className="px-gutter-lg py-gutter-md">
                            {txn.status === 'Settled' ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm">
                                Settled
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
                                Failed
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Widget 11: System Notifications */}
          {showNotifications && (
            <article
              className={`xl:col-span-6 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${cardPadding} shadow-sm flex flex-col gap-gutter-md`}
            >
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  System Notifications
                </h2>
                <span className="font-label text-label-sm text-light-muted dark:text-dark-muted tabular-nums">
                  {notifications.length} new
                </span>
              </header>
              <ul className="flex flex-col gap-gutter-md">
                {notifications.map((n, idx) => (
                  <li
                    key={n.id}
                    className={
                      idx < notifications.length - 1
                        ? 'pb-gutter-sm border-b border-light-border dark:border-dark-border'
                        : ''
                    }
                  >
                    <button
                      type="button"
                      onClick={() => onNotificationClick(n)}
                      className="w-full text-left flex items-start gap-gutter-sm hover:opacity-80 transition-opacity"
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
                      <div className="flex flex-col gap-0.5">
                        <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                          {n.title}
                        </span>
                        <span className="font-body text-body-sm text-light-muted dark:text-dark-muted tabular-nums">
                          {n.meta}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          )}

          {/* Widget 12: Pending Tasks */}
          {showNotifications && (
            <article
              className={`xl:col-span-6 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${cardPadding} shadow-sm flex flex-col gap-gutter-md`}
            >
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Pending Tasks
                </h2>
                <span className="font-label text-label-sm text-warning-text dark:text-amber-300 bg-warning-soft dark:bg-warning/15 px-2 py-0.5 rounded-sm tabular-nums">
                  14 due
                </span>
              </header>
              <ul className="flex flex-col gap-gutter-md">
                {OVERVIEW_PENDING_TASKS.map((task, idx) => (
                  <li
                    key={task.title}
                    className={`flex items-center justify-between gap-gutter-sm ${
                      idx < OVERVIEW_PENDING_TASKS.length - 1
                        ? 'pb-gutter-sm border-b border-light-border dark:border-dark-border'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(task.target)}
                      className="flex flex-col text-left hover:underline"
                    >
                      <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {task.title}
                      </span>
                      <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                        {task.meta}
                      </span>
                    </button>
                    <span
                      className={`px-2 py-0.5 rounded-sm font-label text-label-sm shrink-0 ${
                        task.badge === 'High'
                          ? 'bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400'
                          : task.badge === 'Urgent'
                          ? 'bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300'
                          : 'bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue'
                      }`}
                    >
                      {task.badge}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </section>
      )}
    </div>
  );
};
