import { useCallback } from 'react'
import { useNavigate, type NavigateFunction } from 'react-router-dom'
import type { ParsedQs } from 'qs'
import { queryParamsObjectToString, type QueryParamsObject } from '../utils/router.utils'
import { scrollToTop } from '../utils/window.utils'
import { useQueryParams, useQueryParamValue } from './router.hooks'

const onSingleValueFilterChange = <T,>(
  filterKey: string,
  filterValueAccessor: keyof T,
  unselectEnabled: boolean,
  queryParams: ParsedQs,
  navigate: NavigateFunction,
) => {
  return (filterEntity: T): void => {
    const updatedQueryParams: QueryParamsObject = { ...queryParams }
    if (updatedQueryParams[filterKey] !== filterEntity[filterValueAccessor]) {
      updatedQueryParams[filterKey] = filterEntity[filterValueAccessor]
    } else if (unselectEnabled) {
      delete updatedQueryParams[filterKey]
    }
    navigate({
      search: queryParamsObjectToString(updatedQueryParams),
    })
    scrollToTop()
  }
}

/**
 * Bind a single-value filter to a query param. Returns the currently-selected
 * entity (matched by `filterValueAccessor`) and a factory that produces the
 * change handler. Uses react-router-dom v7 navigation.
 */
export const useSingleValueFilter = <T,>(
  entities: T[],
  filterKey: string,
  filterValueAccessor: keyof T,
  unselectEnabled = true,
): [T | undefined, () => (selected: T) => void] => {
  const navigate = useNavigate()
  const selectedStringValue = useQueryParamValue(filterKey)
  const selected = entities.find(
    (entity) => (entity[filterValueAccessor] as unknown) === (selectedStringValue as unknown),
  )
  const queryParams = useQueryParams()

  const onChange = useCallback(
    () =>
      onSingleValueFilterChange(
        filterKey,
        filterValueAccessor,
        unselectEnabled,
        queryParams,
        navigate,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [queryParams],
  )

  return [selected, onChange]
}
