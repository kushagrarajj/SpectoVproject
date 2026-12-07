import React, { useMemo, useState } from 'react';
import { INITIAL_CUSTOMERS } from '../data/workspaceData';

type CustomerTab = 'overview' | 'segments' | 'list' | 'details';

interface CustomerIntelligenceProps {
  compact: boolean;
  globalSearch: string;
  hiddenWidgets: string[];
  initialTab?: CustomerTab;
}

export const CustomerIntelligence: React.FC<CustomerIntelligenceProps> = ({
  compact,
  globalSearch,
  hiddenWidgets,
  initialTab = 'overview',
}) => {
  const [activeTab, setActiveTab] = useState<CustomerTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<'all' | 'Enterprise VIP' | 'Growth Loyalist'>('all');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(INITIAL_CUSTOMERS[0].id);
  const [outreachSentIds, setOutreachSentIds] = useState<string[]>([]);

  const pad = compact ? 'p-gutter-lg' : 'p-gutter-xl';

  const filteredCustomers = useMemo(() => {
    const q = (searchQuery || globalSearch).trim().toLowerCase();
    return INITIAL_CUSTOMERS.filter((c) => {
      const matchText =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.segment.toLowerCase().includes(q);
      const matchSeg = segmentFilter === 'all' || c.segment === segmentFilter;
      return matchText && matchSeg;
    });
  }, [searchQuery, globalSearch, segmentFilter]);

  const selectedCustomer =
    INITIAL_CUSTOMERS.find((c) => c.id === selectedCustomerId) ||
    filteredCustomers[0] ||
    INITIAL_CUSTOMERS[0];

  const handleSendIncentive = (id: string) => {
    if (!outreachSentIds.includes(id)) {
      setOutreachSentIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Page Title & Task-Specific Navigation */}
      <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Customer Intelligence
          </h1>
          <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
            Discover high-value customers who may need attention.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Customer research workflow"
          className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
        >
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'segments', label: 'Segments' },
              { id: 'list', label: 'Customer List' },
              { id: 'details', label: 'Customer Details' },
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
                className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm sm:text-label-lg transition-colors whitespace-nowrap ${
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

      {/* Customer KPI Cards */}
      {!hiddenWidgets.includes('kpis') && (
        <section
          aria-label="Customer Intelligence Metrics"
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md sm:gap-gutter-lg items-stretch"
        >
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Total Customers
              </h2>
              <span className="material-symbols-outlined text-[18px] text-electric-blue hidden sm:inline" aria-hidden="true">
                groups
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                12,450
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm tabular-nums">
                +4.2%
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                High-value Customers
              </h2>
              <span className="material-symbols-outlined text-[18px] text-success hidden sm:inline" aria-hidden="true">
                workspace_premium
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                860
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm tabular-nums">
                Top 6.9%
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Inactive Customers (30d+)
              </h2>
              <span className="material-symbols-outlined text-[18px] text-electric-blue hidden sm:inline" aria-hidden="true">
                schedule
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                124
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm">
                Focus Cohort
              </span>
            </div>
          </article>

          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-sm`}>
            <header className="flex items-center justify-between">
              <h2 className="font-label text-label-sm sm:text-label-lg text-light-secondary dark:text-dark-secondary">
                Average Lifetime Value
              </h2>
              <span className="material-symbols-outlined text-[18px] text-success hidden sm:inline" aria-hidden="true">
                account_balance_wallet
              </span>
            </header>
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹18,500
              </p>
              <span className="px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm tabular-nums">
                +9.1% YoY
              </span>
            </div>
          </article>
        </section>
      )}

      {/* 3-Chart Intelligence Band (Shown in Overview & Segments tabs) */}
      {(activeTab === 'overview' || activeTab === 'segments') && !hiddenWidgets.includes('charts') && (
        <section
          aria-label="Segmentation and CLV Analytics"
          className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-stretch"
        >
          {/* Chart 1: Customer Segmentation */}
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                Customer Segmentation
              </h2>
              <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue whitespace-nowrap">
                By Revenue
              </span>
            </header>
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-body-sm">
                  <span className="text-light-on-surface dark:text-dark-on-surface">Enterprise VIP</span>
                  <span className="font-mono text-mono-sm tabular-nums text-electric-blue-text dark:text-electric-blue">
                    860 (52% rev)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <div className="h-2 rounded-full bg-electric-blue" style={{ width: '52%' }} />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-body-sm">
                  <span className="text-light-on-surface dark:text-dark-on-surface">Growth Loyalists</span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-primary dark:text-dark-primary">
                    3,420 (31% rev)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <div className="h-2 rounded-full bg-success" style={{ width: '31%' }} />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-body-sm">
                  <span className="text-light-on-surface dark:text-dark-on-surface">Standard Active</span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-secondary dark:text-dark-secondary">
                    8,170 (17% rev)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <div className="h-2 rounded-full bg-slate" style={{ width: '17%' }} />
                </div>
              </div>
            </div>
          </article>

          {/* Chart 2: CLV Distribution */}
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <header className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                CLV Distribution
              </h2>
              <span className="font-label text-label-sm text-success-text dark:text-green-400">
                ₹10k – ₹2L+
              </span>
            </header>
            <svg viewBox="0 0 320 120" className="w-full h-32 overflow-visible" aria-label="Customer lifetime value distribution">
              <line x1="0" y1="100" x2="320" y2="100" className="stroke-light-border dark:stroke-dark-border" />
              <rect x="12" y="54" width="44" height="46" rx="4" fill="#94A3B8" />
              <rect x="74" y="34" width="44" height="66" rx="4" fill="#3B82F6" />
              <rect x="136" y="20" width="44" height="80" rx="4" fill="#16A34A" />
              <rect x="198" y="42" width="44" height="58" rx="4" fill="#3B82F6" />
              <rect x="260" y="64" width="44" height="36" rx="4" fill="#16A34A" />
              <text x="16" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">&lt;10k</text>
              <text x="74" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">10–25k</text>
              <text x="136" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">25–50k</text>
              <text x="198" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">50–1L</text>
              <text x="268" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">1L+</text>
            </svg>
          </article>

          {/* Chart 3: Purchase Activity */}
          <article className={`h-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col justify-between gap-gutter-md`}>
            <header className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Purchase Activity (30d)
              </h2>
              <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue">
                VIP Cohort
              </span>
            </header>
            <svg viewBox="0 0 320 120" className="w-full h-32 overflow-visible" aria-label="Purchase activity trend">
              <line x1="0" y1="100" x2="320" y2="100" className="stroke-light-border dark:stroke-dark-border" />
              <polyline
                fill="none"
                stroke="#16A34A"
                strokeWidth="2.5"
                strokeLinecap="round"
                points="10,32 70,26 130,44 190,56 250,74 310,82"
              />
              <circle cx="10" cy="32" r="3.5" fill="#16A34A" />
              <circle cx="70" cy="26" r="3.5" fill="#16A34A" />
              <circle cx="130" cy="44" r="3.5" fill="#16A34A" />
              <circle cx="190" cy="56" r="3.5" fill="#16A34A" />
              <circle cx="250" cy="74" r="3.5" fill="#16A34A" />
              <circle cx="310" cy="82" r="3.5" fill="#3B82F6" />
              <text x="10" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">W1</text>
              <text x="70" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">W2</text>
              <text x="130" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">W3</text>
              <text x="190" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">W4</text>
              <text x="250" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">W5</text>
              <text x="302" y="116" className="fill-light-muted dark:fill-dark-muted text-[10px] font-label">Now</text>
            </svg>
          </article>
        </section>
      )}

      {/* Customer List + Profile Preview Panel (Shown in Overview & List tabs) */}
      {(activeTab === 'overview' || activeTab === 'list') && !hiddenWidgets.includes('table') && (
        <section
          aria-label="High-Value Inactive Customers"
          className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Table (8 cols) */}
          <div className="xl:col-span-8 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm overflow-hidden flex flex-col">
            <div className="p-gutter-lg border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search customers..."
                  aria-label="Filter customers"
                  className="w-52 sm:w-56 px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-body-sm text-light-on-surface dark:text-dark-on-surface focus:border-electric-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                />
                <select
                  aria-label="Filter by customer segment"
                  value={segmentFilter}
                  onChange={(e) =>
                    setSegmentFilter(
                      e.target.value as 'all' | 'Enterprise VIP' | 'Growth Loyalist'
                    )
                  }
                  className="px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  <option value="all">All Segments</option>
                  <option value="Enterprise VIP">Enterprise VIP</option>
                  <option value="Growth Loyalist">Growth Loyalist</option>
                </select>
              </div>
              <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">
                Sorted by Lifetime Value (High → Low)
              </span>
            </div>

            {filteredCustomers.length === 0 ? (
              <div className="p-gutter-2xl text-center font-body text-body-sm text-light-muted dark:text-dark-muted">
                No high-value customers match your search criteria.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                    <tr>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Customer Name</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Email</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Lifetime Value</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Last Purchase</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Orders</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Segment</th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary dark:text-dark-secondary">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {filteredCustomers.map((cust) => {
                      const active = selectedCustomer.id === cust.id;
                      return (
                        <tr
                          key={cust.id}
                          onClick={() => setSelectedCustomerId(cust.id)}
                          className={`cursor-pointer transition-colors ${
                            active
                              ? 'bg-electric-blue-soft/50 dark:bg-electric-blue/10'
                              : 'hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                          }`}
                        >
                          <td className="px-gutter-lg py-gutter-md font-medium text-body-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {cust.name}
                          </td>
                          <td className="px-gutter-lg py-gutter-md text-body-sm text-light-secondary dark:text-dark-secondary whitespace-nowrap">
                            {cust.email}
                          </td>
                          <td className="px-gutter-lg py-gutter-md text-body-sm font-medium tabular-nums text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {cust.ltv}
                          </td>
                          <td className="px-gutter-lg py-gutter-md text-body-sm text-light-muted dark:text-dark-muted tabular-nums whitespace-nowrap">
                            {cust.lastPurchase}
                          </td>
                          <td className="px-gutter-lg py-gutter-md text-body-sm tabular-nums text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {cust.orders}
                          </td>
                          <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
                                cust.segment === 'Enterprise VIP'
                                  ? 'bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue'
                                  : 'bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400'
                              }`}
                            >
                              {cust.segment}
                            </span>
                          </td>
                          <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded-sm bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300 font-label text-label-sm">
                              {cust.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Customer Profile Preview Panel (4 cols) */}
          <article className={`xl:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-lg`}>
            <header className="flex items-center justify-between pb-gutter-md border-b border-light-border dark:border-dark-border gap-2">
              <div className="min-w-0">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
                  {selectedCustomer.name}
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted truncate">
                  {selectedCustomer.email}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-sm bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm whitespace-nowrap shrink-0">
                {selectedCustomer.segment}
              </span>
            </header>

            <dl className="grid grid-cols-2 gap-gutter-md text-body-sm">
              <div>
                <dt className="text-light-muted dark:text-dark-muted">Lifetime Value</dt>
                <dd className="font-headline text-headline-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {selectedCustomer.ltv}
                </dd>
              </div>
              <div>
                <dt className="text-light-muted dark:text-dark-muted">Total Orders</dt>
                <dd className="font-headline text-headline-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {selectedCustomer.orders}
                </dd>
              </div>
              <div>
                <dt className="text-light-muted dark:text-dark-muted">Last Purchase</dt>
                <dd className="font-medium tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {selectedCustomer.lastPurchase}
                </dd>
              </div>
              <div>
                <dt className="text-light-muted dark:text-dark-muted">Avg Order Value</dt>
                <dd className="font-medium tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {selectedCustomer.avgOrderValue}
                </dd>
              </div>
            </dl>

            <div className="p-gutter-md rounded bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-blue-200 font-body text-body-sm">
              AI Insight: {selectedCustomer.aiInsight}
            </div>

            <div className="flex gap-gutter-sm pt-gutter-sm border-t border-light-border dark:border-dark-border">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className="flex-1 py-gutter-sm px-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm whitespace-nowrap hover:opacity-90"
              >
                Purchase History
              </button>
              <button
                type="button"
                onClick={() => handleSendIncentive(selectedCustomer.id)}
                className="flex-1 py-gutter-sm px-gutter-sm rounded border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
              >
                {outreachSentIds.includes(selectedCustomer.id)
                  ? 'Incentive Sent ✓'
                  : 'View Profile'}
              </button>
            </div>
          </article>
        </section>
      )}

      {/* TAB PANEL 4: Customer Details */}
      {activeTab === 'details' && (
        <section
          role="tabpanel"
          aria-label="Customer Details"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
        >
          <article className={`lg:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {selectedCustomer.name}
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  {selectedCustomer.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSendIncentive(selectedCustomer.id)}
                className="px-gutter-md py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm whitespace-nowrap"
              >
                {outreachSentIds.includes(selectedCustomer.id)
                  ? 'Q4 Offer Sent ✓'
                  : 'Send Retention Offer'}
              </button>
            </header>
            <p className="font-body text-body-sm text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
              {selectedCustomer.aiInsight}
            </p>
          </article>

          <article className={`lg:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md ${pad} shadow-sm flex flex-col gap-gutter-md`}>
            <header className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Recent Order Ledger
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline"
              >
                Back to Customer List
              </button>
            </header>
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                <tr>
                  <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-secondary dark:text-dark-secondary">Order ID</th>
                  <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-secondary dark:text-dark-secondary">Date</th>
                  <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-secondary dark:text-dark-secondary">Amount</th>
                  <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-secondary dark:text-dark-secondary">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border dark:divide-dark-border">
                {selectedCustomer.recentOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">{ord.id}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-muted dark:text-dark-muted">{ord.date}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">{ord.amount}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-2 py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </section>
      )}
    </div>
  );
};
