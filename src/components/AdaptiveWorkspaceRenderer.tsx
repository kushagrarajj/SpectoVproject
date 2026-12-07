import React from 'react';
import {
  AllowedComponentId,
  AllowedCustomerTab,
  AllowedNavTarget,
  AllowedTransactionTab,
  AllowedUrgentTab,
  UIPlan,
} from '../shared/uiPlan';
import { NotificationItem, WorkspaceMode } from '../types';
import { AnalyticsView } from './AnalyticsView';
import { CustomerIntelligence } from './CustomerIntelligence';
import { DefaultDashboard } from './DefaultDashboard';
import { TransactionInvestigation } from './TransactionInvestigation';
import { UrgentOperations } from './UrgentOperations';

/**
 * Maps allowlisted UIPlan component IDs to existing widget section visibility keys.
 */
const COMPONENT_TO_SECTION_KEY: Record<AllowedComponentId, string> = {
  kpi_metrics: 'kpis',
  performance_charts: 'charts',
  recent_transactions: 'table',
  notifications_tasks: 'notifications',
  gateway_breakdown: 'table',
  failed_transactions: 'table',
  root_cause: 'root',
  related_events: 'events',
  resolution_actions: 'resolution',
  customer_segmentation: 'charts',
  customer_list: 'table',
  customer_details: 'details',
  priority_alerts: 'alerts',
  pending_approvals: 'table',
  overdue_tasks: 'table',
  operational_risk: 'charts',
};

const COMPONENT_DISPLAY_LABELS: Record<AllowedComponentId, string> = {
  kpi_metrics: 'KPI Metrics',
  performance_charts: 'Performance Charts',
  recent_transactions: 'Recent Transactions',
  notifications_tasks: 'Notifications & Tasks',
  gateway_breakdown: 'Gateway Breakdown',
  failed_transactions: 'Failed Transactions',
  root_cause: 'Root Cause',
  related_events: 'Related Events',
  resolution_actions: 'Resolution Actions',
  customer_segmentation: 'Segmentation & CLV',
  customer_list: 'Customer List',
  customer_details: 'Customer Profile',
  priority_alerts: 'Priority Alerts',
  pending_approvals: 'Pending Approvals',
  overdue_tasks: 'Overdue Tasks',
  operational_risk: 'Operational Risk',
};

const TRANSACTION_TABS: readonly string[] = ['failed', 'root', 'events', 'resolution'];
const CUSTOMER_TABS: readonly string[] = ['overview', 'segments', 'list', 'details'];
const URGENT_TABS: readonly string[] = ['alerts', 'pending', 'risks', 'resolution'];
const WORKSPACE_MODES: readonly string[] = [
  'overview',
  'analytics',
  'transaction',
  'customer',
  'urgent',
];

export interface ResolvedAdaptiveConfig {
  mode: WorkspaceMode;
  effectiveHiddenWidgets: string[];
  effectiveCompact: boolean;
  transactionTab: AllowedTransactionTab;
  customerTab: AllowedCustomerTab;
  urgentTab: AllowedUrgentTab;
  orderedVisibleComponents: AllowedComponentId[];
}

/**
 * Pure helper computing safe allowlisted render configuration from a validated UIPlan
 * and user workspace overrides.
 */
export function resolveAdaptiveConfig(
  mode: WorkspaceMode,
  plan: UIPlan | null,
  userHiddenWidgets: string[],
  userCompact: boolean,
  hasManualDensityOverride: boolean,
  fallbackTxnTab: AllowedTransactionTab,
  fallbackCustomerTab: AllowedCustomerTab,
  fallbackUrgentTab: AllowedUrgentTab
): ResolvedAdaptiveConfig {
  const hiddenSet = new Set<string>(userHiddenWidgets);

  let orderedVisibleComponents: AllowedComponentId[] = [];
  if (plan && plan.mode === mode) {
    const sorted = [...plan.components].sort((a, b) => a.priority - b.priority);
    orderedVisibleComponents = sorted.filter((c) => c.visible).map((c) => c.id);

    // Only hide a section if every plan component mapped to that section key is explicitly hidden.
    const sectionVisibility = new Map<string, boolean>();
    for (const comp of plan.components) {
      const key = COMPONENT_TO_SECTION_KEY[comp.id];
      const existing = sectionVisibility.get(key) ?? false;
      sectionVisibility.set(key, existing || comp.visible);
    }
    for (const [sectionKey, isAnyVisible] of sectionVisibility.entries()) {
      if (!isAnyVisible) {
        hiddenSet.add(sectionKey);
      }
    }
  }

  const effectiveCompact = hasManualDensityOverride
    ? userCompact
    : plan && plan.mode === mode
    ? plan.density === 'compact'
    : userCompact;

  const transactionTab: AllowedTransactionTab =
    plan?.mode === 'transaction' && plan.transactionTab
      ? plan.transactionTab
      : fallbackTxnTab;

  const customerTab: AllowedCustomerTab =
    plan?.mode === 'customer' && plan.customerTab
      ? plan.customerTab
      : fallbackCustomerTab;

  const urgentTab: AllowedUrgentTab =
    plan?.mode === 'urgent' && plan.urgentTab
      ? plan.urgentTab
      : fallbackUrgentTab;

  return {
    mode,
    effectiveHiddenWidgets: Array.from(hiddenSet),
    effectiveCompact,
    transactionTab,
    customerTab,
    urgentTab,
    orderedVisibleComponents,
  };
}

interface AdaptiveWorkspaceRendererProps {
  mode: WorkspaceMode;
  plan: UIPlan | null;
  userCompact: boolean;
  hasManualDensityOverride: boolean;
  globalSearch: string;
  userHiddenWidgets: string[];
  notifications: NotificationItem[];
  txnTab: AllowedTransactionTab;
  customerTab: AllowedCustomerTab;
  urgentTab: AllowedUrgentTab;
  onSelectTxnTab: (tab: AllowedTransactionTab) => void;
  onSelectCustomerTab: (tab: AllowedCustomerTab) => void;
  onSelectUrgentTab: (tab: AllowedUrgentTab) => void;
  onOpenCustomize: () => void;
  onNavigate: (mode: WorkspaceMode) => void;
  onNotificationClick: (item: NotificationItem) => void;
}

export const AdaptiveWorkspaceRenderer: React.FC<AdaptiveWorkspaceRendererProps> = ({
  mode,
  plan,
  userCompact,
  hasManualDensityOverride,
  globalSearch,
  userHiddenWidgets,
  notifications,
  txnTab,
  customerTab,
  urgentTab,
  onSelectTxnTab,
  onSelectCustomerTab,
  onSelectUrgentTab,
  onOpenCustomize,
  onNavigate,
  onNotificationClick,
}) => {
  const resolved = resolveAdaptiveConfig(
    mode,
    plan,
    userHiddenWidgets,
    userCompact,
    hasManualDensityOverride,
    txnTab,
    customerTab,
    urgentTab
  );

  const handlePlanNavClick = (target: AllowedNavTarget) => {
    if (mode === 'transaction' && TRANSACTION_TABS.includes(target)) {
      onSelectTxnTab(target as AllowedTransactionTab);
      return;
    }
    if (mode === 'customer' && CUSTOMER_TABS.includes(target)) {
      onSelectCustomerTab(target as AllowedCustomerTab);
      return;
    }
    if (mode === 'urgent' && URGENT_TABS.includes(target)) {
      onSelectUrgentTab(target as AllowedUrgentTab);
      return;
    }
    if (WORKSPACE_MODES.includes(target)) {
      onNavigate(target as WorkspaceMode);
    }
  };

  // Strict allowlisted component registry mapping WorkspaceMode -> existing React dashboard component.
  const MODE_REGISTRY: Record<WorkspaceMode, () => React.ReactNode> = {
    overview: () => (
      <DefaultDashboard
        compact={resolved.effectiveCompact}
        globalSearch={globalSearch}
        hiddenWidgets={resolved.effectiveHiddenWidgets}
        notifications={notifications}
        onOpenCustomize={onOpenCustomize}
        onNavigate={onNavigate}
        onNotificationClick={onNotificationClick}
      />
    ),
    analytics: () => (
      <AnalyticsView
        compact={resolved.effectiveCompact}
        onNavigate={onNavigate}
      />
    ),
    transaction: () => (
      <TransactionInvestigation
        key={`${txnTab}-${plan?.intent ?? 'manual'}`}
        compact={resolved.effectiveCompact}
        globalSearch={globalSearch}
        hiddenWidgets={resolved.effectiveHiddenWidgets}
        initialTab={txnTab}
      />
    ),
    customer: () => (
      <CustomerIntelligence
        key={`${customerTab}-${plan?.intent ?? 'manual'}`}
        compact={resolved.effectiveCompact}
        globalSearch={globalSearch}
        hiddenWidgets={resolved.effectiveHiddenWidgets}
        initialTab={customerTab}
      />
    ),
    urgent: () => (
      <UrgentOperations
        key={`${urgentTab}-${plan?.intent ?? 'manual'}`}
        compact={resolved.effectiveCompact}
        globalSearch={globalSearch}
        hiddenWidgets={resolved.effectiveHiddenWidgets}
        initialTab={urgentTab}
        onNavigate={onNavigate}
      />
    ),
  };

  const renderView = MODE_REGISTRY[mode] ?? MODE_REGISTRY.overview;
  const activePlanForMode = plan && plan.mode === mode && mode !== 'overview' ? plan : null;

  return (
    <div
      data-adaptive-layout={activePlanForMode?.layout ?? 'default'}
      data-adaptive-urgency={activePlanForMode?.urgency ?? 'low'}
      className="flex flex-col gap-gutter-lg"
    >
      {activePlanForMode && (
        <section
          aria-label="Adaptive workspace plan summary"
          className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex flex-wrap items-center gap-gutter-md min-w-0">
            <span className="font-label text-label-sm text-light-muted dark:text-dark-muted whitespace-nowrap">
              Prioritized Focus:
            </span>
            <div className="flex flex-wrap items-center gap-gutter-xs text-label-sm font-label text-light-on-surface dark:text-dark-on-surface">
              {resolved.orderedVisibleComponents.slice(0, 4).map((compId, idx) => (
                <React.Fragment key={compId}>
                  {idx > 0 && (
                    <span className="text-light-muted dark:text-dark-muted" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span className="whitespace-nowrap">
                    {idx + 1}. {COMPONENT_DISPLAY_LABELS[compId]}
                  </span>
                </React.Fragment>
              ))}
            </div>
            <span className="hidden md:inline text-light-border dark:text-dark-border">|</span>
            <span className="hidden md:inline font-label text-label-sm text-light-muted dark:text-dark-muted capitalize whitespace-nowrap">
              Layout: {activePlanForMode.layout} · Density: {activePlanForMode.density}
            </span>
          </div>

          {activePlanForMode.navigation.length > 0 && (
            <nav
              aria-label="AI suggested quick navigation"
              className="flex flex-wrap items-center gap-gutter-xs"
            >
              {activePlanForMode.navigation.map((nav) => (
                <button
                  key={`${nav.target}-${nav.label}`}
                  type="button"
                  onClick={() => handlePlanNavClick(nav.target)}
                  className="px-gutter-sm py-1 rounded-sm border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background hover:border-electric-blue font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors whitespace-nowrap"
                >
                  {nav.label}
                </button>
              ))}
            </nav>
          )}
        </section>
      )}

      {renderView()}
    </div>
  );
};
