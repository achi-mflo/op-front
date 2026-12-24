/** Types for OP2026 API v1 (see op2026/docs/openapi.yaml). */

export type YesNo = 'Y' | 'N'

export type ApiFieldErrors = Record<string, string[]>

export interface ApiResponse<T, M = Record<string, unknown>> {
  success: true
  message: string
  data: T
  meta: M
}

export interface ApiErrorBody {
  success: false
  message: string
  errors: ApiFieldErrors
}

export interface Org {
  id: string
  name: string
  code: string | null
  mobileno: string
  description: string | null
  address: string | null
  isactive: YesNo
  isperfect: YesNo
}

export type RoleMenu = 'order' | 'product' | 'user' | 'accounting' | 'report' | 'stock'

export interface Role {
  id: string
  name: string
  code: string
  menus: Record<RoleMenu, boolean>
}

export interface UserProfile {
  id: string
  username: string
  name: string
  fullname: string | null
  display_name: string
  mobileno: string | null
  birthday: string | null
  profile_url: string | null
  avatar_url: string
  type: string | null
  code: string | null
  isactive: YesNo
  isfreelance: YesNo
  isemployee: YesNo
  isseller: YesNo
  leave_balance: number
  sick_leave_balance: number
  line_name: string | null
  line_userid: string | null
  org_id: string | null
  role_id: string
  org?: Org | null
  role?: Role | null
}

export interface LoginPayload {
  username: string
  password: string
  device_name?: string
}

export interface LoginResult {
  token: string
  token_type: string
  expires_at: string | null
  user: UserProfile
}

export type UpdateProfilePayload = Partial<
  Pick<UserProfile, 'name' | 'fullname' | 'mobileno' | 'birthday' | 'profile_url' | 'line_name'>
>

export interface UpdatePasswordPayload {
  current_password: string
  password: string
  password_confirmation: string
}

export type OrderStatus =
  | 'DR'
  | 'CF'
  | 'P1'
  | 'WS'
  | 'ST'
  | 'DV'
  | 'ACC'
  | 'RT'
  | 'VO'
  | 'VO_RETURN'
  | 'RECEIVED'

/** Dates are `YYYY-MM-DD` in Thai time. */
export interface DashboardTotal {
  from: string
  to: string
  orders: number
  sales: number
}

export interface DashboardDay {
  date: string
  orders: number
  sales: number
}

export interface DashboardStatus {
  status: OrderStatus
  label: string
  orders: number
}

export interface DashboardOrder {
  id: string
  ordercode: string | null
  orderdate: string
  customer_name: string | null
  totalamt: number
  payment_method: string | null
  status: OrderStatus
  status_label: string
}

/** Sales figures leave out voided orders, `statuses` counts every order. */
export interface DashboardSummary {
  as_of: string
  today: DashboardTotal
  yesterday: DashboardTotal
  month: DashboardTotal
  last_month_same_period: DashboardTotal
  statuses: DashboardStatus[]
  daily: DashboardDay[]
  recent_orders: DashboardOrder[]
}

export interface PageMeta {
  page: number
  per_page: number
  total: number
  last_page: number
}

export type CustomerGroup = 'vip' | 'loyal' | 'new' | 'at_risk' | 'lapsed'

export type CustomerSort = 'sales' | 'purchases' | 'recent'

export interface CustomerFilters {
  period: number
  /** Chosen dates, which replace the period. */
  from?: string
  to?: string
  group: CustomerGroup | 'all'
  sort: CustomerSort
  search?: string
  province?: string
  channel?: string
}

export interface CustomerInsight {
  id: string
  name: string
  /** Partly hidden in lists, e.g. 081xxx5678 */
  mobile: string
  province: string
  channel: string | null
  groups: CustomerGroup[]
  /** Days with at least one order */
  purchases: number
  sales: number
  average: number
  first_date: string
  last_date: string
  days_since_last: number
  interval_days: number | null
}

export interface CustomerInsights {
  as_of: string
  /** Whether the customers' figures cover the chosen period or the last two years. */
  figures: 'period' | 'history'
  summary: {
    customers: number
    sales: number
    sales_per_customer: number
    repeat_customers: number
    repeat_sales: number
  }
  groups: { key: CustomerGroup | 'all'; label: string; customers: number }[]
  provinces: string[]
  channels: { id: string; name: string }[]
  customers: CustomerInsight[]
}

export interface CustomerInsightDetail extends CustomerInsight {
  orders_count: number
  orders: Omit<DashboardOrder, 'customer_name'>[]
  products: { id: string; name: string; orders: number; qty: number }[]
}

export interface ExecutiveTotals {
  from: string
  to: string
  sales: number
  orders: number
  average_order: number
  customers: number
  /** Customers without a purchase in the year before. */
  new_customers: number
  new_sales: number
  voided_orders: number
  voided_sales: number
}

export interface ExecutiveTrendPoint {
  from: string
  to: string
  orders: number
  new_sales: number
  returning_sales: number
}

export interface RankedSales {
  name: string | null
  orders: number
  sales: number
}

/** Sales leave out voided orders. */
export interface ExecutiveSummary {
  as_of: string
  current: ExecutiveTotals
  previous: ExecutiveTotals
  granularity: 'day' | 'week' | 'month'
  trend: ExecutiveTrendPoint[]
  provinces: RankedSales[]
  sellers: RankedSales[]
  products: { name: string; orders: number; qty: number }[]
  payments: RankedSales[]
}
