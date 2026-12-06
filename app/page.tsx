"use client";

import { useState } from "react";

export default function OperationsCommandCentre() {
  const [isDark, setIsDark] = useState(false);
  const [feedback, setFeedback] = useState<"helpful" | "not-helpful" | null>(null);
  const [deployLabel, setDeployLabel] = useState("Deploy Failover");
  const [batchLabel, setBatchLabel] = useState("Approve Batch");
  const [approvals, setApprovals] = useState(["Approve", "Approve", "Review"]);
  const [resolves, setResolves] = useState(["Resolve", "Upload", "Rotate"]);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <div className="min-h-screen flex flex-row">

      {/* ── Sidebar ── */}
      <aside className="w-60 shrink-0 min-h-screen bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border flex flex-col justify-between">
        <div className="p-gutter-xl flex flex-col gap-gutter-2xl">

          {/* Logo */}
          <a href="#" className="flex items-center gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue rounded">
            <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="8" height="8" rx="2" fill="white" />
                <rect x="13" y="3" width="8" height="5" rx="1.5" fill="#3B82F6" />
                <rect x="13" y="10" width="8" height="11" rx="2" fill="white" fillOpacity="0.8" />
                <rect x="3" y="13" width="8" height="8" rx="2" fill="white" fillOpacity="0.6" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tracking-tight">MORPH AI</span>
              <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">Adaptive OS</span>
            </div>
          </a>

          {/* Nav */}
          <nav aria-label="Workspace navigation" className="flex flex-col gap-gutter-xs">
            {[
              { icon: "dashboard", label: "Overview" },
              { icon: "monitoring", label: "Analytics" },
              { icon: "receipt_long", label: "Transactions" },
              { icon: "group", label: "Customers" },
            ].map(({ icon, label }) => (
              <a key={label} href="#" className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
                <span className="font-label text-label-lg">{label}</span>
              </a>
            ))}
            <a href="#" aria-current="page" className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">bolt</span>
              <span className="font-label text-label-lg">Operations</span>
            </a>
            {[
              { icon: "history", label: "Workspace History" },
              { icon: "settings", label: "Settings" },
            ].map(({ icon, label }) => (
              <a key={label} href="#" className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
                <span className="font-label text-label-lg">{label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* AI status */}
        <div className="p-gutter-xl border-t border-light-border dark:border-dark-border flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span role="status" aria-label="MORPH AI Active" className="inline-block w-2 h-2 rounded-full bg-electric-blue" />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tracking-wide">MORPH AI ACTIVE</span>
          </div>
          <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">Mode: Urgent Triage</p>
        </div>
      </aside>

      {/* ── Main Column ── */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-2xl flex items-center justify-between gap-gutter-lg sticky top-0 z-20">
          <div className="flex items-center gap-gutter-md">
            <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Operations Command Centre</span>
            <span className="text-light-border dark:text-dark-border">/</span>
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs">
              <a href="#" className="font-body text-body-sm text-light-muted hover:text-light-on-surface">Workspace</a>
              <span className="text-light-muted">/</span>
              <span className="font-label text-label-lg text-danger-text">Immediate Attention</span>
            </nav>
          </div>
          <div className="flex items-center gap-gutter-md">
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-light-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
              <input type="search" placeholder="Filter alerts, approvals..." aria-label="Global search" className="w-64 pl-9 pr-3 py-1.5 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-sm focus:border-electric-blue focus-visible:ring-2 focus-visible:ring-electric-blue outline-none" />
            </div>
            <button type="button" aria-label="Notifications (8 critical)" className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface text-light-secondary border border-light-border dark:border-dark-border hover:bg-light-surface-subtle">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">notifications</span>
              <span aria-hidden="true" className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-danger-text text-light-on-primary font-label text-label-sm tabular-nums">8</span>
            </button>
            <button type="button" onClick={toggleTheme} aria-label="Toggle light or dark mode" className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface text-light-secondary border border-light-border dark:border-dark-border hover:bg-light-surface-subtle">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{isDark ? "light_mode" : "dark_mode"}</span>
            </button>
            <div className="flex items-center gap-gutter-sm pl-gutter-sm border-l border-light-border dark:border-dark-border">
              <div className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-label text-label-sm">RK</div>
              <div className="hidden xl:flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">Rohan Kapoor</span>
                <span className="font-label text-label-sm text-light-muted">VP Operations</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-gutter-2xl flex flex-col gap-gutter-xl max-w-[1440px]">

          {/* AI Command Bar */}
          <section aria-label="AI Command Bar and Adaptation Status" className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-9 h-9 rounded bg-electric-blue-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-electric-blue-text" aria-hidden="true">auto_awesome</span>
              </div>
              <input type="text" defaultValue="Show me everything that needs immediate attention." aria-label="Active workspace command" className="flex-1 bg-transparent border-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:ring-0 focus:outline-none" />
              <button className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-subtle font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">undo</span>
                Undo Transformation
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-border dark:border-dark-border">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-sm bg-success-soft text-success-text font-label text-label-sm">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                  Workspace successfully adapted
                </span>
                <p className="font-body text-body-sm text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                  Your objective has been identified as urgent operations. Critical alerts, overdue tasks, and pending approvals have been surfaced first.
                </p>
              </div>
              <a href="#" className="font-label text-label-sm text-electric-blue-text hover:underline">Restore Original Dashboard</a>
            </div>
          </section>

          {/* Page Title & Tabs */}
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">Operations Command Centre</h1>
              <p className="font-body text-body-md text-light-on-surface-subtle dark:text-dark-on-surface-subtle">Critical issues requiring your attention.</p>
            </div>
            <div role="tablist" aria-label="Operations workflow" className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded">
              <button role="tab" aria-selected={true} className="px-gutter-md py-gutter-xs rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg">Alerts (8)</button>
              <span className="text-light-muted text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-gutter-md py-gutter-xs rounded-sm text-light-secondary hover:text-light-on-surface font-label text-label-lg">Pending Actions (23)</button>
              <span className="text-light-muted text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-gutter-md py-gutter-xs rounded-sm text-light-secondary hover:text-light-on-surface font-label text-label-lg">Risks (5)</button>
              <span className="text-light-muted text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-gutter-md py-gutter-xs rounded-sm text-light-secondary hover:text-light-on-surface font-label text-label-lg">Resolution</button>
            </div>
          </div>

          {/* KPI Strip */}
          <section aria-label="Urgency Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <article className="bg-light-surface dark:bg-dark-surface border border-danger rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between">
                <h2 className="font-label text-label-lg text-danger-text">Critical Alerts</h2>
                <span className="material-symbols-outlined text-[18px] text-danger" aria-hidden="true">notification_important</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">8</p>
                <span className="px-gutter-sm py-0.5 rounded-sm bg-danger-soft text-danger-text font-label text-label-sm">P0 / P1</span>
              </div>
            </article>
            <article className="bg-light-surface dark:bg-dark-surface border border-warning rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between">
                <h2 className="font-label text-label-lg text-warning-text">Overdue Tasks</h2>
                <span className="material-symbols-outlined text-[18px] text-warning" aria-hidden="true">alarm</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">14</p>
                <span className="px-gutter-sm py-0.5 rounded-sm bg-warning-soft text-warning-text font-label text-label-sm">SLA Breached</span>
              </div>
            </article>
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between">
                <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">Pending Approvals</h2>
                <span className="material-symbols-outlined text-[18px] text-electric-blue" aria-hidden="true">fact_check</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">23</p>
                <span className="px-gutter-sm py-0.5 rounded-sm bg-electric-blue-soft text-electric-blue-text font-label text-label-sm">₹4.8L Value</span>
              </div>
            </article>
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between">
                <h2 className="font-label text-label-lg text-light-secondary dark:text-dark-secondary">High-risk Events</h2>
                <span className="material-symbols-outlined text-[18px] text-danger" aria-hidden="true">shield</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">5</p>
                <span className="px-gutter-sm py-0.5 rounded-sm bg-danger-soft text-danger-text font-label text-label-sm">Escalated</span>
              </div>
            </article>
          </section>

          {/* Triage Grid */}
          <section aria-label="Immediate Triage" className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl">

            {/* Priority Alerts */}
            <article className="xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Priority Alerts</h2>
                <span className="px-2 py-0.5 rounded-sm bg-danger-soft text-danger-text font-label text-label-sm">Live Feed</span>
              </header>
              <ul className="flex flex-col gap-gutter-md">
                <li className="p-gutter-md rounded border border-light-border dark:border-dark-border flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="px-1.5 py-0.5 rounded-sm bg-danger-soft text-danger-text font-label text-label-sm">P0 CRITICAL</span>
                      <span className="font-mono text-mono-sm text-light-muted tabular-nums">2m ago</span>
                    </div>
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">UPI Gateway Timeout Spike (Node-04)</span>
                    <span className="font-body text-body-sm text-light-secondary">46 failed checkouts · ₹1,18,400 impacted</span>
                  </div>
                  <button className="shrink-0 px-gutter-md py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm">Inspect</button>
                </li>
                <li className="p-gutter-md rounded border border-light-border dark:border-dark-border flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="px-1.5 py-0.5 rounded-sm bg-warning-soft text-warning-text font-label text-label-sm">P1 URGENT</span>
                      <span className="font-mono text-mono-sm text-light-muted tabular-nums">14m ago</span>
                    </div>
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">Velocity Fraud Rule Triggered (#F-209)</span>
                    <span className="font-body text-body-sm text-light-secondary">5 rapid high-ticket attempts on Merchant #412</span>
                  </div>
                  <button className="shrink-0 px-gutter-md py-1.5 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-subtle">Freeze</button>
                </li>
                <li className="p-gutter-md rounded border border-light-border dark:border-dark-border flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="px-1.5 py-0.5 rounded-sm bg-warning-soft text-warning-text font-label text-label-sm">P1 SLA</span>
                      <span className="font-mono text-mono-sm text-light-secondary tabular-nums">29m ago</span>
                    </div>
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">Settlement Webhook Retry Queue &gt; 500</span>
                    <span className="font-body text-body-sm text-light-secondary">Partner bank callback delayed</span>
                  </div>
                  <button className="shrink-0 px-gutter-md py-1.5 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-subtle">Flush</button>
                </li>
              </ul>
            </article>

            {/* Recommended Actions */}
            <article className="xl:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Recommended Actions</h2>
                  <span className="font-label text-label-sm text-electric-blue-text">AI Prioritized</span>
                </header>
                <div className="p-gutter-md rounded bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">1. Switch UPI Traffic to PayU Failover</span>
                  <p className="font-body text-body-sm text-light-secondary">Eliminates 37% of active payment failures immediately.</p>
                  <button
                    type="button"
                    onClick={() => setDeployLabel("Failover Deployed ✓")}
                    className={`self-start px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors ${deployLabel.includes("✓") ? "bg-success text-white" : "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"}`}
                  >
                    {deployLabel}
                  </button>
                </div>
                <div className="p-gutter-md rounded bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">2. Sign Off Refund Batch #409</span>
                  <p className="font-body text-body-sm text-light-secondary">SLA deadline expires in 22 minutes (₹1,12,000).</p>
                  <button
                    type="button"
                    onClick={() => setBatchLabel("Batch Approved ✓")}
                    className="self-start px-gutter-md py-1.5 rounded border border-light-border bg-light-surface font-label text-label-sm"
                  >
                    {batchLabel}
                  </button>
                </div>
              </div>
            </article>

            {/* Risk Chart */}
            <article className="xl:col-span-3 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Operational Risk</h2>
                <span className="font-label text-label-sm text-danger-text">Elevated</span>
              </header>
              <svg viewBox="0 0 220 140" className="w-full h-36 overflow-visible" aria-label="Operational risk score over 6 hours">
                <line x1="0" y1="115" x2="220" y2="115" stroke="#E2E8F0" />
                <rect x="10" y="75" width="24" height="40" rx="3" fill="#94A3B8" />
                <rect x="46" y="65" width="24" height="50" rx="3" fill="#94A3B8" />
                <rect x="82" y="52" width="24" height="63" rx="3" fill="#F59E0B" />
                <rect x="118" y="38" width="24" height="77" rx="3" fill="#F59E0B" />
                <rect x="154" y="20" width="24" height="95" rx="3" fill="#EF4444" />
                <rect x="190" y="26" width="24" height="89" rx="3" fill="#EF4444" />
                <text x="10" y="132" fontSize="10" fill="#94A3B8">09h</text>
                <text x="46" y="132" fontSize="10" fill="#94A3B8">10h</text>
                <text x="82" y="132" fontSize="10" fill="#94A3B8">11h</text>
                <text x="118" y="132" fontSize="10" fill="#94A3B8">12h</text>
                <text x="154" y="132" fontSize="10" fill="#94A3B8">13h</text>
                <text x="190" y="132" fontSize="10" fill="#94A3B8">14h</text>
              </svg>
              <p className="font-body text-body-sm text-light-muted">Risk index peaked at 84/100 due to gateway latency + SLA backlog.</p>
            </article>
          </section>

          {/* Approvals + Overdue */}
          <section aria-label="Pending Approvals and Overdue Tasks" className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start">
            <div className="xl:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md shadow-sm overflow-hidden">
              <header className="px-gutter-xl py-gutter-lg border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Pending Approvals (23)</h2>
                <span className="font-label text-label-sm text-light-secondary">Time-sensitive</span>
              </header>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-border dark:border-dark-border">
                    <tr>
                      {["Request", "Amount", "SLA", "Action"].map((h) => (
                        <th key={h} scope="col" className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-secondary">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {[
                      { name: "Refund Batch #409", amount: "₹1,12,000", sla: "22m left", badge: "bg-danger-soft text-danger-text", i: 0 },
                      { name: "Vendor Payout #VP-88", amount: "₹2,45,000", sla: "1h 10m left", badge: "bg-warning-soft text-warning-text", i: 1 },
                      { name: "Enterprise Credit Limit Override", amount: "₹1,25,000", sla: "3h left", badge: "bg-electric-blue-soft text-electric-blue-text", i: 2 },
                    ].map(({ name, amount, sla, badge, i }) => (
                      <tr key={i}>
                        <td className="px-gutter-lg py-gutter-md font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface">{name}</td>
                        <td className="px-gutter-lg py-gutter-md font-body text-body-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">{amount}</td>
                        <td className="px-gutter-lg py-gutter-md"><span className={`px-2 py-0.5 rounded-sm font-label text-label-sm tabular-nums ${badge}`}>{sla}</span></td>
                        <td className="px-gutter-lg py-gutter-md">
                          <button
                            type="button"
                            onClick={() => setApprovals((prev) => prev.map((v, idx) => idx === i ? "Approved ✓" : v))}
                            className="px-gutter-md py-1 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm"
                          >
                            {approvals[i]}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <article className="xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">Overdue Tasks (14)</h2>
                <span className="font-label text-label-sm text-danger-text">Escalated</span>
              </header>
              <ul className="flex flex-col gap-gutter-sm">
                {[
                  { title: "KYC Compliance Sign-off (#KYC-91)", sub: "Overdue by 2h 15m · Risk Team", action: "Resolve", i: 0 },
                  { title: "Chargeback Evidence Upload (#CB-44)", sub: "Overdue by 1h 05m · Finance", action: "Upload", i: 1 },
                  { title: "API Key Rotation — Legacy Partner", sub: "Overdue by 45m · Security", action: "Rotate", i: 2 },
                ].map(({ title, sub, action, i }) => (
                  <li key={i} className={`flex items-center justify-between py-gutter-sm ${i < 2 ? "border-b border-light-border dark:border-dark-border" : ""}`}>
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">{title}</p>
                      <p className="font-body text-body-sm text-light-muted">{sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setResolves((prev) => prev.map((v, idx) => idx === i ? `${action} ✓` : v))}
                      className="px-gutter-md py-1 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-subtle"
                    >
                      {resolves[i]}
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* Feedback */}
          <section aria-label="Workspace Feedback" className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">Did this workspace help you accomplish your task?</span>
              <span className="font-body text-body-sm text-light-muted">Your feedback helps MORPH AI improve future workspace arrangements.</span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setFeedback("helpful")}
                className={`px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors ${feedback === "helpful" ? "bg-electric-blue-soft border-electric-blue text-electric-blue-text" : "border-light-border"}`}
              >Helpful</button>
              <button
                type="button"
                onClick={() => setFeedback("not-helpful")}
                className={`px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors ${feedback === "not-helpful" ? "bg-danger-soft border-danger text-danger-text" : "border-light-border"}`}
              >Not Helpful</button>
              <button type="button" className="px-gutter-md py-1.5 rounded border border-light-border font-label text-label-sm">Pin Component</button>
              <button type="button" className="px-gutter-md py-1.5 rounded border border-light-border font-label text-label-sm">Hide Component</button>
              <button type="button" className="px-gutter-md py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm">Save Preference</button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
