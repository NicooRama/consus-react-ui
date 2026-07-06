import { useLocation } from 'react-router-dom'
import qs, { type ParsedQs } from 'qs'

/** Parse the current location's query string into an object. */
export const useQueryParams = (): ParsedQs => {
  const { search } = useLocation()
  return qs.parse(search, { ignoreQueryPrefix: true })
}

/** Read a single query-param value from the current location. */
export const useQueryParamValue = (value: string): ParsedQs[string] => {
  const search = useQueryParams()
  return search[value]
}

/**
 * Read a query-param value and split it into an array (comma-separated by
 * default). Returns an empty array when the param is absent.
 */
export const useQueryParamArrayValue = (value: string, separator = ','): string[] => {
  const values = useQueryParamValue(value)
  if (!values) {
    return []
  }
  return (values as string).split(separator)
}
