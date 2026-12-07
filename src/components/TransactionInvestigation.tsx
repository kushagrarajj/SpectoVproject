import React, { useMemo, useState } from 'react';
import { INITIAL_FAILED_TRANSACTIONS } from '../data/workspaceData';
import { FailedTransaction } from '../types';

type InvestigationTab = 'failed' | 'root' | 'events' | 'resolution';

interface TransactionInvestigationProps {
  compact: boolean;
  globalSearch: string;
  hiddenWidgets: string[];
  initialTab?: InvestigationTab;
}

const ERROR_BREAKDOWN = [
  { label: 'Payment Gateway Timeout', count: '46 (37.1%)', pct: 37.1, barClass: 'bg-danger', textClass: 'text-danger-text dark:text-red-400' },
  { label: 'Insufficient Funds', count: '31 (25.0%)', pct: 25, barClass: 'bg-light-primary dark:bg-dark-primary', textClass: 'text-light-secondary dark:text-dark-secondary' },
  { label: 'Bank Declined', count: '24 (19.4%)', pct: 19.4, barClass: 'bg-warning', textClass: 'text-warning-text dark:text-amber-300' },
  { label: 'Network Error', count: '14 (11.3%)', pct: 11.3, barClass: 'bg-electric-blue', textClass: 'text-electric-blue-text dark:text-electric-blue' },
  { label: 'Authentication Failure', count: '9 (7.2%)', pct: 7.2, barClass: 'bg-slate', textClass: 'text-light-secondary dark:text-dark-secondary' },
];

export const TransactionInvestigation: React.FC<TransactionInvestigationProps> = ({
  compact,
  globalSearch,
  hiddenWidgets,
  initialTab = 'failed',
}) => {
  const [activeTab, setActiveTab] = useState<InvestigationTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<'today' | '24h' | '7d'>('today');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'Critical' | 'High' | 'Medium'>('all');
  const [transactions, setTransactions] = useState<FailedTransaction[]>(INITIAL_FAILED_TRANSACTIONS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_FAILED_TRANSACTIONS[0].id);
  const [failoverDeployed, setFailoverDeployed] = useState(false);
  const [retryBatchSent, setRetryBatchSent] = useState(false);

  const pad = compact ? 'p-gutter-lg' : 'p-gutter-xl';

  const filteredRows = useMemo(() => {
    const q = (searchQuery || globalSearch).trim().toLowerCase();
    return transactions.filter((txn) => {
      const matchSearch =
        !q ||
        txn.id.toLowerCase().includes(q) ||
        txn.customer.toLowerCase().includes(q) ||
        txn.errorCode.toLowerCase().includes(q) ||
        txn.method.toLowerCase().includes(q);
      const matchSev = severityFilter === 'all' || txn.severity === severityFilter;
      const matchDate =
        dateFilter === '7d'
          ? true
          : dateFilter === '24h'
          ? txn.dateBucket === 'today' || txn.dateBucket === '24h'
          : txn.dateBucket === 'today' || txn.dateBucket === '24h';
      return matchSearch && matchSev && matchDate;
    });
  }, [transactions, searchQuery, globalSearch, severityFilter, dateFilter]);

  const selectedTxn =
    transactions.find((t) => t.id === selectedId) || filteredRows[0] || transactions[0];

  const handleRetrySingle = (id: string) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, retried: true } : t))
    );
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Page Title & Task-Specific Workflow Navigation */}
      <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Transaction Investigation
          </h1>
          <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
            Investigating today&apos;s payment failures.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Investigation workflow"
          className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
        >
          {(
            [
              { id: 'failed', label: '1. Failed Transactions' },
              { id: 'root', label: '2. Root Cause' },
              { id: 'events', label: '3. Related Events' },
              { id: 'resolution', label: '4. Resolution' },
            ] as const
          ).map((tab, idx) => (
            <React.Fragment key={tab.id}>
              {idx > 0 && (
                <span className="text-light-muted text-[12px] hidden sm:inline" aria-hidden="true">
                  →
                </span>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm sm:text-label-lg transition-colors duration-state-change whitespace-nowrap ${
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

      {/* Prioritized Investigation KPIs */}
      {!hiddenWidgets.includes('kpis') && (
        <section
          aria-label="Failure Metrics"
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md sm:gap-gutter-lg items-stretch"
        >
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Failed Transactions
              </h2>
              <span className="material-symbols-outlined text-[18px] text-danger hidden sm:inline" aria-hidden="true">
                error
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                124
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm tabular-nums">
                +18 today
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Failed Amount
              </h2>
              <span className="material-symbols-outlined text-[18px] text-light-muted hidden sm:inline" aria-hidden="true">
                currency_rupee
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹2,40,000
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300 font-label text-label-sm">
                At Risk
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Failure Rate
              </h2>
              <span className="material-symbols-outlined text-[18px] text-danger hidden sm:inline" aria-hidden="true">
                trending_down
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                7.6%
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm tabular-nums">
                Threshold 3.0%
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Affected Customers
              </h2>
              <span className="material-symbols-outlined text-[18px] text-electric-blue hidden sm:inline" aria-hidden="true">
                person_alert
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                89
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm tabular-nums">
                14 VIPs
              </span>
            </div>
          </article>
        </section>
      )}

      {/* TAB PANEL 1: Failed Transactions */}
      {activeTab === 'failed' && !hiddenWidgets.includes('table') && (
        <section
          role="tabpanel"
          aria-label="Failed Transactions"
          className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left 8 cols: Failed Transaction Data Table */}
          <div className="xl:col-span-8 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm overflow-hidden flex flex-col">
            <div className="p-gutter-lg border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ID or customer..."
                  aria-label="Filter failed transactions"
                  className="w-52 sm:w-56 px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-body-sm text-light-on-surface dark:text-dark-on-surface focus:border-electric-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                />
                <select
                  aria-label="Date filter"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value as 'today' | '24h' | '7d')}
                  className="px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  <option value="today">Today (Dec 4)</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                </select>
                <select
                  aria-label="Severity filter"
                  value={severityFilter}
                  onChange={(e) =>
                    setSeverityFilter(e.target.value as 'all' | 'Critical' | 'High' | 'Medium')
                  }
                  className="px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  <option value="all">All Severities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('resolution')}
                className="px-gutter-md py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 whitespace-nowrap"
              >
                Retry Eligible (38)
              </button>
            </div>

            {filteredRows.length === 0 ? (
              <div className="p-gutter-2xl text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  No failed transactions match your current filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSeverityFilter('all');
                    setDateFilter('7d');
                  }}
                  className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                    <tr>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Transaction ID</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Customer</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Amount</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Payment Method</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Error Code</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Timestamp</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {filteredRows.map((txn) => {
                      const isSelected = selectedTxn?.id === txn.id;
                      return (
                        <tr
                          key={txn.id}
                          onClick={() => setSelectedId(txn.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-electric-blue-soft/60 dark:bg-electric-blue/10'
                              : 'hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                          }`}
                        >
                          <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-electric-blue-text dark:text-electric-blue whitespace-nowrap">
                            {txn.id}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {txn.customer}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
                            {txn.amount}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-secondary dark:text-dark-secondary whitespace-nowrap">
                            {txn.method}
                          </td>
                          <td
                            className={`px-gutter-lg py-gutter-md font-mono text-mono-sm whitespace-nowrap ${
                              txn.severity === 'Critical'
                                ? 'text-danger-text dark:text-red-400'
                                : txn.severity === 'High'
                                ? 'text-warning-text dark:text-amber-300'
                                : 'text-light-secondary dark:text-dark-secondary'
                            }`}
                          >
                            {txn.errorCode}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums whitespace-nowrap">
                            {txn.timestamp}
                          </td>
                          <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                            {txn.retried ? (
                              <span className="px-2 py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm">
                                Retry Queued
                              </span>
                            ) : txn.severity === 'Critical' ? (
                              <span className="px-2 py-0.5 rounded-sm bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-label text-label-sm">
                                Critical
                              </span>
                            ) : txn.severity === 'High' ? (
                              <span className="px-2 py-0.5 rounded-sm bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300 font-label text-label-sm">
                                High
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-secondary dark:text-dark-secondary font-label text-label-sm">
                                Medium
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right 4 cols: Error Distribution + Transaction Inspector */}
          <div className="xl:col-span-4 flex flex-col gap-gutter-xl">
            <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Error Distribution
                </h2>
                <span className="font-label text-label-sm text-light-muted dark:text-dark-muted tabular-nums">
                  124 total
                </span>
              </header>
              <div className="flex flex-col gap-gutter-md">
                {ERROR_BREAKDOWN.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <div className="flex justify-between font-body text-body-sm">
                      <span className="text-light-on-surface dark:text-dark-on-surface">
                        {item.label}
                      </span>
                      <span className={`font-mono text-mono-sm tabular-nums ${item.textClass}`}>
                        {item.count}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                      <div
                        className={`h-2 rounded-full ${item.barClass}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {selectedTxn && (
              <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
                <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    Transaction Inspector
                  </h2>
                  <span className="font-mono text-mono-sm text-electric-blue-text dark:text-electric-blue">
                    {selectedTxn.id}
                  </span>
                </header>
                <dl className="grid grid-cols-2 gap-gutter-sm text-body-sm">
                  <dt className="text-light-muted dark:text-dark-muted">Customer</dt>
                  <dd className="font-medium text-right text-light-on-surface dark:text-dark-on-surface">
                    {selectedTxn.customer}
                  </dd>
                  <dt className="text-light-muted dark:text-dark-muted">Amount</dt>
                  <dd className="font-medium text-right tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {selectedTxn.amount}
                  </dd>
                  <dt className="text-light-muted dark:text-dark-muted">Method</dt>
                  <dd className="font-medium text-right text-light-on-surface dark:text-dark-on-surface">
                    {selectedTxn.method}
                  </dd>
                  <dt className="text-light-muted dark:text-dark-muted">Error Code</dt>
                  <dd className="font-mono text-mono-sm text-danger-text dark:text-red-400 text-right">
                    {selectedTxn.errorCode}
                  </dd>
                  <dt className="text-light-muted dark:text-dark-muted">Timestamp</dt>
                  <dd className="font-mono text-mono-sm text-right tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {selectedTxn.fullTimestamp}
                  </dd>
                </dl>
                <div className="pt-gutter-sm border-t border-light-border dark:border-dark-border flex gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setActiveTab('root')}
                    className="flex-1 py-gutter-sm px-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 whitespace-nowrap"
                  >
                    Trace Root Cause
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRetrySingle(selectedTxn.id)}
                    className="flex-1 py-gutter-sm px-2 rounded border border-light-border dark:border-dark-border font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle whitespace-nowrap"
                  >
                    {selectedTxn.retried ? 'Retry Queued ✓' : 'Trigger Retry'}
                  </button>
                </div>
              </article>
            )}
          </div>
        </section>
      )}

      {/* TAB PANEL 2: Root Cause */}
      {activeTab === 'root' && (
        <section
          role="tabpanel"
          aria-label="Root Cause"
          className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl"
        >
          <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Primary Root Cause Identified
            </h2>
            <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
              Razorpay UPI acquiring node{' '}
              <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                mumbai-prod-04
              </span>{' '}
              experienced a 4,200ms p99 latency spike starting at 13:50 IST, causing 46 gateway
              timeout failures.
            </p>
            <div className="p-gutter-md rounded bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400 font-body text-body-sm">
              Impact: ₹1,18,400 across 34 distinct customers.
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('resolution')}
              className="self-start px-gutter-md py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
            >
              Proceed to Resolution
            </button>
          </article>

          <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Secondary Failure Drivers
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
              <li>• HDFC NetBanking maintenance window triggered 24 issuer declines.</li>
              <li>• 31 consumer debit transactions failed due to insufficient balance.</li>
              <li>• 9 transactions dropped during 3DS ACS challenge verification.</li>
            </ul>
          </article>
        </section>
      )}

      {/* TAB PANEL 3: Related Events */}
      {activeTab === 'events' && (
        <section
          role="tabpanel"
          aria-label="Related Events"
          className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}
        >
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Related System Events
          </h2>
          <ul className="divide-y divide-light-border dark:divide-dark-border font-body text-body-sm">
            <li className="py-gutter-sm flex items-center justify-between gap-4">
              <span className="text-light-on-surface dark:text-dark-on-surface">
                <strong className="font-mono">13:50:12</strong> — UPI Gateway latency crossed 3,000ms SLA
              </span>
              <span className="text-danger-text dark:text-red-400 font-label shrink-0">Critical</span>
            </li>
            <li className="py-gutter-sm flex items-center justify-between gap-4">
              <span className="text-light-on-surface dark:text-dark-on-surface">
                <strong className="font-mono">14:04:40</strong> — Automated circuit breaker flagged Node-04
              </span>
              <span className="text-warning-text dark:text-amber-300 font-label shrink-0">Warning</span>
            </li>
            <li className="py-gutter-sm flex items-center justify-between gap-4">
              <span className="text-light-on-surface dark:text-dark-on-surface">
                <strong className="font-mono">14:15:00</strong> — Secondary PayU failover node warmed up
              </span>
              <span className="text-electric-blue-text dark:text-electric-blue font-label shrink-0">Info</span>
            </li>
          </ul>
        </section>
      )}

      {/* TAB PANEL 4: Resolution */}
      {activeTab === 'resolution' && (
        <section
          role="tabpanel"
          aria-label="Resolution"
          className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl"
        >
          <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Recommended Resolution: Failover Routing
              </h2>
              <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                Route 100% of UPI traffic from <span className="font-mono">mumbai-prod-04</span> to
                backup acquiring gateway PayU-IN until latency drops below 600ms.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFailoverDeployed(true)}
              className={`self-start px-gutter-lg py-gutter-sm rounded font-label text-label-lg transition-colors ${
                failoverDeployed
                  ? 'bg-success text-white'
                  : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
              }`}
            >
              {failoverDeployed ? 'Failover Route Deployed ✓' : 'Deploy Failover Route'}
            </button>
          </article>

          <article className={`bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Customer Recovery Batch
              </h2>
              <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                Send automated one-tap payment retry links to 38 customers affected by gateway
                timeouts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRetryBatchSent(true)}
              className={`self-start px-gutter-lg py-gutter-sm rounded border font-label text-label-lg transition-colors ${
                retryBatchSent
                  ? 'border-success bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                  : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
              }`}
            >
              {retryBatchSent ? '38 Retry Links Dispatched ✓' : 'Send Retry Links (38)'}
            </button>
          </article>
        </section>
      )}
    </div>
  );
};
