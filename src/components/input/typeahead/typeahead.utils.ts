import type { TypeaheadOption } from './Typeahead'

/** Shape of items that may carry a persisted `_id` and a display `name`. */
export interface TypeaheadNewItem {
  _id?: unknown
  name?: string
}

/**
 * Must be used when the `allowNew` prop is enabled: keeps persisted items as-is
 * and reduces brand-new (free-typed) items to `{ name }`.
 */
export const parseTypeaheadNewItems = <T extends TypeaheadNewItem>(items: T[]): (T | { name: string | undefined })[] =>
  items.map((item) => {
    if (item._id) return item
    return { name: item.name }
  })

/** State passed by react-bootstrap-typeahead to an `allowNew` predicate. */
export interface AllowNewState {
  text: string
  options: TypeaheadOption[]
}

/**
 * Builds an `allowNew` predicate: a new item is allowed only when it is not
 * already present among the current options plus the provided `values`.
 */
export const allowNew =
  (values: TypeaheadOption[], comparatorKey: string | null) =>
  (_: TypeaheadOption[], state: AllowNewState): boolean => {
    const newItem = state.text
    const options = [...state.options, ...values]
    if (!comparatorKey) return options.every((item) => item !== newItem)
    return options.every((item) => (item as Record<string, unknown>)[comparatorKey] !== newItem)
  }
