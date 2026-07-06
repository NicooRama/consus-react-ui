import { useCallback, useState } from 'react'

/** Setter that updates the data and, optionally, the loading flag in one call. */
export type SetLoadingData<T> = (data: T, loading?: boolean) => void

/**
 * Track a piece of async data together with a loading flag.
 *
 * Returns a typed tuple:
 * ```ts
 * const [data, setData, loading, setLoading] = useLoadingState<User[]>([])
 * setData(users, false)
 * ```
 */
export function useLoadingState<T>(
  initialData: T,
  initialLoading = true,
): [T, SetLoadingData<T>, boolean, (loading: boolean) => void] {
  const [data, setDataState] = useState<T>(initialData)
  const [loading, setLoading] = useState(initialLoading)

  const setData = useCallback<SetLoadingData<T>>((nextData, nextLoading) => {
    setDataState(nextData)
    if (nextLoading != null) setLoading(nextLoading)
  }, [])

  return [data, setData, loading, setLoading]
}
