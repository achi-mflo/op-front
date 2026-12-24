import { apiRequest } from './api'
import type { ExecutiveSummary } from './types'

export const reportService = {
  executiveSummary: (query: { from: string; to: string; compare: 'previous' | 'year' }) =>
    apiRequest<ExecutiveSummary>('/executive-summary', { query }),
}
