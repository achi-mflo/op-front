const TOKEN_KEY = 'op-auth-token'

export const getToken = (): string | null =>
  sessionStorage.getItem(TOKEN_KEY) ?? localStorage.getItem(TOKEN_KEY)

/** `persist` keeps the token after the browser is closed. */
export const setToken = (token: string, persist: boolean) => {
  clearToken()
  const storage = persist ? localStorage : sessionStorage
  storage.setItem(TOKEN_KEY, token)
}

export const clearToken = () => {
  sessionStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(TOKEN_KEY)
}
