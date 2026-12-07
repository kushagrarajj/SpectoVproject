"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const txns = [
  { id: "TXN-98411", customer: "Vikramaditya Rao",  amount: "₹42,000",  method: "UPI / Razorpay",    error: "GW_TIMEOUT_504",    time: "14:22:08", severity: "Critical" },
  { id: "TXN-98409", customer: "Karan Malhotra",    amount: "₹27,500",  method: "HDFC NetBanking",   error: "BANK_DECLINED_05",  time: "14:18:44", severity: "High" },
  { id: "TXN-98404", customer: "Meera Deshmukh",    amount: "₹64,200",  method: "Corporate Visa",    error: "GW_TIMEOUT_504",    time: "14:11:19", severity: "Critical" },
  { id: "TXN-98398", customer: "Siddharth Jain",    amount: "₹12,800",  method: "ICICI Debit",       error: "INSUFFICIENT_51",   time: "13:54:02", severity: "Medium" },
  { id: "TXN-98391", customer: "Neha Kulkarni",     amount: "₹31,000",  method: "UPI / PhonePe",     error: "AUTH_3DS_FAIL",     time: "13:42:55", severity: "High" },
];

const errors = [
  { label: "Payment Gateway Timeout", count: 46,  pct: "37.1%", w: "37%" },
  { label: "Insufficient Funds",      count: 31,  pct: "25.0%", w: "25%" },
  { label: "Bank Declined",           count: 24,  pct: "19.4%", w: "19%" },
  { label: "Network Error",           count: 14,  pct: "11.3%", w: "11%" },
  { label: "Authentication Failure",  count: 9,   pct: "7.2%",  w: "7%"  },
];

const sevColor: Record<string, string> = {
  Critical: "bg-danger-soft text-danger-text",
  High:     "bg-warning-soft text-warning-text",
  Medium:   "bg-electric-blue-soft text-electric-blue-text",
};

export default function TransactionInvestigation() {
  const [selected, setSelected] = useState(txns[0]);
  const [retried, setRetried] = useState(false);
  const [failoverDone, setFailoverDone] = useState(false);
  const [retrySent, setRetrySent] = useState(false);

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background font-body">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header title="Transaction Investigation" breadcrumb="Failed Transactions" notificationCount={3} />

        <main className="p-6 flex flex-col gap-5">

          {/* AI Command Bar */}
          <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-electric-blue-soft flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-electric-blue-text">auto_awesome</span>
              </div>
              <input defaultValue="Investigate today's failed transactions." className="flex-1 bg-transparent border-0 text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none" readOnly />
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
                  Your objective has been identified as transaction investigation. Financial failures and root-cause analysis have been prioritized.
                </p>
              </div>
              <button className="text-[12px] font-medium text-electric-blue-text hover:underline">Restore Original Dashboard</button>
            </div>
          </section>

          {/* Title + step nav */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-semibold text-light-on-background dark:text-dark-on-background">Transaction Investigation</h1>
              <p className="text-[14px] text-light-on-surface-subtle dark:text-dark-on-surface-subtle mt-0.5">Investigating today's payment failures.</p>
            </div>
            <div className="inline-flex items-center gap-2 p-1 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg text-[13px] font-medium">
              <span className="px-3 py-1 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">1. Failed Transactions</span>
              <span className="text-light-muted">→</span>
              <span className="px-3 py-1 text-light-secondary">2. Root Cause</span>
              <span className="text-light-muted">→</span>
              <span className="px-3 py-1 text-light-secondary">3. Related Events</span>
              <span className="text-light-muted">→</span>
              <span className="px-3 py-1 text-light-secondary">4. Resolution</span>
            </div>
          </div>

          {/* KPIs */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Failed Transactions", icon: "error",           value: "124",        badge: "+18 today",       borderColor: "border-danger" },
              { label: "Failed Amount",        icon: "currency_rupee",  value: "₹2,40,000",  badge: "At Risk",         borderColor: "border-warning" },
              { label: "Failure Rate",         icon: "trending_down",   value: "7.6%",       badge: "Threshold 3.0%",  borderColor: "border-danger" },
              { label: "Affected Customers",   icon: "person",          value: "89",         badge: "14 VIPs",         borderColor: "border-light-border dark:border-dark-border" },
            ].map(({ label, icon, value, badge, borderColor }) => (
              <article key={label} className={`bg-light-surface dark:bg-dark-surface border ${borderColor} rounded-xl p-5 shadow-sm flex flex-col gap-2`}>
                <header className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-light-secondary dark:text-dark-secondary">{label}</span>
                  <span className="material-symbols-outlined text-[18px] text-light-muted">{icon}</span>
                </header>
                <p className="text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">{value}</p>
                <span className="text-[12px] text-light-muted">{badge}</span>
              </article>
            ))}
          </section>

          {/* Table + Inspector */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Table */}
            <div className="xl:col-span-8 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-sm overflow-hidden">
              <header className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <select className="text-[13px] border border-light-border dark:border-dark-border rounded-lg px-3 py-1.5 bg-light-surface dark:bg-dark-surface outline-none">
                    <option>Today (Dec 4)</option>
                    <option>Last 24 Hours</option>
                    <option>Last 7 Days</option>
                  </select>
                  <select className="text-[13px] border border-light-border dark:border-dark-border rounded-lg px-3 py-1.5 bg-light-surface dark:bg-dark-surface outline-none">
                    <option>All Severities</option>
                    <option>Critical</option>
                    <option>High</option>
                    <option>Medium</option>
                  </select>
                </div>
                <button className="text-[12px] font-medium text-electric-blue-text border border-electric-blue rounded-lg px-3 py-1.5">Retry Eligible (38)</button>
              </header>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-light-surface-subtle dark:bg-dark-surface-subtle">
                    <tr>
                      {["Transaction ID","Customer","Amount","Payment Method","Error Code","Timestamp","Status"].map(h => (
                        <th key={h} className="px-4 py-2.5 text-[11px] font-medium text-light-secondary whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {txns.map(t => (
                      <tr
                        key={t.id}
                        onClick={() => setSelected(t)}
                        className={`cursor-pointer hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle ${selected.id === t.id ? "bg-electric-blue-soft dark:bg-dark-surface-subtle" : ""}`}
                      >
                        <td className="px-4 py-2.5 font-mono text-[12px] text-electric-blue-text">{t.id}</td>
                        <td className="px-4 py-2.5 text-[13px] text-light-on-surface dark:text-dark-on-surface">{t.customer}</td>
                        <td className="px-4 py-2.5 text-[13px] tabular-nums text-light-on-surface dark:text-dark-on-surface">{t.amount}</td>
                        <td className="px-4 py-2.5 text-[13px] text-light-secondary whitespace-nowrap">{t.method}</td>
                        <td className="px-4 py-2.5 font-mono text-[12px] text-danger-text">{t.error}</td>
                        <td className="px-4 py-2.5 font-mono text-[12px] text-light-muted tabular-nums">{t.time}</td>
                        <td className="px-4 py-2.5">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${sevColor[t.severity]}`}>{t.severity}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right panel: error dist + inspector */}
            <div className="xl:col-span-4 flex flex-col gap-4">
              {/* Error Distribution */}
              <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Error Distribution</h2>
                  <span className="text-[12px] text-light-muted">124 total</span>
                </div>
                <div className="flex flex-col gap-3">
                  {errors.map(({ label, count, pct, w }) => (
                    <div key={label}>
                      <div className="flex justify-between text-[12px] mb-1">
                        <span className="text-light-on-surface dark:text-dark-on-surface font-medium">{label}</span>
                        <span className="text-light-muted tabular-nums">{count} ({pct})</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                        <div className="h-full rounded-full bg-danger" style={{ width: w }} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Transaction Inspector */}
              <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Transaction Inspector</h2>
                  <span className="font-mono text-[12px] text-electric-blue-text">{selected.id}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    ["Customer", selected.customer],
                    ["Amount",   selected.amount],
                    ["Method",   selected.method],
                    ["Error Code", selected.error],
                    ["Timestamp",  selected.time + " IST"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-[12px] text-light-muted">{k}</span>
                      <span className={`text-[13px] font-medium text-right ${k === "Error Code" ? "font-mono text-danger-text" : "text-light-on-surface dark:text-dark-on-surface"}`}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium">Trace Root Cause</button>
                  <button
                    onClick={() => setRetried(true)}
                    className={`flex-1 py-2 rounded-lg border border-light-border text-[13px] font-medium transition-colors ${retried ? "bg-success text-white border-success" : "hover:bg-light-surface-subtle"}`}
                  >
                    {retried ? "Retried ✓" : "Trigger Retry"}
                  </button>
                </div>
              </article>
            </div>
          </section>

          {/* Root Cause */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <article className="bg-danger-soft border border-danger/30 rounded-xl p-5">
              <h2 className="text-[14px] font-semibold text-danger-text mb-2">Primary Root Cause Identified</h2>
              <p className="text-[13px] text-light-on-surface dark:text-dark-on-surface">
                Razorpay UPI acquiring node <strong>mumbai-prod-04</strong> experienced a 4,200ms p99 latency spike starting at 13:50 IST, causing 46 gateway timeout failures.
              </p>
              <p className="text-[13px] font-medium text-danger-text mt-2">Impact: ₹1,18,400 across 34 distinct customers.</p>
            </article>
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5">
              <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-2">Secondary Failure Drivers</h2>
              <ul className="text-[13px] text-light-secondary dark:text-dark-secondary space-y-1.5">
                <li>• HDFC NetBanking maintenance window triggered 24 issuer declines.</li>
                <li>• 31 consumer debit transactions failed due to insufficient balance.</li>
              </ul>
            </article>
          </section>

          {/* Related Events */}
          <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm">
            <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-3">Related System Events</h2>
            <ul className="flex flex-col gap-2">
              {[
                { time: "13:50:12", text: "UPI Gateway latency crossed 3,000ms SLA",        badge: "Critical", badgeColor: "bg-danger-soft text-danger-text" },
                { time: "14:04:40", text: "Automated circuit breaker flagged Node-04",       badge: "Warning",  badgeColor: "bg-warning-soft text-warning-text" },
                { time: "14:15:00", text: "Secondary PayU failover node warmed up",          badge: "Info",     badgeColor: "bg-electric-blue-soft text-electric-blue-text" },
              ].map(({ time, text, badge, badgeColor }) => (
                <li key={time} className="flex items-center gap-3 text-[13px]">
                  <span className="font-mono text-light-muted tabular-nums shrink-0">{time}</span>
                  <span className="text-light-on-surface dark:text-dark-on-surface">{text}</span>
                  <span className={`ml-auto px-2 py-0.5 rounded text-[11px] font-medium ${badgeColor}`}>{badge}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Resolution */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Recommended Resolution: Failover Routing</h2>
              <p className="text-[13px] text-light-secondary dark:text-dark-secondary">
                Route 100% of UPI traffic from mumbai-prod-04 to backup acquiring gateway PayU-IN until latency drops below 600ms.
              </p>
              <button
                onClick={() => setFailoverDone(true)}
                className={`self-start px-4 py-2 rounded-lg text-[13px] font-medium transition-colors ${failoverDone ? "bg-success text-white" : "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"}`}
              >
                {failoverDone ? "Failover Deployed ✓" : "Deploy Failover Route"}
              </button>
            </article>
            <article className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <h2 className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Customer Recovery Batch</h2>
              <p className="text-[13px] text-light-secondary dark:text-dark-secondary">
                Send automated one-tap payment retry links to 38 customers affected by gateway timeouts.
              </p>
              <button
                onClick={() => setRetrySent(true)}
                className={`self-start px-4 py-2 rounded-lg border border-light-border text-[13px] font-medium transition-colors ${retrySent ? "bg-success text-white border-success" : "hover:bg-light-surface-subtle"}`}
              >
                {retrySent ? "Links Sent ✓" : "Send Retry Links (38)"}
              </button>
            </article>
          </section>

          {/* Feedback */}
          <FeedbackBar />
        </main>
      </div>
    </div>
  );
}

function FeedbackBar() {
  const [fb, setFb] = useState<string | null>(null);
  return (
    <section className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">Did this workspace help you accomplish your task?</p>
        <p className="text-[13px] text-light-muted">Your feedback helps MORPH AI improve future workspace arrangements.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "helpful",     icon: "thumb_up",       label: "Helpful",         active: "bg-success-soft border-success text-success-text" },
          { id: "not-helpful", icon: "thumb_down",     label: "Not Helpful",     active: "bg-danger-soft border-danger text-danger-text" },
          { id: "pin",         icon: "push_pin",       label: "Pin Component",   active: "" },
          { id: "hide",        icon: "visibility_off", label: "Hide Component",  active: "" },
          { id: "customize",   icon: "tune",           label: "Customize Layout",active: "" },
        ].map(({ id, icon, label, active }) => (
          <button
            key={id}
            onClick={() => setFb(id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[12px] font-medium transition-colors ${fb === id && active ? active : "border-light-border hover:bg-light-surface-subtle"}`}
          >
            <span className="material-symbols-outlined text-[14px]">{icon}</span>
            {label}
          </button>
        ))}
        <button className="px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-medium">Save Preference</button>
      </div>
    </section>
  );
}
