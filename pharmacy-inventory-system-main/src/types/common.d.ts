export interface MessageResponse {
  message: string;
}

export interface ErrorResponse {
  detail: string;
}

export interface ValidationErrorDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface ValidationErrorResponse {
  detail: ValidationErrorDetail[];
}

export interface PaginatedResponse {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface ApiRequestConfig {
  skipDeduplication?: boolean;
  signal?: AbortSignal;
}
