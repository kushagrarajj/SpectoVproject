"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const kpis = [
  { label: "Total Revenue", icon: "payments", value: "₹48,92,400", delta: "+12.4%", deltaColor: "text-success-text" },
  { label: "Total Transactions", icon: "swap_horiz", value: "1,632", delta: "+8.1%", deltaColor: "text-success-text" },
  { label: "Successful", icon: "check_circle", value: "1,508", delta: "92.4%", deltaColor: "text-success-text" },
  { label: "Failed", icon: "cancel", value: "124", delta: "7.6%", deltaColor: "text-danger-text" },
  { label: "Active Customers", icon: "people", value: "12,450", delta: "+4.2%", deltaColor: "text-success-text" },
  { label: "Conversion Rate", icon: "trending_up", value: "3.84%", delta: "+0.3%", deltaColor: "text-success-text" },
];

const recentTxns = [
  { id: "TXN-98412", customer: "Ananya Sharma", amount: "₹18,400", status: "Settled" },
  { id: "TXN-98411", customer: "Vikramaditya Rao", amount: "₹42,000", status: "Failed" },
  { id: "TXN-98410", customer: "Priya Nair", amount: "₹9,750", status: "Settled" },
  { id: "TXN-98409", customer: "Karan Malhotra", amount: "₹27,500", status: "Failed" },
];

const notifications = [
  { icon: "warning", color: "text-warning", text: "UPI Gateway Latency Spike", sub: "2m ago · Node-04" },
  { icon: "person_search", color: "text-electric-blue", text: "124 VIP Accounts Inactive 30d", sub: "18m ago · CRM Sync" },
  { icon: "check_circle", color: "text-success", text: "Daily Settlement Reconciled", sub: "1h ago · Batch #882" },
  { icon: "description", color: "text-light-muted", text: "ISO-27001 Audit Export Ready", sub: "3h ago · Compliance" },
];

const tasks = [
  { text: "Review Gateway Timeouts", sub: "Due in 30m", badge: "High", badgeColor: "bg-danger-soft text-danger-text" },
  { text: "Approve Refund Batch #409", sub: "₹1,12,000 total", badge: "Urgent", badgeColor: "bg-danger-soft text-danger-text" },
  { text: "Q4 VIP Retention Outreach", sub: "124 accounts", badge: "Normal", badgeColor: "bg-light-surface-subtle text-light-secondary" },
  { text: "Verify KYC Escalations", sub: "5 flagged entities", badge: "Urgent", badgeColor: "bg-danger-soft text-danger-text" },
];

export default function Dashboard() {
  const [cmdValue, setCmdValue] = useState("");

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background font-body">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header title="Overview" breadcrumb="Default Dashboard" />

        <main className="p-6 flex flex-col gap-5">

          {/* AI Command Bar */}
          <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-electric-blue-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-electric-blue-text">auto_awesome</span>
              </div>
              <input
                type="text"
                value={cmdValue}
                onChange={e => setCmdValue(e.target.value)}
                placeholder="Ask MORPH AI anything... ⌘K"
                className="flex-1 bg-transparent border-0 text-[14px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted focus:outline-none"
              />
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                Adapt Workspace
              </button>
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-medium text-light-muted">Suggested Actions:</span>
              <Link href="/transactions" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-danger-soft text-danger-text text-[12px] font-medium hover:bg-danger/10">
                <span className="material-symbols-outlined text-[14px]">error</span>
                Investigate today's failed transactions.
              </Link>
              <Link href="/customers" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue-soft text-electric-blue-text text-[12px] font-medium hover:bg-electric-blue/10">
                <span className="material-symbols-outlined text-[14px]">person_search</span>
                Find our most valuable customers.
              </Link>
              <Link href="/operations" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-soft text-warning-text text-[12px] font-medium hover:bg-warning/10">
                <span className="material-symbols-outlined text-[14px]">warning</span>
                Show me everything requiring immediate attention.
              </Link>
            </div>
          </section>

          {/* Page heading */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-[24px] font-semibold text-light-on-background dark:text-dark-on-background">Good morning, welcome back.</h1>
              <p className="text-[14px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle mt-0.5">Your business overview at a glance.</p>
            </div>
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border text-[13px] font-medium text-light-secondary hover:bg-light-surface-subtle">
              <span className="material-symbols-outlined text-[16px]">tune</span>
              Customize Layout
            </button>
          </div>

          {/* KPI strip */}
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpis.map(({ label, icon, value, delta, deltaColor }) => (
              <article key={label} className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-col gap-2">
                <header className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-light-secondary dark:text-dark-secondary">{label}</span>
                  <span className="material-symbols-outlined text-[16px] text-light-muted">{icon}</span>
                </header>
                <p className="text-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums leading-tight">{value}</p>
                <span className={`text-[12px] font-medium ${deltaColor}`}>{delta}</span>
              </article>
            ))}
          </section>

          {/* Charts row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Revenue Trend */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Revenue Trend</h2>
                  <p className="text-[12px] text-light-muted mt-0.5">Last 7 days (₹ Lakhs)</p>
                </div>
                <span className="text-[12px] font-medium text-success-text">+12.4% vs prev</span>
              </div>
              <svg viewBox="0 0 280 100" className="w-full h-24">
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,80 L40,65 L80,55 L120,45 L160,35 L200,25 L240,15 L280,10" stroke="#3B82F6" strokeWidth="2" fill="none" />
                <path d="M0,80 L40,65 L80,55 L120,45 L160,35 L200,25 L240,15 L280,10 L280,100 L0,100 Z" fill="url(#rev)" />
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
                  <text key={d} x={i * 40 + 10} y="98" fontSize="9" fill="#94A3B8">{d}</text>
                ))}
              </svg>
            </article>

            {/* Transaction Activity */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Transaction Activity</h2>
                  <p className="text-[12px] text-light-muted mt-0.5">Successful vs Failed (Today)</p>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success inline-block" />Success</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-danger inline-block" />Failed</span>
                </div>
              </div>
              <svg viewBox="0 0 280 100" className="w-full h-24">
                {[0, 40, 80, 120, 160, 200, 240].map((x, i) => {
                  const hS = [30, 50, 45, 65, 55, 70, 60][i];
                  const hF = [8, 12, 6, 15, 10, 8, 12][i];
                  return (
                    <g key={x}>
                      <rect x={x + 2} y={100 - hS} width="16" height={hS} rx="2" fill="#16A34A" fillOpacity="0.8" />
                      <rect x={x + 20} y={100 - hF} width="16" height={hF} rx="2" fill="#EF4444" fillOpacity="0.8" />
                    </g>
                  );
                })}
                {["04:00", "08:00", "10:00", "12:00", "14:00", "16:00"].map((t, i) => (
                  <text key={t} x={i * 46 + 2} y="98" fontSize="8" fill="#94A3B8">{t}</text>
                ))}
              </svg>
            </article>

            {/* Customer Growth */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Customer Growth</h2>
                  <p className="text-[12px] text-light-muted mt-0.5">Monthly active cohort</p>
                </div>
                <span className="text-[12px] font-medium text-success-text">+510 new</span>
              </div>
              <svg viewBox="0 0 280 100" className="w-full h-24">
                {[0, 46, 92, 138, 184, 230].map((x, i) => {
                  const h = [40, 48, 55, 62, 70, 80][i];
                  return <rect key={x} x={x + 5} y={100 - h} width="34" height={h} rx="3" fill="#3B82F6" fillOpacity={0.5 + i * 0.1} />;
                })}
                {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => (
                  <text key={m} x={i * 46 + 10} y="98" fontSize="9" fill="#94A3B8">{m}</text>
                ))}
              </svg>
            </article>
          </section>

          {/* Bottom row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Recent Transactions */}
            <div className="lg:col-span-1 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <div>
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Recent Transactions</h2>
                  <p className="text-[12px] text-light-muted">Latest payment events across gateways</p>
                </div>
                <Link href="/transactions" className="text-[12px] font-medium text-electric-blue-text hover:underline">View Failures</Link>
              </header>
              <table className="w-full text-left">
                <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <tr>
                    {["Transaction ID", "Customer", "Amount", "Status"].map(h => (
                      <th key={h} className="px-4 py-2.5 text-[11px] font-medium text-light-secondary">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border">
                  {recentTxns.map(({ id, customer, amount, status }) => (
                    <tr key={id} className="hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle">
                      <td className="px-4 py-2.5 font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface">{id}</td>
                      <td className="px-4 py-2.5 text-[13px] text-light-on-surface dark:text-dark-on-surface">{customer}</td>
                      <td className="px-4 py-2.5 text-[13px] tabular-nums text-light-on-surface dark:text-dark-on-surface">{amount}</td>
                      <td className="px-4 py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${status === "Settled" ? "bg-success-soft text-success-text" : "bg-danger-soft text-danger-text"}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Notifications */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">System Notifications</h2>
                <span className="px-2 py-0.5 rounded bg-electric-blue-soft text-electric-blue-text text-[11px] font-medium">4 new</span>
              </header>
              <ul className="divide-y divide-light-border dark:divide-dark-border">
                {notifications.map(({ icon, color, text, sub }) => (
                  <li key={text} className="px-5 py-3 flex items-start gap-3 hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle">
                    <span className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${color}`}>{icon}</span>
                    <div>
                      <p className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">{text}</p>
                      <p className="text-[12px] text-light-muted">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            {/* Pending Tasks */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Pending Tasks</h2>
                <span className="px-2 py-0.5 rounded bg-warning-soft text-warning-text text-[11px] font-medium">14 due</span>
              </header>
              <ul className="divide-y divide-light-border dark:divide-dark-border">
                {tasks.map(({ text, sub, badge, badgeColor }) => (
                  <li key={text} className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle">
                    <div>
                      <p className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">{text}</p>
                      <p className="text-[12px] text-light-muted">{sub}</p>
                    </div>
                    <span className={`shrink-0 px-2 py-0.5 rounded text-[11px] font-medium ${badgeColor}`}>{badge}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

        </main>
      </div>
    </div>
  );
}
