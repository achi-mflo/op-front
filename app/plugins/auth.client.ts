import { useAuth } from '@/composables/useAuth'
import { onUnauthorized } from '@/services/api'

export default defineNuxtPlugin(() => {
  const router = useRouter()
  const { clearSession, isAuthenticated } = useAuth()

  onUnauthorized(() => {
    // While a stored token is being checked, the auth middleware does the redirect.
    const wasSignedIn = isAuthenticated.value
    clearSession()
    if (wasSignedIn) {
      router.push({ path: '/signin', query: { redirect: router.currentRoute.value.fullPath } })
    }
  })
})
