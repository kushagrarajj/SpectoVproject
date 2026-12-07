"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const customers = [
  { name: "Aarav Mehta",     email: "aarav@mehtacorp.in",        clv: "₹1,42,000", lastPurchase: "41 days ago", orders: 38, segment: "Enterprise VIP",  status: "Inactive 30d+", avgOrder: "₹3,736", insight: "Typically reorders every 18 days. Recommend priority account check-in with Q4 volume incentive." },
  { name: "Divya Krishnan",  email: "divya@krishtech.io",        clv: "₹1,18,500", lastPurchase: "36 days ago", orders: 29, segment: "Enterprise VIP",  status: "Inactive 30d+", avgOrder: "₹4,086", insight: "High engagement in Q2. Last order was software licenses. Likely to convert on renewal outreach." },
  { name: "Kabir Bedi",      email: "kabir@bediventures.in",     clv: "₹84,200",   lastPurchase: "33 days ago", orders: 22, segment: "Growth Loyalist", status: "Inactive 30d+", avgOrder: "₹3,827", insight: "Growth trajectory stalled. Competitive offer or loyalty reward could re-activate." },
  { name: "Nandini Iyer",    email: "nandini@iyerlogistics.com", clv: "₹76,900",   lastPurchase: "49 days ago", orders: 19, segment: "Enterprise VIP",  status: "Inactive 30d+", avgOrder: "₹4,047", insight: "Longest inactive in VIP cohort. Flag for account manager escalation immediately." },
];

const segColors: Record<string, string> = {
  "Enterprise VIP":  "bg-electric-blue-soft text-electric-blue-text",
  "Growth Loyalist": "bg-success-soft text-success-text",
};

export default function CustomerIntelligence() {
  const [selected, setSelected] = useState(customers[0]);
  const [fb, setFb] = useState<string | null>(null);
  const [segment, setSegment] = useState("All Segments");

  const filtered = segment === "All Segments" ? customers : customers.filter(c => c.segment === segment);

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background font-body">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header title="Customer Intelligence" breadcrumb="High-Value Retention" notificationCount={3} />

        <main className="p-6 flex flex-col gap-5">

          {/* AI Command Bar */}
          <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-electric-blue-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-electric-blue-text">auto_awesome</span>
              </div>
              <input defaultValue="Find our most valuable customers." className="flex-1 bg-transparent border-0 text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none" readOnly />
              <div className="flex items-center gap-2">
                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border text-[13px] font-medium hover:bg-light-surface-subtle">
                  <span className="material-symbols-outlined text-[16px]">undo</span>
                  Undo Transformation
                </button>
                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium">
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  Export Report
                </button>
              </div>
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-soft text-success-text text-[12px] font-medium">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Workspace successfully adapted
                </span>
                <p className="text-[13px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                  Your objective has been identified as customer intelligence. High-value inactive accounts, CLV segmentation, and profile insights have been prioritized.
                </p>
              </div>
            </div>
          </section>

          {/* Title */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-semibold text-light-on-background dark:text-dark-on-background">Customer Intelligence</h1>
              <p className="text-[14px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle mt-0.5">Discover high-value customers who may need attention.</p>
            </div>
            <div className="inline-flex items-center gap-2 p-1 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg text-[13px] font-medium">
              {["Overview","Segments","Customer List","Customer Details"].map((tab, i) => (
                <span key={tab} className={`flex items-center gap-1 ${i === 0 ? "px-3 py-1 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary" : "px-3 py-1 text-light-secondary"}`}>
                  {i > 0 && <span className="text-light-muted mr-1">→</span>}{tab}
                </span>
              ))}
            </div>
          </div>

          {/* KPIs */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Customers",          icon: "groups",                   value: "12,450",   badge: "+4.2%",       badgeColor: "bg-success-soft text-success-text" },
              { label: "High-value Customers",      icon: "workspace_premium",        value: "860",      badge: "Top 6.9%",    badgeColor: "bg-electric-blue-soft text-electric-blue-text" },
              { label: "Inactive Customers (30d+)", icon: "schedule",                 value: "124",      badge: "Focus Cohort",badgeColor: "bg-warning-soft text-warning-text" },
              { label: "Average Lifetime Value",    icon: "account_balance_wallet",   value: "₹18,500",  badge: "+9.1% YoY",   badgeColor: "bg-success-soft text-success-text" },
            ].map(({ label, icon, value, badge, badgeColor }) => (
              <article key={label} className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-2">
                <header className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-light-secondary dark:text-dark-secondary">{label}</span>
                  <span className="material-symbols-outlined text-[18px] text-light-muted">{icon}</span>
                </header>
                <p className="text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">{value}</p>
                <span className={`self-start px-2 py-0.5 rounded text-[11px] font-medium ${badgeColor}`}>{badge}</span>
              </article>
            ))}
          </section>

          {/* Charts row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Segmentation */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Customer Segmentation</h2>
                <span className="text-[12px] text-light-muted">By Revenue</span>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Enterprise VIP",   sub: "860 (52% rev)",   w: "52%", color: "bg-electric-blue" },
                  { label: "Growth Loyalists", sub: "3,420 (31% rev)", w: "31%", color: "bg-success" },
                  { label: "Standard Active",  sub: "8,170 (17% rev)", w: "17%", color: "bg-light-muted" },
                ].map(({ label, sub, w, color }) => (
                  <div key={label}>
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="font-medium text-light-on-surface dark:text-dark-on-surface">{label}</span>
                      <span className="text-light-muted">{sub}</span>
                    </div>
                    <div className="h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                      <div className={`h-full rounded-full ${color}`} style={{ width: w }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* CLV Distribution */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">CLV Distribution</h2>
                <span className="text-[12px] text-light-muted">₹10k – ₹2L+</span>
              </div>
              <svg viewBox="0 0 220 100" className="w-full h-24">
                {[
                  { x: 10, h: 30, color: "#94A3B8" },
                  { x: 50, h: 55, color: "#3B82F6" },
                  { x: 90, h: 70, color: "#3B82F6" },
                  { x: 130, h: 45, color: "#F59E0B" },
                  { x: 170, h: 25, color: "#EF4444" },
                ].map(({ x, h, color }, i) => (
                  <rect key={i} x={x} y={90 - h} width="30" height={h} rx="3" fill={color} fillOpacity="0.8" />
                ))}
                {["<10k","10–25k","25–50k","50–1L","1L+"].map((l, i) => (
                  <text key={l} x={i * 40 + 10} y="98" fontSize="8" fill="#94A3B8">{l}</text>
                ))}
              </svg>
            </article>

            {/* Purchase Activity */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Purchase Activity (30d)</h2>
                <span className="text-[12px] text-light-muted">VIP Cohort</span>
              </div>
              <svg viewBox="0 0 220 100" className="w-full h-24">
                <defs>
                  <linearGradient id="cust" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,70 L35,55 L70,60 L105,40 L140,45 L175,30 L210,20" stroke="#3B82F6" strokeWidth="2" fill="none" />
                <path d="M0,70 L35,55 L70,60 L105,40 L140,45 L175,30 L210,20 L210,90 L0,90 Z" fill="url(#cust)" />
                {["W1","W2","W3","W4","W5","Now"].map((w, i) => (
                  <text key={w} x={i * 35 + 5} y="98" fontSize="9" fill="#94A3B8">{w}</text>
                ))}
              </svg>
            </article>
          </section>

          {/* Customer Table + Profile */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Table */}
            <div className="xl:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  {["All Segments","Enterprise VIP","Growth Loyalist"].map(s => (
                    <button
                      key={s}
                      onClick={() => setSegment(s)}
                      className={`px-3 py-1 rounded-lg text-[12px] font-medium border transition-colors ${segment === s ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent" : "border-light-border hover:bg-light-surface-subtle"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <span className="text-[12px] text-light-muted">Sorted by Lifetime Value (High → Low)</span>
              </header>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle">
                    <tr>
                      {["Customer Name","Email","Lifetime Value","Last Purchase","Orders","Segment","Status"].map(h => (
                        <th key={h} className="px-4 py-2.5 text-[11px] font-medium text-light-secondary whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {filtered.map(c => (
                      <tr
                        key={c.email}
                        onClick={() => setSelected(c)}
                        className={`cursor-pointer hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle ${selected.email === c.email ? "bg-electric-blue-soft dark:bg-dark-surface-subtle" : ""}`}
                      >
                        <td className="px-4 py-2.5 text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">{c.name}</td>
                        <td className="px-4 py-2.5 text-[12px] text-light-muted">{c.email}</td>
                        <td className="px-4 py-2.5 text-[13px] font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface">{c.clv}</td>
                        <td className="px-4 py-2.5 text-[13px] text-light-secondary">{c.lastPurchase}</td>
                        <td className="px-4 py-2.5 text-[13px] tabular-nums text-light-on-surface dark:text-dark-on-surface">{c.orders}</td>
                        <td className="px-4 py-2.5">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${segColors[c.segment]}`}>{c.segment}</span>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded bg-warning-soft text-warning-text text-[11px] font-medium">{c.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Customer Profile */}
            <article className="xl:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">{selected.name}</h2>
                  <p className="text-[13px] text-light-muted mt-0.5">{selected.email}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${segColors[selected.segment]}`}>{selected.segment}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Lifetime Value", selected.clv],
                  ["Total Orders",   String(selected.orders)],
                  ["Last Purchase",  selected.lastPurchase],
                  ["Avg Order Value",selected.avgOrder],
                ].map(([k, v]) => (
                  <div key={k} className="bg-light-surface-subtle dark:bg-dark-surface-subtle rounded-lg p-3">
                    <p className="text-[11px] font-medium text-light-muted">{k}</p>
                    <p className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface mt-0.5 tabular-nums">{v}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-electric-blue-soft border border-electric-blue/20">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-electric-blue-text mt-0.5 shrink-0">auto_awesome</span>
                  <p className="text-[13px] text-electric-blue-text"><strong>AI Insight:</strong> {selected.insight}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium">Purchase History</button>
                <button className="flex-1 py-2 rounded-lg border border-light-border text-[13px] font-medium hover:bg-light-surface-subtle">View Profile</button>
              </div>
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
                  className={`px-3 py-1.5 rounded-lg border text-[12px] font-medium transition-colors ${fb === label ? (label === "Helpful" ? "bg-success-soft border-success text-success-text" : label === "Not Helpful" ? "bg-danger-soft border-danger text-danger-text" : "bg-electric-blue-soft border-electric-blue text-electric-blue-text") : "border-light-border hover:bg-light-surface-subtle"}`}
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
