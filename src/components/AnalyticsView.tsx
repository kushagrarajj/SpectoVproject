import React, { useState } from 'react';
import { WorkspaceMode } from '../types';

interface AnalyticsViewProps {
  compact: boolean;
  onNavigate: (mode: WorkspaceMode) => void;
}

const GATEWAY_METRICS = [
  { name: 'UPI / Razorpay (Primary)', share: '54%', successRate: '90.2%', latency: '640ms', status: 'Degraded' },
  { name: 'PayU-IN (Failover)', share: '18%', successRate: '98.7%', latency: '290ms', status: 'Healthy' },
  { name: 'Corporate Visa / Mastercard', share: '19%', successRate: '96.4%', latency: '410ms', status: 'Healthy' },
  { name: 'HDFC / ICICI NetBanking', share: '9%', successRate: '88.9%', latency: '780ms', status: 'Advisory' },
];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ compact, onNavigate }) => {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('7d');
  const pad = compact ? 'p-gutter-lg' : 'p-gutter-xl';

  const stats =
    range === '7d'
      ? { gmv: '₹48,92,400', delta: '+12.4%', avgTicket: '₹2,998', authRate: '92.4%', netMargin: '₹7,14,200' }
      : range === '30d'
      ? { gmv: '₹1,94,20,000', delta: '+15.8%', avgTicket: '₹3,140', authRate: '94.1%', netMargin: '₹28,90,400' }
      : { gmv: '₹5,42,80,000', delta: '+21.2%', avgTicket: '₹3,280', authRate: '95.0%', netMargin: '₹81,40,000' };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Performance Analytics
          </h1>
          <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
            Revenue velocity, payment gateway health, and conversion telemetry.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Analytics timeframe"
          className="inline-flex items-center gap-gutter-xs p-gutter-xs bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
        >
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={range === r}
              onClick={() => setRange(r)}
              className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors ${
                range === r
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {r === '7d' ? 'Last 7 Days' : r === '30d' ? 'Last 30 Days' : 'Quarter'}
            </button>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
          <header className="flex items-center justify-between">
            <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">Gross Volume</h2>
            <span className="material-symbols-outlined text-[18px] text-electric-blue" aria-hidden="true">payments</span>
          </header>
          <div className="flex items-baseline justify-between">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">{stats.gmv}</p>
            <span className="px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm tabular-nums">{stats.delta}</span>
          </div>
        </article>

        <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
          <header className="flex items-center justify-between">
            <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">Auth Success Rate</h2>
            <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">verified</span>
          </header>
          <div className="flex items-baseline justify-between">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">{stats.authRate}</p>
            <span className="px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm">Target 95%</span>
          </div>
        </article>

        <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
          <header className="flex items-center justify-between">
            <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">Average Ticket Size</h2>
            <span className="material-symbols-outlined text-[18px] text-light-muted" aria-hidden="true">receipt</span>
          </header>
          <div className="flex items-baseline justify-between">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">{stats.avgTicket}</p>
            <span className="px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm">+3.1%</span>
          </div>
        </article>

        <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
          <header className="flex items-center justify-between">
            <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">Net Contribution</h2>
            <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">trending_up</span>
          </header>
          <div className="flex items-baseline justify-between">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">{stats.netMargin}</p>
            <span className="px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm">14.6% margin</span>
          </div>
        </article>
      </section>

      <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm overflow-hidden">
        <header className="px-gutter-xl py-gutter-lg border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <div>
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Gateway Performance Breakdown
            </h2>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Click any degraded gateway to investigate payment failures
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('transaction')}
            className="font-label text-label-lg text-electric-blue-text dark:text-electric-blue hover:underline"
          >
            Inspect Failures
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
              <tr>
                <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Payment Rail</th>
                <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Traffic Share</th>
                <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Success Rate</th>
                <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">p95 Latency</th>
                <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-dark-border">
              {GATEWAY_METRICS.map((gw) => (
                <tr
                  key={gw.name}
                  onClick={() => gw.status !== 'Healthy' && onNavigate('transaction')}
                  className={gw.status !== 'Healthy' ? 'hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle cursor-pointer' : ''}
                >
                  <td className="px-gutter-lg py-gutter-md font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface">{gw.name}</td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm tabular-nums text-light-secondary dark:text-dark-secondary">{gw.share}</td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">{gw.successRate}</td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm tabular-nums text-light-muted dark:text-dark-muted">{gw.latency}</td>
                  <td className="px-gutter-lg py-gutter-md">
                    <span
                      className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
                        gw.status === 'Healthy'
                          ? 'bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                          : gw.status === 'Degraded'
                          ? 'bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400'
                          : 'bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300'
                      }`}
                    >
                      {gw.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
