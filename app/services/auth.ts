import { apiRequest } from './api'
import type { LoginPayload, LoginResult, UserProfile } from './types'

export const authService = {
  login: (payload: LoginPayload) =>
    apiRequest<LoginResult>('/auth/login', {
      method: 'POST',
      body: { device_name: 'nuxt-web', ...payload },
    }),
  me: () => apiRequest<UserProfile>('/auth/me', { timeout: 10_000 }),
  logout: () => apiRequest<null>('/auth/logout', { method: 'POST' }),
  logoutAll: () => apiRequest<null>('/auth/logout-all', { method: 'POST' }),
}
