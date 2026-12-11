import { APIRequestContext, APIResponse } from '@playwright/test';

export interface Brand {
  id: string;
  name: string;
  slug: string;
}

export interface CreateBrandPayload {
  name: string;
  slug: string;
}

export class BrandsApi {
  constructor(
    private readonly request: APIRequestContext,
    private readonly apiURL: string,
    private readonly token?: string
  ) {}

  private get authHeaders(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  async getAll(): Promise<Brand[]> {
    const response = await this.request.get(`${this.apiURL}/brands`);
    const body = await response.json();
    return Array.isArray(body) ? body : (body.data ?? []);
  }

  async create(payload: CreateBrandPayload): Promise<APIResponse> {
    return this.request.post(`${this.apiURL}/brands`, {
      headers: this.authHeaders,
      data: payload,
    });
  }

  async delete(id: string): Promise<APIResponse> {
    return this.request.delete(`${this.apiURL}/brands/${id}`, {
      headers: this.authHeaders,
    });
  }
}
