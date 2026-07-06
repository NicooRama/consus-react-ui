/** A plain query-params object (string keys, arbitrary serializable values). */
export type QueryParamsObject = Record<string, unknown>

/**
 * Inlined from `@consus/js-utils` (`ObjectUtils.isObjectEmpty`): a plain object
 * with no own enumerable keys.
 */
const isObjectEmpty = (obj: object): boolean =>
  Object.entries(obj).length === 0 && obj.constructor === Object

/**
 * Serialize a query-params object into a `?a=1&b=2` string.
 * Returns an empty string when there is nothing to serialize.
 * When `resetPage` is `true` (the default) the `pageNumber` param is dropped.
 */
export const queryParamsObjectToString = (
  queryParams: QueryParamsObject,
  resetPage = true,
): string => {
  if (isObjectEmpty(queryParams)) {
    return ''
  }

  const params: QueryParamsObject = { ...queryParams }

  if (resetPage) {
    delete params.pageNumber
  }

  const queryParamsString = Object.keys(params)
    .map((key) => `${key}=${String(params[key])}`)
    .join('&')

  return `?${queryParamsString}`
}

/**
 * Toggle-merge `value` into `queryParams`: a key whose value already matches is
 * removed, otherwise it is set. Returns a new object (does not mutate the input).
 */
export const getUpdatedQueryParams = <T extends Record<string, unknown>>(
  queryParams: QueryParamsObject,
  value: T,
): QueryParamsObject => {
  const updatedQueryParams: QueryParamsObject = { ...queryParams }

  ;(Object.keys(value) as Array<keyof T & string>).forEach((key) => {
    if (updatedQueryParams[key] !== value[key]) {
      updatedQueryParams[key] = value[key]
    } else {
      delete updatedQueryParams[key]
    }
  })

  return updatedQueryParams
}
