import type { PaginatedResponse } from './common';

export interface InventoryItemData {
  id: number;
  registration_number: string;
  generic_name: string;
  brand_name: string;
  dosage_strength: string;
  dosage_form: string;
  classification: string;
  pharmacologic_category: string;
  packaging: string;
  manufacturer: string;
  country_origin: string;
  trader: string;
  importer: string;
  distributor: string;
  quantity: number;
  batch_number: string;
  expiry_date: string;
  received_date: string;
  price: string;
  is_active: boolean;
}

export interface InventoryListResponse extends PaginatedResponse {
  items: InventoryItemData[];
  categories: {
    name: string;
    count: number;
  }[];
}

export interface InventoryExportItem {
  id: number;
  registration_number: string;
  generic_name: string;
  brand_name: string;
  price: number;
}

export interface InventoryExportResponse {
  inventory: InventoryExportItem[];
}

export interface InventoryRequestItemData extends InventoryItemData {
  edited_fields: {
    field: string;
    old_value: string;
    new_value: string;
  }[];
}

export interface InventoryRequestItem {
  id: number;
  type: 'create' | 'update';
  detail: string;
  created_by: string;
  item_data: InventoryRequestItemData;
  item_id: number;
  status: 'pending' | 'approved' | 'rejected';
  date_created: string;
}

export interface InventoryRequestsResponse extends PaginatedResponse {
  requests: InventoryRequestItem[];
}

export interface InventorySearchContextType {
  items: InventoryExportItem[];
  search: (query: string) => InventoryExportItem[];
  getItemById: (id: number) => InventoryExportItem | undefined;
  isLoading: boolean;
  isReady: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}
