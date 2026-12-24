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
