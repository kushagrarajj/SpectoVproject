export type WorkspaceMode =
  | 'overview'
  | 'analytics'
  | 'transaction'
  | 'customer'
  | 'urgent';

export type DensityMode = 'comfortable' | 'compact';

export interface WorkspacePreferences {
  density: DensityMode;
  highContrastBorders: boolean;
  reduceMotion: boolean;
  pinnedWidgets: string[];
  hiddenWidgets: string[];
  feedbackChoice: Record<WorkspaceMode, 'helpful' | 'not-helpful' | null>;
}

export interface WorkspaceHistoryItem {
  id: string;
  mode: WorkspaceMode;
  label: string;
  command: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  meta: string;
  tone: 'danger' | 'warning' | 'info' | 'success';
  targetMode: WorkspaceMode;
  unread: boolean;
}

export interface FailedTransaction {
  id: string;
  customer: string;
  amount: string;
  amountValue: number;
  method: string;
  errorCode: string;
  timestamp: string;
  fullTimestamp: string;
  severity: 'Critical' | 'High' | 'Medium';
  dateBucket: 'today' | '24h' | '7d';
  retryEligible: boolean;
  gatewayNode: string;
  retried?: boolean;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  ltv: string;
  ltvValue: number;
  lastPurchase: string;
  daysInactive: number;
  orders: number;
  avgOrderValue: string;
  segment: 'Enterprise VIP' | 'Growth Loyalist';
  status: 'Inactive 30d+' | 'At Risk';
  aiInsight: string;
  recentOrders: { id: string; date: string; amount: string; status: string }[];
}

export interface PriorityAlert {
  id: string;
  level: 'P0 CRITICAL' | 'P1 URGENT' | 'P1 SLA';
  timeAgo: string;
  title: string;
  description: string;
  actionLabel: string;
  completedLabel: string;
  actionType: 'inspect' | 'freeze' | 'flush';
  resolved: boolean;
}

export interface PendingApproval {
  id: string;
  request: string;
  amount: string;
  sla: string;
  slaTone: 'danger' | 'warning' | 'info';
  actionLabel: string;
  approved: boolean;
}

export interface OverdueTask {
  id: string;
  title: string;
  meta: string;
  actionLabel: string;
  completedLabel: string;
  resolved: boolean;
}
