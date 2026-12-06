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
    setIsDark((d) => !d);
    document.documentElement.classList.toggle("dark");
  }

  function handleApproval(i: number) {
    setApprovals((prev) => prev.map((v, idx) => (idx === i ? "Approved ✓" : v)));
  }

  function handleResolve(i: number, label: string) {
    setResolves((prev) => prev.map((v, idx) => (idx === i ? `${label} ✓` : v)));
  }

  return (
    <div className="min-h-screen flex flex-row">
      {/* Left Sidebar */}
      <aside className="w-60 shrink-0 min-h-screen bg-white dark:bg-[#111827] border-r border-[#E2E8F0] dark:border-[#1E293B] flex flex-col justify-between">
        <div className="p-5 flex flex-col gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 rounded">
            <div className="w-8 h-8 rounded bg-[#111827] dark:bg-[#F8FAFC] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="8" height="8" rx="2" className="fill-white dark:fill-[#111827]" />
                <rect x="13" y="3" width="8" height="5" rx="1.5" fill="#3B82F6" />
                <rect x="13" y="10" width="8" height="11" rx="2" className="fill-white dark:fill-[#111827]" fillOpacity="0.8" />
                <rect x="3" y="13" width="8" height="8" rx="2" className="fill-white dark:fill-[#111827]" fillOpacity="0.6" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC] tracking-tight">MORPH AI</span>
              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">Adaptive OS</span>
            </div>
          </a>

          {/* Nav */}
          <nav aria-label="Workspace navigation" className="flex flex-col gap-1">
            {[
              { icon: "dashboard", label: "Overview" },
              { icon: "monitoring", label: "Analytics" },
              { icon: "receipt_long", label: "Transactions" },
              { icon: "group", label: "Customers" },
            ].map(({ icon, label }) => (
              <a key={label} href="#" className="flex items-center gap-3 px-3 py-2 rounded text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors duration-[120ms]">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
                <span className="text-[13px] font-medium">{label}</span>
              </a>
            ))}
            {/* Active */}
            <a href="#" aria-current="page" className="flex items-center gap-3 px-3 py-2 rounded bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] transition-colors duration-[120ms]">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">bolt</span>
              <span className="text-[13px] font-medium">Operations</span>
            </a>
            {[
              { icon: "history", label: "Workspace History" },
              { icon: "settings", label: "Settings" },
            ].map(({ icon, label }) => (
              <a key={label} href="#" className="flex items-center gap-3 px-3 py-2 rounded text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors duration-[120ms]">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
                <span className="text-[13px] font-medium">{label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* AI Status Footer */}
        <div className="p-5 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span role="status" aria-label="MORPH AI Active" className="inline-block w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-medium text-[#111827] dark:text-[#F8FAFC] tracking-wide">MORPH AI ACTIVE</span>
          </div>
          <p className="text-[13px] text-[#64748B] dark:text-[#94A3B8]">Mode: Urgent Triage</p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#1E293B] px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Operations Command Centre</span>
            <span className="text-[#E2E8F0] dark:text-[#1E293B]">/</span>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1">
              <a href="#" className="text-[13px] text-[#64748B] hover:text-[#111827]">Workspace</a>
              <span className="text-[#64748B]">/</span>
              <span className="text-[13px] font-medium text-[#B91C1C]">Immediate Attention</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
              <input type="search" placeholder="Filter alerts, approvals..." aria-label="Global search" className="w-64 pl-9 pr-3 py-1.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-[13px] focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 outline-none" />
            </div>
            <button type="button" aria-label="Notifications (8 critical)" className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-white dark:bg-[#111827] text-[#475569] border border-[#E2E8F0] dark:border-[#1E293B] hover:bg-[#F1F5F9]">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">notifications</span>
              <span aria-hidden="true" className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#B91C1C] text-white text-[11px] font-medium tabular-nums">8</span>
            </button>
            <button type="button" onClick={toggleTheme} aria-label="Toggle light or dark mode" className="inline-flex items-center justify-center w-9 h-9 rounded bg-white dark:bg-[#111827] text-[#475569] border border-[#E2E8F0] dark:border-[#1E293B] hover:bg-[#F1F5F9]">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{isDark ? "light_mode" : "dark_mode"}</span>
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-[#E2E8F0] dark:border-[#1E293B]">
              <div className="w-8 h-8 rounded-full bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] flex items-center justify-center text-xs font-medium">RK</div>
              <div className="hidden xl:flex flex-col">
                <span className="text-[13px] font-medium text-[#111827] dark:text-[#F8FAFC]">Rohan Kapoor</span>
                <span className="text-xs text-[#64748B]">VP Operations</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 flex flex-col gap-5 max-w-[1440px]">

          {/* AI Command Bar */}
          <section aria-label="AI Command Bar and Adaptation Status" className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#EFF6FF] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-[#1D4ED8]" aria-hidden="true">auto_awesome</span>
              </div>
              <input type="text" defaultValue="Show me everything that needs immediate attention." aria-label="Active workspace command" className="flex-1 bg-transparent border-0 text-[14px] text-[#111827] dark:text-[#F8FAFC] focus:ring-0 focus:outline-none" />
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] hover:bg-[#F1F5F9] text-[13px] font-medium text-[#111827] dark:text-[#F8FAFC]">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">undo</span>
                Undo Transformation
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] text-[12px] font-medium">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                  Workspace successfully adapted
                </span>
                <p className="text-[13px] text-[#475569] dark:text-[#CBD5E1]">Your objective has been identified as urgent operations. Critical alerts, overdue tasks, and pending approvals have been surfaced first.</p>
              </div>
              <a href="#" className="text-[12px] font-medium text-[#1D4ED8] hover:underline">Restore Original Dashboard</a>
            </div>
          </section>

          {/* Page Title & Tab Nav */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] tracking-tight">Operations Command Centre</h1>
              <p className="text-[14px] text-[#475569] dark:text-[#CBD5E1]">Critical issues requiring your attention.</p>
            </div>
            <div role="tablist" aria-label="Operations workflow" className="inline-flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-lg">
              <button role="tab" aria-selected={true} className="px-3 py-1 rounded bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] text-[13px] font-medium">Alerts (8)</button>
              <span className="text-[#64748B] text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-3 py-1 rounded text-[#475569] hover:text-[#111827] text-[13px] font-medium">Pending Actions (23)</button>
              <span className="text-[#64748B] text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-3 py-1 rounded text-[#475569] hover:text-[#111827] text-[13px] font-medium">Risks (5)</button>
              <span className="text-[#64748B] text-[12px]" aria-hidden="true">→</span>
              <button role="tab" aria-selected={false} className="px-3 py-1 rounded text-[#475569] hover:text-[#111827] text-[13px] font-medium">Resolution</button>
            </div>
          </div>

          {/* KPI Strip */}
          <section aria-label="Urgency Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <article className="bg-white dark:bg-[#111827] border border-[#EF4444] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-2">
              <header className="flex items-center justify-between">
                <h2 className="text-[13px] font-medium text-[#B91C1C]">Critical Alerts</h2>
                <span className="material-symbols-outlined text-[18px] text-[#EF4444]" aria-hidden="true">notification_important</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] tabular-nums">8</p>
                <span className="px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] text-[12px] font-medium">P0 / P1</span>
              </div>
            </article>
            <article className="bg-white dark:bg-[#111827] border border-[#F59E0B] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-2">
              <header className="flex items-center justify-between">
                <h2 className="text-[13px] font-medium text-[#B45309]">Overdue Tasks</h2>
                <span className="material-symbols-outlined text-[18px] text-[#F59E0B]" aria-hidden="true">alarm</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] tabular-nums">14</p>
                <span className="px-2 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] text-[12px] font-medium">SLA Breached</span>
              </div>
            </article>
            <article className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-2">
              <header className="flex items-center justify-between">
                <h2 className="text-[13px] font-medium text-[#475569] dark:text-[#94A3B8]">Pending Approvals</h2>
                <span className="material-symbols-outlined text-[18px] text-[#3B82F6]" aria-hidden="true">fact_check</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] tabular-nums">23</p>
                <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] text-[12px] font-medium">₹4.8L Value</span>
              </div>
            </article>
            <article className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-2">
              <header className="flex items-center justify-between">
                <h2 className="text-[13px] font-medium text-[#475569] dark:text-[#94A3B8]">High-risk Events</h2>
                <span className="material-symbols-outlined text-[18px] text-[#EF4444]" aria-hidden="true">shield</span>
              </header>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] tabular-nums">5</p>
                <span className="px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] text-[12px] font-medium">Escalated</span>
              </div>
            </article>
          </section>

          {/* Triage Command Grid */}
          <section aria-label="Immediate Triage" className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Priority Alerts */}
            <article className="xl:col-span-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                <h2 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Priority Alerts</h2>
                <span className="px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] text-[12px] font-medium">Live Feed</span>
              </header>
              <ul className="flex flex-col gap-3">
                <li className="p-3 rounded border border-[#E2E8F0] dark:border-[#1E293B] flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] text-[12px] font-medium">P0 CRITICAL</span>
                      <span className="font-mono text-[12px] text-[#64748B] tabular-nums">2m ago</span>
                    </div>
                    <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">UPI Gateway Timeout Spike (Node-04)</span>
                    <span className="text-[13px] text-[#475569]">46 failed checkouts · ₹1,18,400 impacted</span>
                  </div>
                  <button className="shrink-0 px-3 py-1.5 rounded bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] text-[12px] font-medium">Inspect</button>
                </li>
                <li className="p-3 rounded border border-[#E2E8F0] dark:border-[#1E293B] flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] text-[12px] font-medium">P1 URGENT</span>
                      <span className="font-mono text-[12px] text-[#64748B] tabular-nums">14m ago</span>
                    </div>
                    <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">Velocity Fraud Rule Triggered (#F-209)</span>
                    <span className="text-[13px] text-[#475569]">5 rapid high-ticket attempts on Merchant #412</span>
                  </div>
                  <button className="shrink-0 px-3 py-1.5 rounded border border-[#E2E8F0] text-[12px] font-medium hover:bg-[#F1F5F9]">Freeze</button>
                </li>
                <li className="p-3 rounded border border-[#E2E8F0] dark:border-[#1E293B] flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] text-[12px] font-medium">P1 SLA</span>
                      <span className="font-mono text-[12px] text-[#475569] tabular-nums">29m ago</span>
                    </div>
                    <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">Settlement Webhook Retry Queue &gt; 500</span>
                    <span className="text-[13px] text-[#475569]">Partner bank callback delayed</span>
                  </div>
                  <button className="shrink-0 px-3 py-1.5 rounded border border-[#E2E8F0] text-[12px] font-medium hover:bg-[#F1F5F9]">Flush</button>
                </li>
              </ul>
            </article>

            {/* Recommended Actions */}
            <article className="xl:col-span-4 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-3">
                <header className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                  <h2 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Recommended Actions</h2>
                  <span className="text-[12px] font-medium text-[#1D4ED8]">AI Prioritized</span>
                </header>
                <div className="p-3 rounded bg-[#F1F5F9] dark:bg-[#1E293B] flex flex-col gap-2">
                  <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">1. Switch UPI Traffic to PayU Failover</span>
                  <p className="text-[13px] text-[#475569]">Eliminates 37% of active payment failures immediately.</p>
                  <button
                    type="button"
                    onClick={() => setDeployLabel("Failover Deployed ✓")}
                    className={`self-start px-3 py-1.5 rounded text-[12px] font-medium transition-colors ${deployLabel.includes("✓") ? "bg-[#16A34A] text-white" : "bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827]"}`}
                  >
                    {deployLabel}
                  </button>
                </div>
                <div className="p-3 rounded bg-[#F1F5F9] dark:bg-[#1E293B] flex flex-col gap-2">
                  <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">2. Sign Off Refund Batch #409</span>
                  <p className="text-[13px] text-[#475569]">SLA deadline expires in 22 minutes (₹1,12,000).</p>
                  <button
                    type="button"
                    onClick={() => setBatchLabel("Batch Approved ✓")}
                    className="self-start px-3 py-1.5 rounded border border-[#E2E8F0] bg-white text-[12px] font-medium"
                  >
                    {batchLabel}
                  </button>
                </div>
              </div>
            </article>

            {/* Operational Risk Chart */}
            <article className="xl:col-span-3 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col justify-between gap-3">
              <header className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Operational Risk</h2>
                <span className="text-[12px] font-medium text-[#B91C1C]">Elevated</span>
              </header>
              <svg viewBox="0 0 220 140" className="w-full h-36 overflow-visible" aria-label="Operational risk score over 6 hours">
                <line x1="0" y1="115" x2="220" y2="115" stroke="#E2E8F0" />
                <rect x="10" y="75" width="24" height="40" rx="3" fill="#94A3B8" />
                <rect x="46" y="65" width="24" height="50" rx="3" fill="#94A3B8" />
                <rect x="82" y="52" width="24" height="63" rx="3" fill="#F59E0B" />
                <rect x="118" y="38" width="24" height="77" rx="3" fill="#F59E0B" />
                <rect x="154" y="20" width="24" height="95" rx="3" fill="#EF4444" />
                <rect x="190" y="26" width="24" height="89" rx="3" fill="#EF4444" />
                <text x="10" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">09h</text>
                <text x="46" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">10h</text>
                <text x="82" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">11h</text>
                <text x="118" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">12h</text>
                <text x="154" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">13h</text>
                <text x="190" y="132" className="fill-[#64748B] text-[10px]" fontSize="10">14h</text>
              </svg>
              <p className="text-[13px] text-[#64748B]">Risk index peaked at 84/100 due to gateway latency + SLA backlog.</p>
            </article>
          </section>

          {/* Pending Approvals + Overdue Tasks */}
          <section aria-label="Pending Approvals and Overdue Tasks" className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Pending Approvals (23)</h2>
                <span className="text-[12px] font-medium text-[#475569]">Time-sensitive</span>
              </header>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F1F5F9] dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#1E293B]">
                    <tr>
                      {["Request", "Amount", "SLA", "Action"].map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 text-[12px] font-medium text-[#475569]">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                    {[
                      { name: "Refund Batch #409", amount: "₹1,12,000", sla: "22m left", slaColor: "bg-[#FEF2F2] text-[#B91C1C]", i: 0 },
                      { name: "Vendor Payout #VP-88", amount: "₹2,45,000", sla: "1h 10m left", slaColor: "bg-[#FFFBEB] text-[#B45309]", i: 1 },
                      { name: "Enterprise Credit Limit Override", amount: "₹1,25,000", sla: "3h left", slaColor: "bg-[#EFF6FF] text-[#1D4ED8]", i: 2 },
                    ].map(({ name, amount, sla, slaColor, i }) => (
                      <tr key={i}>
                        <td className="px-4 py-3 text-[13px] font-medium text-[#111827] dark:text-[#F8FAFC]">{name}</td>
                        <td className="px-4 py-3 text-[13px] tabular-nums text-[#111827] dark:text-[#F8FAFC]">{amount}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded text-[12px] font-medium tabular-nums ${slaColor}`}>{sla}</span></td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleApproval(i)}
                            className="px-3 py-1 rounded bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] text-[12px] font-medium"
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

            <article className="xl:col-span-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                <h2 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">Overdue Tasks (14)</h2>
                <span className="text-[12px] font-medium text-[#B91C1C]">Escalated</span>
              </header>
              <ul className="flex flex-col gap-2">
                {[
                  { title: "KYC Compliance Sign-off (#KYC-91)", sub: "Overdue by 2h 15m · Risk Team", action: "Resolve", i: 0 },
                  { title: "Chargeback Evidence Upload (#CB-44)", sub: "Overdue by 1h 05m · Finance", action: "Upload", i: 1 },
                  { title: "API Key Rotation — Legacy Partner", sub: "Overdue by 45m · Security", action: "Rotate", i: 2 },
                ].map(({ title, sub, action, i }) => (
                  <li key={i} className={`flex items-center justify-between py-3 ${i < 2 ? "border-b border-[#E2E8F0] dark:border-[#1E293B]" : ""}`}>
                    <div>
                      <p className="text-[13px] font-medium text-[#111827] dark:text-[#F8FAFC]">{title}</p>
                      <p className="text-[13px] text-[#64748B]">{sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleResolve(i, action)}
                      className="px-3 py-1 rounded border border-[#E2E8F0] text-[12px] font-medium hover:bg-[#F1F5F9]"
                    >
                      {resolves[i]}
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* Feedback */}
          <section aria-label="Workspace Feedback" className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-[#111827] dark:text-[#F8FAFC]">Did this workspace help you accomplish your task?</span>
              <span className="text-[13px] text-[#64748B]">Your feedback helps MORPH AI improve future workspace arrangements.</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFeedback("helpful")}
                className={`px-3 py-1.5 rounded border text-[12px] font-medium transition-colors ${feedback === "helpful" ? "bg-[#EFF6FF] border-[#3B82F6] text-[#1D4ED8]" : "border-[#E2E8F0]"}`}
              >
                Helpful
              </button>
              <button
                type="button"
                onClick={() => setFeedback("not-helpful")}
                className={`px-3 py-1.5 rounded border text-[12px] font-medium transition-colors ${feedback === "not-helpful" ? "bg-[#FEF2F2] border-[#EF4444] text-[#B91C1C]" : "border-[#E2E8F0]"}`}
              >
                Not Helpful
              </button>
              <button type="button" className="px-3 py-1.5 rounded border border-[#E2E8F0] text-[12px] font-medium">Pin Component</button>
              <button type="button" className="px-3 py-1.5 rounded border border-[#E2E8F0] text-[12px] font-medium">Hide Component</button>
              <button type="button" className="px-3 py-1.5 rounded bg-[#111827] dark:bg-[#F8FAFC] text-white dark:text-[#111827] text-[12px] font-medium">Save Preference</button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
