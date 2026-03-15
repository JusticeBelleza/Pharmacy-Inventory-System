export interface StockSummary {
  total_revenue: number;
  total_items_in_stock: number;
  out_of_stock_count: number;
  low_stock_count: number;
}

export interface ExpiryReport {
  to_be_removed_expired: number;
  almost_expired_1_week: number;
  almost_expired_2_weeks: number;
  expiring_30_days: number;
}

export interface SalesMostBoughtItem {
  item_id: number;
  name: string;
  brand: string;
  category: string;
  quantity_sold: number;
  revenue: number;
}

export interface SalesPerformance {
  labels: string[];
  sold_units: number[];
  unsold_units: number[];
}

export interface SalesAnalytics {
  most_bought_items: SalesMostBoughtItem[];
  performance_over_time: SalesPerformance;
}

export interface ItemForecast {
  generic_name: string;
  brand_name: string;
  avg_monthly_qty: number;
  current_qty: number;
  months_remaining: number;
  reorder_qty: number;
}

export interface DashboardReports {
  stock_summary: StockSummary;
  expiry_report: ExpiryReport;
  sales_analytics: SalesAnalytics;
  item_forecast: ItemForecast[];
}

export interface DashboardStatsResponse {
  reports: DashboardReports;
}
