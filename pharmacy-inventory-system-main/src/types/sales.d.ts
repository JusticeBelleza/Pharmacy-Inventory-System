import type { PaginatedResponse } from './common';

export interface SaleItemData {
  id: number;
  item_id: number;
  quantity_sold: number;
  unit_price: string;
  total_amount: string;
  notes: string;
  sale_date: string;
  created_at: string;
  created_by: string;
  generic_name: string;
  brand_name: string;
  classification: string;
  pharmacologic_category: string;
}

export interface SalesListResponse extends PaginatedResponse {
  items: SaleItemData[];
  categories: {
    name: string;
    count: number;
  }[];
}
