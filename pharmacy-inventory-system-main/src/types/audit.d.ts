import type { PaginatedResponse } from './common';

export type AuditLogEventType =
  | "registration"
  | "login"
  | "password_reset"
  | "update_details"
  | "inventory_create"
  | "inventory_update"
  | "inventory_deactivate"
  | "inventory_activate"
  | "inventory_request_created"
  | "inventory_request_approved"
  | "inventory_request_rejected"
  | "sale_create"
  | "sale_delete";

export interface AuditLogItemData {
  created_by: string;
  event_type: AuditLogEventType;
  description: string;
  created_at: string;
}

export interface AuditLogsResponse extends PaginatedResponse {
  items: AuditLogItemData[];
  event_types: AuditLogEventType[];
}
