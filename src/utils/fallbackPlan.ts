import { UIPlan, UIPlanSchema } from '../shared/uiPlan';

/**
 * Returns true when the query contains at least one payment/transaction-domain
 * term. Used to gate root-cause phrases ('why did', 'what caused') so they only
 * fire for payment topics, not for unrelated sentences that happen to contain
 * the same words (e.g. "Why did my birthday party fail?").
 */
function hasPaymentContext(q: string): boolean {
  return (
    q.includes('payment') ||
    q.includes('transaction') ||
    q.includes('gateway') ||
    q.includes('charge') ||
    q.includes('decline') ||
    q.includes('checkout') ||
    q.includes('refund') ||
    q.includes('transfer')
  );
}

/**
 * Returns true when the query contains at least one business/reporting term.
 * Used to gate the word 'prepare' in the analytics branch so that generic
 * sentences like "Prepare a birthday party" do not route to analytics.
 */
function hasReportingContext(q: string): boolean {
  return (
    q.includes('report') ||
    q.includes('business report') ||
    q.includes('weekly report') ||
    q.includes('monthly report') ||
    q.includes('financial report') ||
    q.includes('kpi report') ||
    q.includes('revenue analysis') ||
    q.includes('performance report') ||
    q.includes('analytics') ||
    q.includes('revenue') ||
    q.includes('forecast') ||
    q.includes('summary') ||
    q.includes('trend') ||
    q.includes('kpi') ||
    q.includes('metric')
  );
}

/**
 * Deterministic keyword-based fallback plan generator.
 * Used only when the Gemini backend is unavailable or returns a non-400 service error.
 * Every generated plan is validated against UIPlanSchema to guarantee contract safety.
 *
 * Branch evaluation order (most-specific first):
 *   1. Overview / dashboard reset
 *   2. Customer intelligence
 *   3. Urgent operations
 *   4. Analytics / reporting
 *   5. Transaction root-cause analysis
 *   6. Transaction resolution / retry / failover
 *   7. Transaction event timeline
 *   8. Transaction investigation (explicit payment / failure keywords)
 *   9. Unknown intent → overview (safe default, never transaction)
 */
export function buildFallbackPlan(query: string): UIPlan {
  const q = query.trim().toLowerCase();

  // ── 1. Overview / dashboard reset ────────────────────────────────────────
  if (
    q.includes('reset') ||
    q.includes('default') ||
    q.includes('overview') ||
    q.includes('home') ||
    q.includes('original dashboard') ||
    q.includes('business overview')
  ) {
    return UIPlanSchema.parse({
      intent: 'default_overview',
      mode: 'overview',
      urgency: 'low',
      title: 'Default Dashboard',
      layout: 'grid',
      density: 'comfortable',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'performance_charts', priority: 2, visible: true },
        { id: 'recent_transactions', priority: 3, visible: true },
        { id: 'notifications_tasks', priority: 4, visible: true },
      ],
      navigation: [
        { label: 'Overview', target: 'overview' },
        { label: 'Analytics', target: 'analytics' },
        { label: 'Transactions', target: 'transaction' },
        { label: 'Operations', target: 'urgent' },
      ],
      reasoning: 'Restored the standard business overview dashboard.',
    });
  }

  // ── 2. Customer intelligence ──────────────────────────────────────────────
  if (
    q.includes('customer') ||
    q.includes('valuable') ||
    q.includes('vip') ||
    q.includes('clv') ||
    q.includes('inactive') ||
    q.includes('30 days') ||
    q.includes('churn') ||
    q.includes('retention') ||
    q.includes('stopped buying') ||
    q.includes('leaving') ||
    q.includes('high-value') ||
    q.includes('high value')
  ) {
    const wantsDetails =
      q.includes('profile') || q.includes('history') || q.includes('order');
    const wantsSegments = q.includes('segment') || q.includes('clv');
    return UIPlanSchema.parse({
      intent: 'customer_intelligence',
      mode: 'customer',
      urgency: 'medium',
      title: 'Customer Intelligence',
      layout: 'split',
      density: 'comfortable',
      customerTab: wantsDetails ? 'details' : wantsSegments ? 'segments' : 'overview',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'customer_segmentation', priority: 2, visible: true },
        { id: 'customer_list', priority: 3, visible: true },
        { id: 'customer_details', priority: 4, visible: true },
      ],
      navigation: [
        { label: 'Overview', target: 'overview' },
        { label: 'Segments', target: 'segments' },
        { label: 'Customer List', target: 'list' },
        { label: 'Customer Details', target: 'details' },
      ],
      reasoning:
        'High-value inactive accounts, CLV segmentation, and customer retention profiles have been prioritized.',
    });
  }

  // ── 3. Urgent operations ──────────────────────────────────────────────────
  if (
    q.includes('urgent') ||
    q.includes('immediate') ||
    q.includes('attention') ||
    q.includes('alert') ||
    q.includes('overdue') ||
    q.includes('approval') ||
    q.includes('sla') ||
    q.includes('right now') ||
    q.includes('critical') ||
    q.includes('operational risk') ||
    q.includes('p0') ||
    q.includes('p1')
  ) {
    const wantsPending =
      q.includes('approval') || q.includes('overdue') || q.includes('pending');
    const wantsRisks = q.includes('operational risk') || q.includes('risk index');
    return UIPlanSchema.parse({
      intent: 'urgent_operations',
      mode: 'urgent',
      urgency: 'critical',
      title: 'Operations Command Centre',
      layout: 'triage',
      density: 'compact',
      urgentTab: wantsPending ? 'pending' : wantsRisks ? 'risks' : 'alerts',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'priority_alerts', priority: 2, visible: true },
        { id: 'operational_risk', priority: 3, visible: true },
        { id: 'pending_approvals', priority: 4, visible: true },
        { id: 'overdue_tasks', priority: 5, visible: true },
      ],
      navigation: [
        { label: 'Alerts', target: 'alerts' },
        { label: 'Pending Actions', target: 'pending' },
        { label: 'Risks', target: 'risks' },
        { label: 'Resolution', target: 'resolution' },
      ],
      reasoning:
        'Critical alerts, overdue tasks, and time-sensitive approvals have been surfaced first for immediate triage.',
    });
  }

  // ── 4. Analytics / reporting ──────────────────────────────────────────────
  // Covers business reports, weekly/monthly summaries, revenue analysis,
  // performance dashboards, and trend reviews.
  // 'prepare' only matches when accompanied by reporting context — prevents
  // "Prepare a birthday party" from routing here.
  if (
    q.includes('analytics') ||
    q.includes('revenue') ||
    q.includes('conversion') ||
    q.includes('velocity') ||
    q.includes('trend') ||
    q.includes('gateway health') ||
    q.includes('performance') ||
    q.includes('report') ||
    q.includes('weekly') ||
    q.includes('monthly') ||
    q.includes('summary') ||
    q.includes('business report') ||
    (q.includes('prepare') && hasReportingContext(q)) ||
    q.includes('forecast') ||
    q.includes('kpi') ||
    q.includes('metric')
  ) {
    return UIPlanSchema.parse({
      intent: 'performance_analytics',
      mode: 'analytics',
      urgency: 'low',
      title: 'Performance Analytics',
      layout: 'grid',
      density: 'comfortable',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'performance_charts', priority: 2, visible: true },
        { id: 'gateway_breakdown', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Analytics', target: 'analytics' },
        { label: 'Overview', target: 'overview' },
        { label: 'Transactions', target: 'transaction' },
      ],
      reasoning:
        'Revenue velocity, conversion trends, and payment gateway performance telemetry have been prioritized.',
    });
  }

  // ── 5. Transaction root-cause analysis ───────────────────────────────────
  // 'why did' and 'what caused' are common English phrases used outside of
  // payments (e.g. "Why did my birthday party fail?"). They only route to
  // root-cause when payment/transaction-domain context is also present.
  if (
    q.includes('root cause') ||
    q.includes('why are payment') ||
    q.includes('why are transaction') ||
    q.includes('why is payment') ||
    (q.includes('why did') && hasPaymentContext(q)) ||
    q.includes('reason for failure') ||
    q.includes('diagnos') ||
    (q.includes('what caused') && hasPaymentContext(q))
  ) {
    return UIPlanSchema.parse({
      intent: 'root_cause_analysis',
      mode: 'transaction',
      urgency: 'high',
      title: 'Transaction Root Cause Analysis',
      layout: 'focused',
      density: 'comfortable',
      transactionTab: 'root',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'root_cause', priority: 2, visible: true },
        { id: 'failed_transactions', priority: 3, visible: true },
        { id: 'resolution_actions', priority: 4, visible: true },
      ],
      navigation: [
        { label: 'Root Cause', target: 'root' },
        { label: 'Failed Transactions', target: 'failed' },
        { label: 'Related Events', target: 'events' },
        { label: 'Resolution', target: 'resolution' },
      ],
      reasoning:
        'Root-cause diagnostics for payment gateway timeouts and issuer declines have been prioritized.',
    });
  }

  // ── 6. Transaction resolution / retry / failover ──────────────────────────
  if (q.includes('resolution') || q.includes('failover') || q.includes('retry')) {
    return UIPlanSchema.parse({
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Transaction Failure Resolution',
      layout: 'split',
      density: 'compact',
      transactionTab: 'resolution',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'resolution_actions', priority: 2, visible: true },
        { id: 'failed_transactions', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Resolution', target: 'resolution' },
        { label: 'Failed Transactions', target: 'failed' },
        { label: 'Root Cause', target: 'root' },
      ],
      reasoning:
        'Failover routing and customer retry recovery actions have been surfaced for immediate execution.',
    });
  }

  // ── 7. Transaction event timeline ─────────────────────────────────────────
  if (q.includes('event') || q.includes('incident') || q.includes('timeline')) {
    return UIPlanSchema.parse({
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Transaction Event Timeline',
      layout: 'focused',
      density: 'comfortable',
      transactionTab: 'events',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'related_events', priority: 2, visible: true },
        { id: 'failed_transactions', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Related Events', target: 'events' },
        { label: 'Root Cause', target: 'root' },
        { label: 'Failed Transactions', target: 'failed' },
      ],
      reasoning: 'Correlated payment gateway and circuit-breaker events have been prioritized.',
    });
  }

  // ── 8. Transaction investigation (explicit payment / failure keywords) ────
  // Only routes to transaction when the query explicitly mentions payment-domain
  // concepts. This prevents unrelated queries from landing here.
  if (
    q.includes('transaction') ||
    q.includes('payment') ||
    q.includes('failed payment') ||
    q.includes('failed transaction') ||
    q.includes('gateway') ||
    q.includes('charge') ||
    q.includes('decline') ||
    q.includes('error code') ||
    (q.includes('fail') && (q.includes('payment') || q.includes('transaction') || q.includes('gateway')))
  ) {
    return UIPlanSchema.parse({
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Transaction Investigation',
      layout: 'split',
      density: 'comfortable',
      transactionTab: 'failed',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'failed_transactions', priority: 2, visible: true },
        { id: 'root_cause', priority: 3, visible: true },
        { id: 'resolution_actions', priority: 4, visible: true },
      ],
      navigation: [
        { label: 'Failed Transactions', target: 'failed' },
        { label: 'Root Cause', target: 'root' },
        { label: 'Related Events', target: 'events' },
        { label: 'Resolution', target: 'resolution' },
      ],
      reasoning:
        'Financial failures, error distribution, and transaction inspection tools have been prioritized.',
    });
  }

  // ── 9. Unknown intent → safe overview default ─────────────────────────────
  // The query does not match any supported workspace domain. Returning overview
  // is the least disruptive response — it never misdirects the user into a
  // mode that has no bearing on their request.
  return UIPlanSchema.parse({
    intent: 'default_overview',
    mode: 'overview',
    urgency: 'low',
    title: 'Default Dashboard',
    layout: 'grid',
    density: 'comfortable',
    components: [
      { id: 'kpi_metrics', priority: 1, visible: true },
      { id: 'performance_charts', priority: 2, visible: true },
      { id: 'recent_transactions', priority: 3, visible: true },
      { id: 'notifications_tasks', priority: 4, visible: true },
    ],
    navigation: [
      { label: 'Overview', target: 'overview' },
      { label: 'Analytics', target: 'analytics' },
      { label: 'Transactions', target: 'transaction' },
      { label: 'Operations', target: 'urgent' },
    ],
    reasoning:
      'Command not recognised as a supported workspace operation. Returned to the default dashboard.',
  });
}
