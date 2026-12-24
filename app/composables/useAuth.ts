import { computed, readonly, ref } from 'vue'
import { ApiError, authService, type LoginPayload, type UserProfile } from '@/services'
import { clearToken, getToken, setToken } from '@/services/token'

const user = ref<UserProfile | null>(null)
const isAuthenticated = computed(() => user.value !== null)

const clearSession = () => {
  clearToken()
  user.value = null
}

/** Use after profile updates or an org switch, which return the new profile. */
const setUser = (profile: UserProfile) => {
  user.value = profile
}

const login = async (payload: LoginPayload, keepLoggedIn = false) => {
  const { data } = await authService.login(payload)
  setToken(data.token, keepLoggedIn)
  user.value = data.user
}

/** Loads the user of a stored token, e.g. after a page reload. */
const restoreSession = async () => {
  const token = getToken()
  if (!token) return

  try {
    const { data } = await authService.me()
    if (getToken() === token) user.value = data
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    // 401 is handled by the API client; 403 means the account was deactivated.
    // Keep the token on other failures, such as the server being unreachable.
    if (error.status === 403 && getToken() === token) clearSession()
  }
}

/** Resolves to true only when there is a token and the API has confirmed its user. */
const ensureSession = async () => {
  if (!getToken()) user.value = null // e.g. signed out in another tab
  else if (!user.value) await restoreSession()
  return user.value !== null
}

/** Always ends the local session, even when the API cannot be reached. */
const logout = async (allDevices = false) => {
  try {
    if (getToken()) await (allDevices ? authService.logoutAll() : authService.logout())
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
  } finally {
    clearSession()
  }
}

export function useAuth() {
  return {
    user: readonly(user),
    isAuthenticated,
    login,
    logout,
    ensureSession,
    clearSession,
    setUser,
  }
}
