import type { PaginatedResponse } from './common';

export type UserRole = 'admin' | 'employee';

export interface UserItemData {
  id: string;
  email: string;
  name: string;
  role: string;
  telephone: string;
  phone_number: string;
  created_at: string;
  updated_at: string;
}

export interface UsersListResponse extends PaginatedResponse {
  items: UserItemData[];
}
