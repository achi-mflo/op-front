import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { CustomerFilters, CustomerSort } from '@/services'
import { customerGroups } from '@/utils/customer-group'
import { lastDays, parseRange, thaiToday } from '@/utils/date-range'

/** Keys are the periods of the API, in days. */
export const periods = [lastDays(30), lastDays(90), lastDays(365, '1 ปีล่าสุด')]

/** Customers are only listed when they bought something in the last year. */
export const firstDate = thaiToday().subtract({ days: 364 }).toString()

export const sorts: { value: CustomerSort; label: string }[] = [
  { value: 'sales', label: 'ซื้อเยอะสุด' },
  { value: 'purchases', label: 'ซื้อบ่อยสุด' },
  { value: 'recent', label: 'ซื้อล่าสุด' },
]

const defaults = { period: 90, group: 'all', sort: 'sales' } as const

/** Filters live in the URL, so reload, back and shared links keep them. */
export function useCustomerFilters() {
  const route = useRoute()
  const router = useRouter()
  const path = route.path

  const text = (key: string) => {
    const value = route.query[key]
    return typeof value === 'string' && value ? value : undefined
  }

  const filters = computed<CustomerFilters>(() => {
    const group = text('group')
    return {
      period: Number(periods.find(({ key }) => key === text('period'))?.key ?? defaults.period),
      ...parseRange(route.query.from, route.query.to, { min: firstDate }),
      group:
        group && group in customerGroups ? (group as CustomerFilters['group']) : defaults.group,
      sort: sorts.find(({ value }) => value === text('sort'))?.value ?? defaults.sort,
      search: text('search'),
      province: text('province'),
      channel: text('channel'),
    }
  })

  const page = computed(() => Math.max(1, Math.trunc(Number(text('page'))) || 1))

  const navigate = (next: Partial<CustomerFilters>, nextPage: number, replace = false) => {
    if (route.path !== path) return
    const query: Record<string, string> = {}
    for (const [key, value] of Object.entries({ ...filters.value, ...next })) {
      if (value && value !== defaults[key as keyof typeof defaults]) query[key] = String(value)
    }
    if (nextPage > 1) query.page = String(nextPage)
    void router[replace ? 'replace' : 'push']({ path, query })
  }

  return {
    filters,
    page,
    /** Any other filter starts again at the first page. */
    setFilters: (next: Partial<CustomerFilters>, replace = false) => navigate(next, 1, replace),
    setPage: (next: number) => navigate({}, next),
  }
}
