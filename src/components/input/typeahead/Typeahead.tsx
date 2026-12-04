import { useEffect, useId, useState, type ChangeEvent, type ReactNode } from 'react'
import {
  Typeahead as ReactTypeahead,
  AsyncTypeahead,
  type TypeaheadComponentProps,
  type UseAsyncProps,
} from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'

import { cx } from '../../../utils/cx'
import { InputFrame } from '../InputFrame'
import type { InputSize } from '../Input'
import { typeaheadConfig } from './typeahead.config'

/** Options may be plain strings or objects, mirroring react-bootstrap-typeahead. */
export type TypeaheadOption = string | Record<string, unknown>

// --- Inlined `@consus/js-utils` helpers -------------------------------------
const removeAccents = (str: string) => str.normalize('NFD').replace(/[̀-ͯ]/g, '')
const normalize = (str: string) => removeAccents(str.toLowerCase())

/** Comparator that prioritises options whose (normalized) value starts with `searchText`. */
const sortPrioritizingStart =
  <T extends TypeaheadOption>(searchText: string, property?: string) =>
  (r1: T, r2: T): number => {
    if (property) {
      if (!(r1 as Record<string, unknown>)[property]) return 1
      if (!(r2 as Record<string, unknown>)[property]) return -1
    }
    const str1 = normalize(String(property ? (r1 as Record<string, unknown>)[property] : r1))
    const str2 = normalize(String(property ? (r2 as Record<string, unknown>)[property] : r2))
    if (str1.startsWith(searchText)) return -1
    if (str2.startsWith(searchText)) return 1
    if (str1 < str2) return -1
    if (str1 > str2) return 1
    return 0
  }
// ----------------------------------------------------------------------------


export interface TypeaheadProps<T extends TypeaheadOption = TypeaheadOption>
  extends Omit<
    TypeaheadComponentProps,
    'options' | 'size' | 'selected' | 'defaultSelected' | 'onChange' | 'onInputChange'
  > {
  controlledSort?: boolean
  type?: 'normal' | 'async'
  loading?: boolean
  resultsPerPage?: number
  options: T[]
  selected?: T[]
  defaultSelected?: T[]
  onChange?: (selected: T[]) => void
  onInputChange?: (text: string, event: ChangeEvent<HTMLInputElement>) => void
  /** Async-only: called when the query changes and results must be fetched. */
  onSearch?: (query: string) => void
  promptText?: ReactNode
  searchText?: ReactNode
  useCache?: boolean

  label?: string
  helperText?: string
  errorText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  required?: boolean
  size?: InputSize
  disabled?: boolean
  id?: string
}

/**
 * El chrome del input lo aporta `.consus-field` — la misma clase que usan
 * `BaseInput` y `Select`, definida en `styles/field.css`.
 *
 * Se pasa por `inputProps.className` porque el `<input>` real lo renderiza
 * react-bootstrap-typeahead: no es markup nuestro y no podemos ponerle utilities
 * directamente. Los ajustes sobre `.rbt-*` viven en `vendor/typeahead-wrapper.css`.
 */
const FIELD_SIZE_CLASS: Record<InputSize, string> = {
  sm: 'consus-field consus-field-sm',
  md: 'consus-field consus-field-md',
  lg: 'consus-field consus-field-lg',
}

export function Typeahead<T extends TypeaheadOption = TypeaheadOption>({
  size = 'md',
  options,
  onInputChange,
  controlledSort = false,
  type = 'normal',
  loading = false,
  resultsPerPage,
  onPaginate = () => {},
  label,
  helperText,
  errorText,
  leftIcon,
  rightIcon,
  required = false,
  disabled,
  id,
  ...props
}: TypeaheadProps<T>) {
  const reactId = useId()
  const inputId = id ?? `typeahead-${reactId}`
  const helperId = `${inputId}-helper`
  const hasError = !!errorText
  const helperContent = errorText ?? helperText

  const [sortedOptions, setSortedOptions] = useState<T[]>([])

  useEffect(() => {
    if (!controlledSort) {
      return
    }
    setSortedOptions([...options])
  }, [options, options.length, controlledSort])

  const setNormalizedSearchText = (text: string, e: ChangeEvent<HTMLInputElement>) => {
    if (onInputChange) {
      onInputChange(text, e)
    }
    if (!controlledSort) {
      return
    }
    const searchText = normalize(text.trim())
    if (!searchText) setSortedOptions([...options])
    const labelKeyProp = typeof props.labelKey === 'string' ? props.labelKey : undefined
    sortedOptions.sort(sortPrioritizingStart<T>(searchText, labelKeyProp))
  }

  const inputProps = {
    ...(props.inputProps ?? {}),
    required,
    'aria-required': required || undefined,
    'aria-invalid': hasError || undefined,
    'aria-describedby': helperContent ? helperId : undefined,
    className: cx(FIELD_SIZE_CLASS[size], (props.inputProps as { className?: string })?.className),
  }

  const sharedProps = {
    id: inputId,
    // El wrapper NO lleva el chrome de campo: eso va en el `<input>` interno vía
    // `inputProps`. El wrapper solo lleva `consus-typeahead` (más abajo), el hook
    // para los ajustes sobre el markup `.rbt-*`.
    size: size === 'md' ? undefined : size,
    isLoading: loading,
    disabled,
    ...typeaheadConfig,
    clearButton: true,
    options: controlledSort ? sortedOptions : options,
    onInputChange: setNormalizedSearchText,
    onSearch: () => {},
    onPaginate,
    maxResults: resultsPerPage != null ? resultsPerPage - 1 : undefined,
    minLength: 2,
    paginate: true,
    useCache: false,
    ...props,
    // Después del spread: un `className` del caller (FormTypeahead pasa
    // `form-input-control`) pisaba `consus-typeahead` y el menú quedaba sin
    // fondo, borde ni z-index, encimado sobre lo que hubiera debajo.
    className: cx('consus-typeahead', props.className),
    inputProps,
  }

  // react-bootstrap-typeahead types `options`/`onChange`/`selected` with `any`,
  // which clashes (by variance) with our strongly-typed generic props. Bridge to
  // the library's prop shape at this single, contained boundary.
  const bridgeProps = sharedProps as unknown as TypeaheadComponentProps &
    UseAsyncProps

  return (
    <InputFrame
      label={label}
      helperText={helperText}
      errorText={errorText}
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      required={required}
      disabled={disabled}
      htmlFor={inputId}
      helperId={helperId}
    >
      {type === 'normal' ? (
        <ReactTypeahead {...bridgeProps} />
      ) : (
        <AsyncTypeahead {...bridgeProps} />
      )}
    </InputFrame>
  )
}
