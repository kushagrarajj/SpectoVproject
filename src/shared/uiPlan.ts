import { z } from 'zod';

export const ALLOWED_MODES = [
  'overview',
  'analytics',
  'transaction',
  'customer',
  'urgent',
] as const;

export const ALLOWED_INTENTS = [
  'default_overview',
  'performance_analytics',
  'transaction_investigation',
  'root_cause_analysis',
  'customer_intelligence',
  'urgent_operations',
] as const;

export const ALLOWED_URGENCY_LEVELS = [
  'low',
  'medium',
  'high',
  'critical',
] as const;

export const ALLOWED_LAYOUTS = [
  'grid',
  'split',
  'focused',
  'triage',
] as const;

export const ALLOWED_DENSITIES = ['comfortable', 'compact'] as const;

export const ALLOWED_TRANSACTION_TABS = [
  'failed',
  'root',
  'events',
  'resolution',
] as const;

export const ALLOWED_CUSTOMER_TABS = [
  'overview',
  'segments',
  'list',
  'details',
] as const;

export const ALLOWED_URGENT_TABS = [
  'alerts',
  'pending',
  'risks',
  'resolution',
] as const;

export const ALLOWED_COMPONENT_IDS = [
  'kpi_metrics',
  'performance_charts',
  'recent_transactions',
  'notifications_tasks',
  'gateway_breakdown',
  'failed_transactions',
  'root_cause',
  'related_events',
  'resolution_actions',
  'customer_segmentation',
  'customer_list',
  'customer_details',
  'priority_alerts',
  'pending_approvals',
  'overdue_tasks',
  'operational_risk',
] as const;

export const ALLOWED_NAV_TARGETS = [
  'overview',
  'analytics',
  'transaction',
  'customer',
  'urgent',
  'failed',
  'root',
  'events',
  'resolution',
  'segments',
  'list',
  'details',
  'alerts',
  'pending',
  'risks',
] as const;

export const WorkspaceModeSchema = z.enum(ALLOWED_MODES);
export const IntentSchema = z.enum(ALLOWED_INTENTS);
export const UrgencySchema = z.enum(ALLOWED_URGENCY_LEVELS);
export const LayoutSchema = z.enum(ALLOWED_LAYOUTS);
export const DensitySchema = z.enum(ALLOWED_DENSITIES);
export const TransactionTabSchema = z.enum(ALLOWED_TRANSACTION_TABS);
export const CustomerTabSchema = z.enum(ALLOWED_CUSTOMER_TABS);
export const UrgentTabSchema = z.enum(ALLOWED_URGENT_TABS);
export const ComponentIdSchema = z.enum(ALLOWED_COMPONENT_IDS);
export const NavTargetSchema = z.enum(ALLOWED_NAV_TARGETS);

export const UIPlanComponentSchema = z.object({
  id: ComponentIdSchema,
  priority: z.number().int().min(1).max(10),
  visible: z.boolean(),
});

export const UIPlanNavigationItemSchema = z.object({
  label: z.string().trim().min(1).max(40),
  target: NavTargetSchema,
});

export const UIPlanSchema = z.object({
  intent: IntentSchema,
  mode: WorkspaceModeSchema,
  urgency: UrgencySchema,
  title: z.string().trim().min(1).max(80),
  layout: LayoutSchema,
  density: DensitySchema,
  transactionTab: TransactionTabSchema.optional(),
  customerTab: CustomerTabSchema.optional(),
  urgentTab: UrgentTabSchema.optional(),
  components: z.array(UIPlanComponentSchema).min(1).max(10),
  navigation: z.array(UIPlanNavigationItemSchema).min(1).max(6),
  reasoning: z.string().trim().min(1).max(280),
});

export const MorphRequestSchema = z.object({
  query: z
    .string({
      error: 'A command query string is required.',
    })
    .trim()
    .min(1, 'Please enter a workspace command.')
    .max(500, 'Command query must be 500 characters or fewer.'),
});

export type AllowedMode = z.infer<typeof WorkspaceModeSchema>;
export type AllowedIntent = z.infer<typeof IntentSchema>;
export type AllowedUrgency = z.infer<typeof UrgencySchema>;
export type AllowedLayout = z.infer<typeof LayoutSchema>;
export type AllowedDensity = z.infer<typeof DensitySchema>;
export type AllowedTransactionTab = z.infer<typeof TransactionTabSchema>;
export type AllowedCustomerTab = z.infer<typeof CustomerTabSchema>;
export type AllowedUrgentTab = z.infer<typeof UrgentTabSchema>;
export type AllowedComponentId = z.infer<typeof ComponentIdSchema>;
export type AllowedNavTarget = z.infer<typeof NavTargetSchema>;
export type UIPlanComponent = z.infer<typeof UIPlanComponentSchema>;
export type UIPlanNavigationItem = z.infer<typeof UIPlanNavigationItemSchema>;
export type UIPlan = z.infer<typeof UIPlanSchema>;
export type MorphRequest = z.infer<typeof MorphRequestSchema>;

export type MorphErrorCode =
  | 'INVALID_INPUT'
  | 'MISSING_API_KEY'
  | 'INVALID_AI_RESPONSE'
  | 'AI_TIMEOUT'
  | 'AI_UPSTREAM_ERROR'
  | 'NETWORK_ERROR';

export interface MorphApiSuccessResponse {
  plan: UIPlan;
  source: 'gemini';
}

export interface MorphApiErrorResponse {
  error: string;
  code: MorphErrorCode;
}
