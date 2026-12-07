import { UIPlan, UIPlanSchema } from '../shared/uiPlan';

/**
 * Deterministic keyword-based fallback plan generator.
 * Used only when the Gemini backend is unavailable or returns a non-400 service error.
 * Every generated plan is validated against UIPlanSchema to guarantee contract safety.
 */
export function buildFallbackPlan(query: string): UIPlan {
  const q = query.trim().toLowerCase();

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
    q.includes('leaving')
  ) {
    const wantsDetails = q.includes('profile') || q.includes('history') || q.includes('order');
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

  if (
    q.includes('urgent') ||
    q.includes('immediate') ||
    q.includes('attention') ||
    q.includes('alert') ||
    q.includes('overdue') ||
    q.includes('approval') ||
    q.includes('risk') ||
    q.includes('sla') ||
    q.includes('right now') ||
    q.includes('critical')
  ) {
    const wantsPending = q.includes('approval') || q.includes('overdue') || q.includes('pending');
    const wantsRisks = q.includes('risk');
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
    q.includes('summary')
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
        { id: 'gateway_breakdown', priority: 2, visible: true },
      ],
      navigation: [
        { label: 'Analytics', target: 'analytics' },
        { label: 'Transactions', target: 'transaction' },
        { label: 'Overview', target: 'overview' },
      ],
      reasoning:
        'Revenue velocity, conversion trends, and payment gateway performance telemetry have been prioritized.',
    });
  }

  if (
    q.includes('root cause') ||
    q.includes('why') ||
    q.includes('reason') ||
    q.includes('diagnos')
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
