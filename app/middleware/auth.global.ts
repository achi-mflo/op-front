import { useAuth } from '@/composables/useAuth'

/** Every page requires a session that the API has confirmed, except the sign-in page. */
export default defineNuxtRouteMiddleware(async (to) => {
  const { ensureSession } = useAuth()
  const signedIn = await ensureSession()

  if (to.path.replace(/\/+$/, '') === '/signin') {
    return signedIn ? navigateTo(redirectTarget(to.query.redirect), { replace: true }) : undefined
  }

  if (!signedIn) {
    return navigateTo(
      { path: '/signin', query: to.fullPath === '/' ? {} : { redirect: to.fullPath } },
      { replace: true },
    )
  }
})

/** Only paths inside this app are accepted. */
function redirectTarget(value: unknown) {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : '/'
}
