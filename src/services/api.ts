import axios, { AxiosError } from 'axios'
import type { ApiError } from '../types'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() || ''

/** API-backed mutations and data fetching stay unavailable until a real backend URL is configured. */
export const isApiConfigured = Boolean(apiBaseUrl)

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})

function hasApiErrorShape(error: unknown): error is ApiError {
  if (typeof error !== 'object' || error === null || !('message' in error) || typeof error.message !== 'string') return false
  return 'status' in error || 'fieldErrors' in error
}

function fallbackMessage(status?: number): string {
  if (!status) return 'We couldn’t reach the server. Check your connection and try again.'
  if (status === 401) return 'Your session has expired or your credentials were not accepted. Please sign in again.'
  if (status === 403) return 'You don’t have permission to complete this action.'
  if (status === 404) return 'The requested item could not be found. It may have been removed.'
  if (status === 409) return 'This change conflicts with an existing record. Refresh the page and try again.'
  if (status === 422) return 'Some information needs to be corrected before you can continue.'
  if (status === 429) return 'Too many requests were sent. Please wait a moment and try again.'
  if (status >= 500) return 'The server could not complete this request. Please try again shortly.'
  return 'Something went wrong. Please try again.'
}

/** Converts Axios, service-layer, and unexpected failures into a safe user-facing error. */
export function toApiError(error: unknown): ApiError {
  if (hasApiErrorShape(error)) return error

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; errors?: Record<string, string> }>
    const status = axiosError.response?.status
    return {
      message: axiosError.response?.data?.message || fallbackMessage(status),
      status,
      fieldErrors: axiosError.response?.data?.errors,
    }
  }

  return { message: 'Something unexpected happened. Please try again.' }
}

export default api
