export interface ServiceClientOptions {
  baseUrl: string;
  timeoutMs: number;
}

export interface RequestOptions {
  path: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  correlationId?: string;
  authorization?: string;
  body?: unknown;
}

export class ServiceClient {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(options: ServiceClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.timeoutMs = options.timeoutMs;
  }

  async request<T>(options: RequestOptions): Promise<T> {
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    if (options.correlationId) {
      headers["X-Correlation-Id"] = options.correlationId;
    }
    if (options.authorization) {
      headers.Authorization = options.authorization;
    }
    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${this.baseUrl}${options.path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: AbortSignal.timeout(this.timeoutMs),
    });

    if (!response.ok) {
      throw new Error(`Upstream ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  }
}
