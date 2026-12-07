"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function UrgentOperations() {
  const [deployLabel, setDeployLabel]   = useState("Deploy Failover");
  const [batchLabel,  setBatchLabel]    = useState("Approve Batch");
  const [approvals,   setApprovals]     = useState(["Approve", "Approve", "Review"]);
  const [resolves,    setResolves]      = useState(["Resolve", "Upload", "Rotate"]);
  const [fb,          setFb]            = useState<string | null>(null);

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background font-body">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header title="Operations Command Centre" breadcrumb="Immediate Attention" notificationCount={8} />

        <main className="p-6 flex flex-col gap-5">

          {/* AI Command Bar */}
          <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-electric-blue-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-electric-blue-text">auto_awesome</span>
              </div>
              <input defaultValue="Show me everything that needs immediate attention." className="flex-1 bg-transparent border-0 text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none" readOnly />
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border text-[13px] font-medium hover:bg-light-surface-subtle">
                <span className="material-symbols-outlined text-[16px]">undo</span>
                Undo Transformation
              </button>
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-soft text-success-text text-[12px] font-medium">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Workspace successfully adapted
                </span>
                <p className="text-[13px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                  Your objective has been identified as urgent operations. Critical alerts, overdue tasks, and pending approvals have been surfaced first.
                </p>
              </div>
              <button className="text-[12px] font-medium text-electric-blue-text hover:underline">Restore Original Dashboard</button>
            </div>
          </section>

          {/* Title + tab nav */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-semibold text-light-on-background dark:text-dark-on-background">Operations Command Centre</h1>
              <p className="text-[14px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle mt-0.5">Critical issues requiring your attention.</p>
            </div>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg">
              {["Alerts (8)","Pending Actions (23)","Risks (5)","Resolution"].map((tab, i) => (
                <span key={tab} className="flex items-center gap-1">
                  {i > 0 && <span className="text-light-muted text-[12px]">→</span>}
                  <span className={`px-3 py-1 rounded-md text-[13px] font-medium ${i === 0 ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary" : "text-light-secondary"}`}>
                    {tab}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* KPIs */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Critical Alerts",    icon: "notification_important", value: "8",  badge: "P0 / P1",      border: "border-danger",        badgeColor: "bg-danger-soft text-danger-text",          labelColor: "text-danger-text" },
              { label: "Overdue Tasks",       icon: "alarm",                  value: "14", badge: "SLA Breached", border: "border-warning",       badgeColor: "bg-warning-soft text-warning-text",        labelColor: "text-warning-text" },
              { label: "Pending Approvals",   icon: "fact_check",             value: "23", badge: "₹4.8L Value",  border: "border-light-border dark:border-dark-border", badgeColor: "bg-electric-blue-soft text-electric-blue-text", labelColor: "text-light-secondary dark:text-dark-secondary" },
              { label: "High-risk Events",    icon: "shield",                 value: "5",  badge: "Escalated",    border: "border-light-border dark:border-dark-border", badgeColor: "bg-danger-soft text-danger-text",          labelColor: "text-light-secondary dark:text-dark-secondary" },
            ].map(({ label, icon, value, badge, border, badgeColor, labelColor }) => (
              <article key={label} className={`bg-light-surface dark:bg-dark-surface border ${border} rounded-xl p-5 shadow-sm flex flex-col gap-2`}>
                <header className="flex items-center justify-between">
                  <h2 className={`text-[13px] font-medium ${labelColor}`}>{label}</h2>
                  <span className={`material-symbols-outlined text-[18px] ${labelColor}`}>{icon}</span>
                </header>
                <div className="flex items-baseline justify-between">
                  <p className="text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">{value}</p>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${badgeColor}`}>{badge}</span>
                </div>
              </article>
            ))}
          </section>

          {/* Triage grid */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">

            {/* Priority Alerts */}
            <article className="xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between pb-3 border-b border-light-border dark:border-dark-border">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Priority Alerts</h2>
                <span className="px-2 py-0.5 rounded bg-danger-soft text-danger-text text-[11px] font-medium">Live Feed</span>
              </header>
              <ul className="flex flex-col gap-3">
                {[
                  { priority: "P0 CRITICAL", priorityColor: "bg-danger-soft text-danger-text",   ago: "2m ago",  title: "UPI Gateway Timeout Spike (Node-04)",      sub: "46 failed checkouts · ₹1,18,400 impacted",         action: "Inspect",  actionStyle: "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary" },
                  { priority: "P1 URGENT",   priorityColor: "bg-warning-soft text-warning-text", ago: "14m ago", title: "Velocity Fraud Rule Triggered (#F-209)",   sub: "5 rapid high-ticket attempts on Merchant #412",    action: "Freeze",   actionStyle: "border border-light-border hover:bg-light-surface-subtle" },
                  { priority: "P1 SLA",      priorityColor: "bg-warning-soft text-warning-text", ago: "29m ago", title: "Settlement Webhook Retry Queue > 500",     sub: "Partner bank callback delayed",                    action: "Flush",    actionStyle: "border border-light-border hover:bg-light-surface-subtle" },
                ].map(({ priority, priorityColor, ago, title, sub, action, actionStyle }) => (
                  <li key={title} className="p-3 rounded-lg border border-light-border dark:border-dark-border flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${priorityColor}`}>{priority}</span>
                        <span className="font-mono text-[11px] text-light-muted tabular-nums">{ago}</span>
                      </div>
                      <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">{title}</span>
                      <span className="text-[13px] text-light-secondary dark:text-dark-secondary">{sub}</span>
                    </div>
                    <button className={`shrink-0 px-3 py-1.5 rounded-lg text-[12px] font-medium ${actionStyle}`}>{action}</button>
                  </li>
                ))}
              </ul>
            </article>

            {/* Recommended Actions */}
            <article className="xl:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between pb-3 border-b border-light-border dark:border-dark-border">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Recommended Actions</h2>
                <span className="text-[12px] font-medium text-electric-blue-text">AI Prioritized</span>
              </header>
              <div className="p-3 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">1. Switch UPI Traffic to PayU Failover</span>
                <p className="text-[13px] text-light-secondary dark:text-dark-secondary">Eliminates 37% of active payment failures immediately.</p>
                <button
                  onClick={() => setDeployLabel("Failover Deployed ✓")}
                  className={`self-start px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${deployLabel.includes("✓") ? "bg-success text-white" : "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"}`}
                >
                  {deployLabel}
                </button>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">2. Sign Off Refund Batch #409</span>
                <p className="text-[13px] text-light-secondary dark:text-dark-secondary">SLA deadline expires in 22 minutes (₹1,12,000).</p>
                <button
                  onClick={() => setBatchLabel("Batch Approved ✓")}
                  className="self-start px-3 py-1.5 rounded-lg border border-light-border bg-light-surface text-[12px] font-medium hover:bg-light-surface-subtle"
                >
                  {batchLabel}
                </button>
              </div>
            </article>

            {/* Risk Chart */}
            <article className="xl:col-span-3 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Operational Risk</h2>
                <span className="text-[12px] font-medium text-danger-text">Elevated</span>
              </header>
              <svg viewBox="0 0 220 140" className="w-full h-36 overflow-visible">
                <line x1="0" y1="115" x2="220" y2="115" stroke="#E2E8F0" />
                {[
                  { x: 10, h: 40, fill: "#94A3B8", label: "09h" },
                  { x: 46, h: 50, fill: "#94A3B8", label: "10h" },
                  { x: 82, h: 63, fill: "#F59E0B", label: "11h" },
                  { x: 118, h: 77, fill: "#F59E0B", label: "12h" },
                  { x: 154, h: 95, fill: "#EF4444", label: "13h" },
                  { x: 190, h: 89, fill: "#EF4444", label: "14h" },
                ].map(({ x, h, fill, label }) => (
                  <g key={label}>
                    <rect x={x} y={115 - h} width="24" height={h} rx="3" fill={fill} />
                    <text x={x} y="132" fontSize="10" fill="#94A3B8">{label}</text>
                  </g>
                ))}
              </svg>
              <p className="text-[12px] text-light-muted">Risk index peaked at 84/100 due to gateway latency + SLA backlog.</p>
            </article>
          </section>

          {/* Approvals + Overdue */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Pending Approvals (23)</h2>
                <span className="text-[12px] text-light-secondary">Time-sensitive</span>
              </header>
              <table className="w-full text-left">
                <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <tr>
                    {["Request","Amount","SLA","Action"].map(h => (
                      <th key={h} className="px-5 py-3 text-[11px] font-medium text-light-secondary">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border">
                  {[
                    { name: "Refund Batch #409",             amount: "₹1,12,000", sla: "22m left",    slaBadge: "bg-danger-soft text-danger-text",          i: 0 },
                    { name: "Vendor Payout #VP-88",           amount: "₹2,45,000", sla: "1h 10m left", slaBadge: "bg-warning-soft text-warning-text",        i: 1 },
                    { name: "Enterprise Credit Limit Override",amount: "₹1,25,000", sla: "3h left",     slaBadge: "bg-electric-blue-soft text-electric-blue-text", i: 2 },
                  ].map(({ name, amount, sla, slaBadge, i }) => (
                    <tr key={i}>
                      <td className="px-5 py-3 text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">{name}</td>
                      <td className="px-5 py-3 text-[13px] tabular-nums text-light-on-surface dark:text-dark-on-surface">{amount}</td>
                      <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded text-[11px] font-medium tabular-nums ${slaBadge}`}>{sla}</span></td>
                      <td className="px-5 py-3">
                        <button
                          onClick={() => setApprovals(p => p.map((v, idx) => idx === i ? "Approved ✓" : v))}
                          className="px-3 py-1 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-medium"
                        >
                          {approvals[i]}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <article className="xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between pb-3 border-b border-light-border dark:border-dark-border">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Overdue Tasks (14)</h2>
                <span className="text-[12px] font-medium text-danger-text">Escalated</span>
              </header>
              <ul className="flex flex-col gap-1">
                {[
                  { title: "KYC Compliance Sign-off (#KYC-91)", sub: "Overdue by 2h 15m · Risk Team", action: "Resolve", i: 0 },
                  { title: "Chargeback Evidence Upload (#CB-44)", sub: "Overdue by 1h 05m · Finance", action: "Upload",  i: 1 },
                  { title: "API Key Rotation — Legacy Partner",   sub: "Overdue by 45m · Security",   action: "Rotate",  i: 2 },
                ].map(({ title, sub, action, i }) => (
                  <li key={i} className={`flex items-center justify-between py-3 ${i < 2 ? "border-b border-light-border dark:border-dark-border" : ""}`}>
                    <div>
                      <p className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">{title}</p>
                      <p className="text-[12px] text-light-muted">{sub}</p>
                    </div>
                    <button
                      onClick={() => setResolves(p => p.map((v, idx) => idx === i ? `${action} ✓` : v))}
                      className="shrink-0 ml-3 px-3 py-1 rounded-lg border border-light-border text-[12px] font-medium hover:bg-light-surface-subtle"
                    >
                      {resolves[i]}
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* Feedback */}
          <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Did this workspace help you accomplish your task?</p>
              <p className="text-[13px] text-light-muted">Your feedback helps MORPH AI improve future workspace arrangements.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {["Helpful","Not Helpful","Pin Component","Hide Component"].map(label => (
                <button
                  key={label}
                  onClick={() => setFb(label)}
                  className={`px-3 py-1.5 rounded-lg border text-[12px] font-medium transition-colors ${
                    fb === label
                      ? label === "Helpful" ? "bg-electric-blue-soft border-electric-blue text-electric-blue-text"
                      : label === "Not Helpful" ? "bg-danger-soft border-danger text-danger-text"
                      : "bg-light-surface-subtle border-light-border"
                      : "border-light-border hover:bg-light-surface-subtle"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button className="px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-medium">Save Preference</button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
