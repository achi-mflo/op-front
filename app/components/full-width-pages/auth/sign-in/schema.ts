export interface SignInFormData {
  username: string
  password: string
  keepLoggedIn?: boolean
}

export const validateSignIn = (data: SignInFormData) => {
  const errors: Partial<Record<keyof SignInFormData, string>> = {}

  if (!data.username.trim()) errors.username = 'Username is required'
  if (!data.password) errors.password = 'Password is required'

  return errors
}
