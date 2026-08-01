import {ENV} from '@core/config/env';
import {getTokens, setTokens} from '@core/storage/secureStorage';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type RequestOptions = {
  headers?: Record<string, string>;
  body?: unknown;
  params?: Record<string, string>;
};

function mockDelay(): Promise<void> {
  const ms = 400 + Math.random() * 400;
  return new Promise(resolve => setTimeout(resolve, ms));
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private buildURL(path: string, params?: Record<string, string>): string {
    const url = `${this.baseURL}${path}`;
    if (!params) {
      return url;
    }
    const qs = new URLSearchParams(params).toString();
    return `${url}?${qs}`;
  }

  private async request<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    if (ENV.USE_MOCK) {
      await mockDelay();
    }

    const tokens = await getTokens();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (tokens?.accessToken) {
      headers.Authorization = `Bearer ${tokens.accessToken}`;
    }

    const url = this.buildURL(path, options.params);

    const res = await fetch(url, {
      method,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (res.status === 401) {
      const refreshed = await this.tryRefresh();
      if (refreshed) {
        return this.request(method, path, options);
      }
      throw new Error('Unauthorized');
    }

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API ${res.status}: ${text}`);
    }

    return res.json() as Promise<T>;
  }

  private async tryRefresh(): Promise<boolean> {
    const tokens = await getTokens();
    if (!tokens?.refreshToken) {
      return false;
    }

    try {
      const res = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({refreshToken: tokens.refreshToken}),
      });

      if (!res.ok) {
        return false;
      }

      const data = (await res.json()) as {
        accessToken: string;
        refreshToken: string;
      };
      await setTokens(data);
      return true;
    } catch {
      return false;
    }
  }

  get<T>(path: string, options?: RequestOptions) {
    return this.request<T>('GET', path, options);
  }

  post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>('POST', path, {...options, body});
  }

  put<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>('PUT', path, {...options, body});
  }

  patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>('PATCH', path, {...options, body});
  }

  delete<T>(path: string, options?: RequestOptions) {
    return this.request<T>('DELETE', path, options);
  }
}

export const apiClient = new ApiClient(ENV.API_URL);
