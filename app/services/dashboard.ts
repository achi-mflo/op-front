import { apiRequest } from './api'
import type { DashboardSummary } from './types'

export const dashboardService = {
  get: () => apiRequest<DashboardSummary>('/dashboard'),
}
