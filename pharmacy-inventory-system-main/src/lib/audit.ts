import type { AuditLogEventType } from '@/types';
import type { TableFilterTreeNode } from '@/types';

export type AuditRouteCategory = 'user' | 'inventory' | 'sale';
export type AuditSubcategory = 'item' | 'request';
export type AuditAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'deactivate'
  | 'activate'
  | 'approve'
  | 'reject'
  | 'reset'
  | 'login'
  | 'register';

export interface ParsedAuditEvent {
  category: AuditRouteCategory;
  subcategory: AuditSubcategory | null;
  action: AuditAction;
}

const EVENT_TYPE_MAP: Record<AuditLogEventType, ParsedAuditEvent> = {
  registration:               { category: 'user',      subcategory: null,      action: 'register' },
  login:                      { category: 'user',      subcategory: null,      action: 'login' },
  password_reset:             { category: 'user',      subcategory: null,      action: 'reset' },
  update_details:             { category: 'user',      subcategory: null,      action: 'update' },
  inventory_create:           { category: 'inventory', subcategory: 'item',    action: 'create' },
  inventory_update:           { category: 'inventory', subcategory: 'item',    action: 'update' },
  inventory_deactivate:       { category: 'inventory', subcategory: 'item',    action: 'deactivate' },
  inventory_activate:         { category: 'inventory', subcategory: 'item',    action: 'activate' },
  inventory_request_created:  { category: 'inventory', subcategory: 'request', action: 'create' },
  inventory_request_approved: { category: 'inventory', subcategory: 'request', action: 'approve' },
  inventory_request_rejected: { category: 'inventory', subcategory: 'request', action: 'reject' },
  sale_create:                { category: 'sale',      subcategory: null,      action: 'create' },
  sale_delete:                { category: 'sale',      subcategory: null,      action: 'delete' },
};

export function parseAuditEventType(eventType: AuditLogEventType): ParsedAuditEvent {
  return EVENT_TYPE_MAP[eventType];
}

export const AUDIT_CATEGORY_LABELS: Record<AuditRouteCategory, string> = {
  user: 'User',
  inventory: 'Inventory',
  sale: 'Sale',
};

export const AUDIT_SUBCATEGORY_LABELS: Record<AuditSubcategory, string> = {
  item: 'Item',
  request: 'Request',
};

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  create: 'Create',
  update: 'Update',
  delete: 'Delete',
  deactivate: 'Deactivate',
  activate: 'Reactivate',
  approve: 'Approve',
  reject: 'Reject',
  reset: 'Reset',
  login: 'Login',
  register: 'Register',
};

export type AuditBadgeVariant = 'default' | 'destructive' | 'outline';

export const AUDIT_CATEGORY_VARIANTS: Record<AuditRouteCategory, AuditBadgeVariant> = {
  user: 'outline',
  inventory: 'outline',
  sale: 'outline',
};

export const AUDIT_SUBCATEGORY_VARIANTS: Record<AuditSubcategory, AuditBadgeVariant> = {
  item: 'outline',
  request: 'outline',
};

export const AUDIT_ACTION_VARIANTS: Record<AuditAction, AuditBadgeVariant> = {
  create: 'default',
  update: 'default',
  delete: 'destructive',
  deactivate: 'destructive',
  activate: 'default',
  approve: 'default',
  reject: 'destructive',
  reset: 'destructive',
  login: 'outline',
  register: 'outline',
};

export const AUDIT_CATEGORY_FILTER_OPTIONS = Object.entries(AUDIT_CATEGORY_LABELS).map(
  ([value, label]) => ({ label, value }),
);

export const AUDIT_SUBCATEGORY_FILTER_OPTIONS = Object.entries(AUDIT_SUBCATEGORY_LABELS).map(
  ([value, label]) => ({ label, value }),
);

export const AUDIT_ACTION_FILTER_OPTIONS = Object.entries(AUDIT_ACTION_LABELS).map(
  ([value, label]) => ({ label, value }),
);

export const AUDIT_EVENT_TYPE_TREE: TableFilterTreeNode[] = [
  {
    label: 'User',
    value: '__user__',
    children: [
      { label: 'Create', value: 'registration' },
      { label: 'Reset', value: 'password_reset' },
      { label: 'Update', value: 'update_details' },
      { label: 'Login', value: 'login' },
    ],
  },
  {
    label: 'Inventory',
    value: '__inventory__',
    children: [
      {
        label: 'Items',
        value: '__inventory_items__',
        children: [
          { label: 'Create', value: 'inventory_create' },
          { label: 'Update', value: 'inventory_update' },
          { label: 'Deactivate', value: 'inventory_deactivate' },
          { label: 'Reactivate', value: 'inventory_activate' },
        ],
      },
      {
        label: 'Requests',
        value: '__inventory_requests__',
        children: [
          { label: 'Create', value: 'inventory_request_created' },
          { label: 'Approve', value: 'inventory_request_approved' },
          { label: 'Reject', value: 'inventory_request_rejected' },
        ],
      },
    ],
  },
  {
    label: 'Sale',
    value: '__sale__',
    children: [
      { label: 'Create', value: 'sale_create' },
      { label: 'Delete', value: 'sale_delete' },
    ],
  },
];

export function resolveAuditEventTypeFilter(filters: {
  category?: string;
  subcategory?: string;
  action?: string;
}): AuditLogEventType[] {
  const { category, subcategory, action } = filters;

  if (!category && !subcategory && !action) return [];

  return (Object.entries(EVENT_TYPE_MAP) as [AuditLogEventType, ParsedAuditEvent][])
    .filter(([, parsed]) => {
      if (category && parsed.category !== category) return false;
      if (subcategory && parsed.subcategory !== subcategory) return false;
      if (action && parsed.action !== action) return false;
      return true;
    })
    .map(([eventType]) => eventType);
}
