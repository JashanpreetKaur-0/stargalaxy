import { DataSourceInfo } from '../types/moment';

/**
 * Backend API configuration.
 * Set VITE_API_BASE_URL in a .env file (e.g., https://your-backend-host/api)
 * when connecting to your external backend server.
 */
const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';

export const API_BASE_URL: string | null = rawBaseUrl ? rawBaseUrl.replace(/\/+$/, '') : null;

export const API_ENDPOINTS = {
  moments: '/moments',
  momentById: (id: string) => `/moments/${encodeURIComponent(id)}`,
  toggleStarlight: (id: string) => `/moments/${encodeURIComponent(id)}/starlight`,
  reflections: (id: string) => `/moments/${encodeURIComponent(id)}/reflections`,
  dailyReplay: '/moments/daily-replay',
  myMoments: '/moments/mine',
} as const;

export function getDataSourceInfo(): DataSourceInfo {
  return {
    mode: API_BASE_URL ? 'api' : 'preview-mock',
    apiBaseUrl: API_BASE_URL,
  };
}

export class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError('VITE_API_BASE_URL is not configured.', 0);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new ApiError(errorText || `API request failed (${response.status})`, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
