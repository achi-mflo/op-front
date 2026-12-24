import { FetchError } from 'ofetch'
import { getToken } from './token'
import type { ApiErrorBody, ApiFieldErrors, ApiResponse } from './types'

/** `status` is 0 when the server could not be reached. */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly errors: ApiFieldErrors = {},
  ) {
    super(message)
    this.name = 'ApiError'
  }

  /** First validation message of a field. */
  fieldError(field: string): string | undefined {
    return this.errors[field]?.[0]
  }
}

interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: Record<string, unknown> | object
  query?: Record<string, unknown>
  /** Milliseconds */
  timeout?: number
}

let unauthorizedHandler: (() => void) | undefined

/** Called when the API rejects the token that is currently stored. */
export const onUnauthorized = (handler: () => void) => {
  unauthorizedHandler = handler
}

/** Calls the API and returns the full `{ success, message, data, meta }` envelope. */
export async function apiRequest<T, M = Record<string, unknown>>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<ApiResponse<T, M>> {
  return request((defaults) => $fetch<ApiResponse<T, M>>(path, { ...options, ...defaults }))
}

/** Downloads a file that needs the session token, which a plain link cannot send. */
export async function apiDownload(path: string, query?: Record<string, unknown>): Promise<Blob> {
  return request((defaults) => $fetch(path, { query, ...defaults, responseType: 'blob' }))
}

async function request<R>(
  send: (defaults: { baseURL: string; headers: Record<string, string>; retry: 0 }) => Promise<R>,
): Promise<R> {
  const token = getToken()

  try {
    return await send({
      baseURL: useRuntimeConfig().public.apiBase,
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      retry: 0,
    })
  } catch (error) {
    if (!(error instanceof FetchError)) throw error

    const status = error.status ?? 0
    const body = error.data as Partial<ApiErrorBody> | undefined

    // Ignore late 401s that belong to a token which has already been replaced.
    if (status === 401 && token && token === getToken()) unauthorizedHandler?.()

    throw new ApiError(
      body?.message ||
        (status ? `Request failed (${status})` : 'Unable to connect to the server'),
      status,
      body?.errors,
    )
  }
}
