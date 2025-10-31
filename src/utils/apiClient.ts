import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  private api: APIRequestContext;
  constructor(api: APIRequestContext) {
    this.api = api;
  }

  async get<T = unknown>(url: string): Promise<T> {
    const res: APIResponse = await this.api.get(url);
    if (!res.ok()) {
      throw new Error(`GET ${url} failed: ${res.status()} ${await res.text()}`);
    }
    return (await res.json()) as T;
  }
}
