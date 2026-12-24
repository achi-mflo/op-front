import { apiRequest } from './api'
import type {
  Org,
  Role,
  UpdatePasswordPayload,
  UpdateProfilePayload,
  UserProfile,
} from './types'

export const profileService = {
  get: () => apiRequest<UserProfile>('/profile'),
  update: (payload: UpdateProfilePayload) =>
    apiRequest<UserProfile>('/profile', { method: 'PATCH', body: payload }),
  updatePassword: (payload: UpdatePasswordPayload) =>
    apiRequest<null>('/profile/password', { method: 'PATCH', body: payload }),
  orgs: () => apiRequest<Org[], { count: number }>('/profile/orgs'),
  switchOrg: (orgId: string) =>
    apiRequest<UserProfile>('/profile/org', { method: 'PATCH', body: { org_id: orgId } }),
  role: () => apiRequest<Role | null>('/profile/role'),
}
