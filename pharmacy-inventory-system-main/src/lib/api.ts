import type { ApiRequestConfig, ErrorResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const PUBLIC_ENDPOINTS = [
  '/auth/login',
  '/auth/forgot-password',
  '/reset-password',
];

const pendingRequests = new Map<string, Promise<unknown>>();

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: ErrorResponse | unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function isPublicEndpoint(endpoint: string): boolean {
  return PUBLIC_ENDPOINTS.some(publicEndpoint =>
    endpoint.startsWith(publicEndpoint)
  );
}

function getAccessToken(): string | null {
  return (typeof window !== 'undefined')
    ? localStorage.getItem('access_token')
    : null;
}

function createRequestKey(endpoint: string, options: RequestInit): string {
  return `${options.method || 'GET'}:${endpoint}:${JSON.stringify(options.body || '')}`;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  config: ApiRequestConfig = {}
): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  const { skipDeduplication = false, signal } = config;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (!isPublicEndpoint(endpoint)) {
    const token = getAccessToken();

    if (!token)
      throw new ApiError(401, 'No access token found. Please login.');

    headers['Authorization'] = `Bearer ${token}`;
  }

  const requestOptions: RequestInit = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
    signal,
  };

  if (!skipDeduplication) {
    const requestKey = createRequestKey(endpoint, requestOptions);
    const pendingRequest = pendingRequests.get(requestKey);

    if (pendingRequest) return pendingRequest as Promise<T>;

    const request = executeRequest<T>(url, requestOptions);
    pendingRequests.set(requestKey, request);

    try {
      const result = await request;
      return result;
    } finally {
      pendingRequests.delete(requestKey);
    }
  }

  return executeRequest<T>(url, requestOptions);
}

async function executeRequest<T>(url: string, options: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, options);

    if (response.status === 401 && typeof window !== 'undefined')
      window.dispatchEvent(new CustomEvent('auth:expired'));

    if (response.status === 204) return undefined as T;

    let data: unknown;
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json'))
      data = await response.json();
    else
      data = await response.text();

    if (!response.ok) {
      const errorData = data as ErrorResponse | { message?: string };
      const errorMessage =
        typeof errorData === 'object' && errorData !== null && 'detail' in errorData
          ? (errorData as ErrorResponse).detail
          : typeof errorData === 'object' && errorData !== null && 'message' in errorData
            ? errorData.message
            : `Request failed with status ${response.status}`;

      throw new ApiError(response.status, errorMessage ?? 'Unknown error', data);
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error instanceof Error) {
      if (error.name === 'AbortError')
        throw new ApiError(0, 'Request was cancelled');

      throw new ApiError(0, `Network error: ${error.message}`);
    }

    throw new ApiError(0, 'An unknown error occurred');
  }
}

export async function apiGet<T>(
  endpoint: string,
  config?: ApiRequestConfig
): Promise<T> {
  return apiRequest<T>(endpoint, { method: 'GET' }, config);
}

export async function apiPost<T, B = Record<string, unknown>>(
  endpoint: string,
  body?: B,
  config?: ApiRequestConfig
): Promise<T> {
  return apiRequest<T>(
    endpoint,
    {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    },
    config
  );
}

export async function apiPatch<T, B = Record<string, unknown>>(
  endpoint: string,
  body?: B,
  config?: ApiRequestConfig
): Promise<T> {
  return apiRequest<T>(
    endpoint,
    {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    },
    config
  );
}

export async function apiDelete<T>(
  endpoint: string,
  config?: ApiRequestConfig
): Promise<T> {
  return apiRequest<T>(endpoint, { method: 'DELETE' }, config);
}

export async function apiGetCompressed<T>(
  endpoint: string,
  config?: ApiRequestConfig
): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  const { signal } = config ?? {};

  const headers: Record<string, string> = {};

  if (!isPublicEndpoint(endpoint)) {
    const token = getAccessToken();

    if (!token)
      throw new ApiError(401, 'No access token found. Please login.');

    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers,
      signal,
    });

    if (response.status === 401 && typeof window !== 'undefined')
      window.dispatchEvent(new CustomEvent('auth:expired'));

    if (!response.ok) throw new ApiError(
      response.status,
      `Request failed with status ${response.status}`
    );

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const { inflate } = await import('pako');

    let decompressed: string;

    if (bytes[0] === 0x1f && bytes[1] === 0x8b)
      decompressed = inflate(bytes, { to: 'string' });
    else {
      const text = new TextDecoder().decode(bytes);

      try {
        const parsed = JSON.parse(text);

        if (parsed.data && typeof parsed.data === 'string') {
          const binaryString = atob(parsed.data);
          const gzipBytes = new Uint8Array(binaryString.length);

          for (let i = 0; i < binaryString.length; i++)
            gzipBytes[i] = binaryString.charCodeAt(i);

          decompressed = inflate(gzipBytes, { to: 'string' });
        } else return parsed as T;
      } catch {
        const binaryString = atob(text.trim());
        const gzipBytes = new Uint8Array(binaryString.length);

        for (let i = 0; i < binaryString.length; i++)
          gzipBytes[i] = binaryString.charCodeAt(i);

        decompressed = inflate(gzipBytes, { to: 'string' });
      }
    }

    return JSON.parse(decompressed) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error instanceof Error) {
      if (error.name === 'AbortError')
        throw new ApiError(0, 'Request was cancelled');

      throw new ApiError(0, `Network error: ${error.message}`);
    }

    throw new ApiError(0, 'An unknown error occurred');
  }
}

export async function apiGetFile(
  endpoint: string,
  config?: ApiRequestConfig
): Promise<Blob> {
  const url = `${API_URL}${endpoint}`;
  const { signal } = config ?? {};

  const headers: Record<string, string> = {};

  if (!isPublicEndpoint(endpoint)) {
    const token = getAccessToken();

    if (!token)
      throw new ApiError(401, 'No access token found. Please login.');

    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers,
      signal,
    });

    if (response.status === 401 && typeof window !== 'undefined')
      window.dispatchEvent(new CustomEvent('auth:expired'));

    if (!response.ok) throw new ApiError(
      response.status,
      `Request failed with status ${response.status}`
    );

    return await response.blob();
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error instanceof Error) {
      if (error.name === 'AbortError')
        throw new ApiError(0, 'Request was cancelled');

      throw new ApiError(0, `Network error: ${error.message}`);
    }

    throw new ApiError(0, 'An unknown error occurred');
  }
}

export function createAbortController(): AbortController {
  return new AbortController();
}

export function clearPendingRequests(): void {
  pendingRequests.clear();
}
