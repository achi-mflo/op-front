import { apiDownload, apiRequest } from './api'
import type { CustomerFilters, CustomerInsightDetail, CustomerInsights, PageMeta } from './types'

export const customerService = {
  list: (filters: CustomerFilters, page = 1) =>
    apiRequest<CustomerInsights, PageMeta>('/customer-insights', { query: { ...filters, page } }),
  get: (id: string) =>
    apiRequest<CustomerInsightDetail>(`/customer-insights/${encodeURIComponent(id)}`),
  /** CSV of every customer that matches, with full mobile numbers. */
  export: (filters: CustomerFilters) =>
    apiDownload('/customer-insights/export', { ...filters }),
}
