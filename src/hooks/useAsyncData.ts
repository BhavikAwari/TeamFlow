import { useCallback, useEffect, useState } from 'react'
import { toApiError } from '../services/api'

export interface AsyncData<T> {
  data: T | null
  isLoading: boolean
  error: string | null
  reload: () => Promise<void>
  setData: React.Dispatch<React.SetStateAction<T | null>>
}

/**
 * Shared request state for API-backed screens. It never substitutes fixtures:
 * a failed request remains an error state until the user retries it.
 */
export function useAsyncData<T>(request: () => Promise<T>, enabled = true): AsyncData<T> {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(enabled)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      setData(await request())
    } catch (caught) {
      setError(toApiError(caught).message)
    } finally {
      setIsLoading(false)
    }
  }, [request, enabled])

  useEffect(() => { void reload() }, [reload])

  return { data, isLoading, error, reload, setData }
}
