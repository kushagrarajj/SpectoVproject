import {
  CustomerRecord,
  FailedTransaction,
  NotificationItem,
  OverdueTask,
  PendingApproval,
  PriorityAlert,
  WorkspaceHistoryItem,
  WorkspaceMode,
} from '../types';

export const MODE_META: Record<
  WorkspaceMode,
  {
    title: string;
    breadcrumb: string;
    sidebarFooterMode: string;
    defaultCommand: string;
    adaptationSummary: string;
  }
> = {
  overview: {
    title: 'Overview',
    breadcrumb: 'Default Dashboard',
    sidebarFooterMode: 'One workspace. Infinite interfaces.',
    defaultCommand: '',
    adaptationSummary: '',
  },
  analytics: {
    title: 'Analytics',
    breadcrumb: 'Revenue & Gateway Telemetry',
    sidebarFooterMode: 'Mode: Performance Analytics',
    defaultCommand: 'Analyze 7-day revenue velocity and gateway conversion.',
    adaptationSummary:
      'Your objective has been identified as performance analytics. Revenue velocity, gateway success ratios, and cohort retention trends have been prioritized.',
  },
  transaction: {
    title: 'Transaction Investigation',
    breadcrumb: 'Failed Transactions',
    sidebarFooterMode: 'Mode: Investigation',
    defaultCommand: "Investigate today's failed transactions.",
    adaptationSummary:
      'Your objective has been identified as transaction investigation. Financial failures and root-cause analysis have been prioritized.',
  },
  customer: {
    title: 'Customer Intelligence',
    breadcrumb: 'High-Value Retention',
    sidebarFooterMode: 'Mode: Customer Intelligence',
    defaultCommand:
      "Find our most valuable customers who haven't purchased in the last 30 days.",
    adaptationSummary:
      'Your objective has been identified as customer intelligence. High-value inactive accounts, CLV segmentation, and profile insights have been prioritized.',
  },
  urgent: {
    title: 'Operations Command Centre',
    breadcrumb: 'Immediate Attention',
    sidebarFooterMode: 'Mode: Urgent Triage',
    defaultCommand: 'Show me everything that needs immediate attention.',
    adaptationSummary:
      'Your objective has been identified as urgent operations. Critical alerts, overdue tasks, and pending approvals have been surfaced first.',
  },
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'UPI Gateway Latency Spike',
    meta: '2m ago · Node-04',
    tone: 'danger',
    targetMode: 'urgent',
    unread: true,
  },
  {
    id: 'notif-2',
    title: '124 VIP Accounts Inactive 30d',
    meta: '18m ago · CRM Sync',
    tone: 'warning',
    targetMode: 'customer',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Daily Settlement Reconciled',
    meta: '1h ago · Batch #882',
    tone: 'info',
    targetMode: 'transaction',
    unread: true,
  },
  {
    id: 'notif-4',
    title: 'ISO-27001 Audit Export Ready',
    meta: '3h ago · Compliance',
    tone: 'success',
    targetMode: 'overview',
    unread: false,
  },
];

export const RECENT_TRANSACTIONS = [
  { id: 'TXN-98412', customer: 'Ananya Sharma', amount: '₹18,400', status: 'Settled' as const },
  { id: 'TXN-98411', customer: 'Vikramaditya Rao', amount: '₹42,000', status: 'Failed' as const },
  { id: 'TXN-98410', customer: 'Priya Nair', amount: '₹9,750', status: 'Settled' as const },
  { id: 'TXN-98409', customer: 'Karan Malhotra', amount: '₹27,500', status: 'Failed' as const },
];

export const OVERVIEW_PENDING_TASKS = [
  { title: 'Review Gateway Timeouts', meta: 'Due in 30m', badge: 'High' as const, target: 'transaction' as WorkspaceMode },
  { title: 'Approve Refund Batch #409', meta: '₹1,12,000 total', badge: 'Urgent' as const, target: 'urgent' as WorkspaceMode },
  { title: 'Q4 VIP Retention Outreach', meta: '124 accounts', badge: 'Normal' as const, target: 'customer' as WorkspaceMode },
  { title: 'Verify KYC Escalations', meta: '5 flagged entities', badge: 'Urgent' as const, target: 'urgent' as WorkspaceMode },
];

export const INITIAL_FAILED_TRANSACTIONS: FailedTransaction[] = [
  {
    id: 'TXN-98411',
    customer: 'Vikramaditya Rao',
    amount: '₹42,000',
    amountValue: 42000,
    method: 'UPI / Razorpay',
    errorCode: 'GW_TIMEOUT_504',
    timestamp: '14:22:08',
    fullTimestamp: '14:22:08 IST',
    severity: 'Critical',
    dateBucket: 'today',
    retryEligible: true,
    gatewayNode: 'mumbai-prod-04',
  },
  {
    id: 'TXN-98409',
    customer: 'Karan Malhotra',
    amount: '₹27,500',
    amountValue: 27500,
    method: 'HDFC NetBanking',
    errorCode: 'BANK_DECLINED_05',
    timestamp: '14:18:44',
    fullTimestamp: '14:18:44 IST',
    severity: 'High',
    dateBucket: 'today',
    retryEligible: true,
    gatewayNode: 'hdfc-nb-west',
  },
  {
    id: 'TXN-98404',
    customer: 'Meera Deshmukh',
    amount: '₹64,200',
    amountValue: 64200,
    method: 'Corporate Visa',
    errorCode: 'GW_TIMEOUT_504',
    timestamp: '14:11:19',
    fullTimestamp: '14:11:19 IST',
    severity: 'Critical',
    dateBucket: 'today',
    retryEligible: true,
    gatewayNode: 'mumbai-prod-04',
  },
  {
    id: 'TXN-98398',
    customer: 'Siddharth Jain',
    amount: '₹12,800',
    amountValue: 12800,
    method: 'ICICI Debit',
    errorCode: 'INSUFFICIENT_51',
    timestamp: '13:54:02',
    fullTimestamp: '13:54:02 IST',
    severity: 'Medium',
    dateBucket: '24h',
    retryEligible: false,
    gatewayNode: 'icici-card-02',
  },
  {
    id: 'TXN-98391',
    customer: 'Neha Kulkarni',
    amount: '₹31,000',
    amountValue: 31000,
    method: 'UPI / PhonePe',
    errorCode: 'AUTH_3DS_FAIL',
    timestamp: '13:42:55',
    fullTimestamp: '13:42:55 IST',
    severity: 'High',
    dateBucket: '24h',
    retryEligible: true,
    gatewayNode: 'phonepe-upi-01',
  },
  {
    id: 'TXN-98344',
    customer: 'Rohan Deshpande',
    amount: '₹62,500',
    amountValue: 62500,
    method: 'UPI / Razorpay',
    errorCode: 'GW_TIMEOUT_504',
    timestamp: '11:15:20',
    fullTimestamp: '11:15:20 IST (3d ago)',
    severity: 'Critical',
    dateBucket: '7d',
    retryEligible: true,
    gatewayNode: 'mumbai-prod-04',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'CUST-101',
    name: 'Aarav Mehta',
    email: 'aarav@mehtacorp.in',
    ltv: '₹1,42,000',
    ltvValue: 142000,
    lastPurchase: '41 days ago',
    daysInactive: 41,
    orders: 38,
    avgOrderValue: '₹3,736',
    segment: 'Enterprise VIP',
    status: 'Inactive 30d+',
    aiInsight:
      'Typically reorders every 18 days. Recommend priority account check-in with Q4 volume incentive.',
    recentOrders: [
      { id: 'ORD-8821', date: '24 Oct 2026', amount: '₹4,200', status: 'Delivered' },
      { id: 'ORD-8604', date: '06 Oct 2026', amount: '₹3,950', status: 'Delivered' },
      { id: 'ORD-8392', date: '18 Sep 2026', amount: '₹5,100', status: 'Delivered' },
    ],
  },
  {
    id: 'CUST-102',
    name: 'Divya Krishnan',
    email: 'divya@krishtech.io',
    ltv: '₹1,18,500',
    ltvValue: 118500,
    lastPurchase: '36 days ago',
    daysInactive: 36,
    orders: 29,
    avgOrderValue: '₹4,086',
    segment: 'Enterprise VIP',
    status: 'Inactive 30d+',
    aiInsight:
      'Experienced 2 failed UPI checkouts last month. Proactive PayU payment link recommended.',
    recentOrders: [
      { id: 'ORD-8790', date: '29 Oct 2026', amount: '₹4,850', status: 'Delivered' },
      { id: 'ORD-8511', date: '02 Oct 2026', amount: '₹3,600', status: 'Delivered' },
    ],
  },
  {
    id: 'CUST-103',
    name: 'Kabir Bedi',
    email: 'kabir@bediventures.in',
    ltv: '₹84,200',
    ltvValue: 84200,
    lastPurchase: '33 days ago',
    daysInactive: 33,
    orders: 22,
    avgOrderValue: '₹3,827',
    segment: 'Growth Loyalist',
    status: 'Inactive 30d+',
    aiInsight:
      'High seasonal buyer ahead of quarterly procurement cycles. Offer 5% early renewal credit.',
    recentOrders: [
      { id: 'ORD-8712', date: '01 Nov 2026', amount: '₹3,900', status: 'Delivered' },
      { id: 'ORD-8420', date: '28 Sep 2026', amount: '₹4,100', status: 'Delivered' },
    ],
  },
  {
    id: 'CUST-104',
    name: 'Nandini Iyer',
    email: 'nandini@iyerlogistics.com',
    ltv: '₹76,900',
    ltvValue: 76900,
    lastPurchase: '49 days ago',
    daysInactive: 49,
    orders: 19,
    avgOrderValue: '₹4,047',
    segment: 'Enterprise VIP',
    status: 'Inactive 30d+',
    aiInsight:
      'Contract renewal window opens in 12 days. Assign dedicated customer success executive.',
    recentOrders: [
      { id: 'ORD-8599', date: '16 Oct 2026', amount: '₹6,200', status: 'Delivered' },
      { id: 'ORD-8122', date: '10 Sep 2026', amount: '₹3,800', status: 'Delivered' },
    ],
  },
];

export const INITIAL_PRIORITY_ALERTS: PriorityAlert[] = [
  {
    id: 'ALT-01',
    level: 'P0 CRITICAL',
    timeAgo: '2m ago',
    title: 'UPI Gateway Timeout Spike (Node-04)',
    description: '46 failed checkouts · ₹1,18,400 impacted',
    actionLabel: 'Inspect',
    completedLabel: 'Inspected',
    actionType: 'inspect',
    resolved: false,
  },
  {
    id: 'ALT-02',
    level: 'P1 URGENT',
    timeAgo: '14m ago',
    title: 'Velocity Fraud Rule Triggered (#F-209)',
    description: '5 rapid high-ticket attempts on Merchant #412',
    actionLabel: 'Freeze',
    completedLabel: 'Frozen ✓',
    actionType: 'freeze',
    resolved: false,
  },
  {
    id: 'ALT-03',
    level: 'P1 SLA',
    timeAgo: '29m ago',
    title: 'Settlement Webhook Retry Queue > 500',
    description: 'Partner bank callback delayed',
    actionLabel: 'Flush',
    completedLabel: 'Flushed ✓',
    actionType: 'flush',
    resolved: false,
  },
];

export const INITIAL_PENDING_APPROVALS: PendingApproval[] = [
  {
    id: 'APP-409',
    request: 'Refund Batch #409',
    amount: '₹1,12,000',
    sla: '22m left',
    slaTone: 'danger',
    actionLabel: 'Approve',
    approved: false,
  },
  {
    id: 'APP-088',
    request: 'Vendor Payout #VP-88',
    amount: '₹2,45,000',
    sla: '1h 10m left',
    slaTone: 'warning',
    actionLabel: 'Approve',
    approved: false,
  },
  {
    id: 'APP-125',
    request: 'Enterprise Credit Limit Override',
    amount: '₹1,25,000',
    sla: '3h left',
    slaTone: 'info',
    actionLabel: 'Review',
    approved: false,
  },
];

export const INITIAL_OVERDUE_TASKS: OverdueTask[] = [
  {
    id: 'TSK-91',
    title: 'KYC Compliance Sign-off (#KYC-91)',
    meta: 'Overdue by 2h 15m · Risk Team',
    actionLabel: 'Resolve',
    completedLabel: 'Resolved ✓',
    resolved: false,
  },
  {
    id: 'TSK-44',
    title: 'Chargeback Evidence Upload (#CB-44)',
    meta: 'Overdue by 1h 05m · Finance',
    actionLabel: 'Upload',
    completedLabel: 'Uploaded ✓',
    resolved: false,
  },
  {
    id: 'TSK-19',
    title: 'API Key Rotation — Legacy Partner',
    meta: 'Overdue by 45m · Security',
    actionLabel: 'Rotate',
    completedLabel: 'Rotated ✓',
    resolved: false,
  },
];

export const INITIAL_HISTORY: WorkspaceHistoryItem[] = [
  {
    id: 'hist-1',
    mode: 'overview',
    label: 'Default Dashboard',
    command: 'Standard overview workspace',
    timestamp: 'Today, 09:00',
  },
  {
    id: 'hist-2',
    mode: 'transaction',
    label: 'Transaction Investigation',
    command: "Investigate today's failed transactions.",
    timestamp: 'Today, 10:42',
  },
  {
    id: 'hist-3',
    mode: 'customer',
    label: 'Customer Intelligence',
    command: 'Find our most valuable customers.',
    timestamp: 'Today, 11:15',
  },
];
