import { useEffect, useId, useState, type ChangeEvent, type ReactNode } from 'react'
import styled, { css } from 'styled-components'
import { opacify } from 'polished'
import {
  Typeahead as ReactTypeahead,
  AsyncTypeahead,
  type TypeaheadComponentProps,
  type UseAsyncProps,
} from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'

import type { ConsusTheme } from '../../../styles/theme.interface'
import { inputStyles } from '../input.styles'
import { optionsStyles, optionStyles } from '../../select/optionsStyles'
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

const styles = (size: InputSize, theme: ConsusTheme) => css`
  input {
    ${inputStyles(size, theme)}
  }

  .rbt-input-multi {
    ${inputStyles(size, theme)}
    input {
      height: ${theme.spacing[size] * 2 - 3}px;
    }

    .rbt-input-main {
      margin: 0;
      padding-left: ${theme.spacing.xxs}px !important;
    }

    .rbt-input-hint {
      width: auto !important;
    }

    .rbt-close {
      padding: 0;
      background-color: transparent;
      border: 0;
      padding-right: 7px;
      cursor: pointer;
    }

    .rbt-token {
      background-color: ${opacify(0.5, theme.colors.primary.normal)};
      color: ${theme.colors.text};
      font-size: ${theme.font.size.xs}px;
      padding-top: 2px;
      padding-bottom: 2px;

      .rbt-token-label {
        padding: 0;
      }
    }

    .rbt-token-active {
      background-color: ${opacify(0.5, theme.colors.primary.normal)};
    }
  }

  .rbt-menu {
    ${optionsStyles(theme)}

    a {
      ${optionStyles(theme)};
      width: auto;
      background-color: transparent;
      display: block;
      text-decoration: none;
      color: ${theme.colors.typographic.solid};
      cursor: pointer;

      .rbt-highlight-text {
        background-color: transparent;
      }

      &.active {
        background-color: ${theme.colors.primary.normal};
      }
    }
  }

  span.sr-only.visually-hidden {
    display: none;
  }

  div.rbt-aux > button {
    background-color: transparent;
    font-size: ${theme.font.size.lg}px;
    padding: 0;
    border: none;
    cursor: pointer;
  }
`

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

const StyledReactTypeahead = styled(ReactTypeahead)<{ $size: InputSize }>`
  ${({ $size, theme }) => styles($size, theme)}
`

const StyledAsyncTypeahead = styled(AsyncTypeahead)<{ $size: InputSize }>`
  ${({ $size, theme }) => styles($size, theme)}
`

export function Typeahead<T extends TypeaheadOption = TypeaheadOption>({
  size = 'sm',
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
  }

  const sharedProps = {
    id: inputId,
    $size: size,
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
    inputProps,
  }

  // react-bootstrap-typeahead types `options`/`onChange`/`selected` with `any`,
  // which clashes (by variance) with our strongly-typed generic props. Bridge to
  // the library's prop shape at this single, contained boundary.
  const bridgeProps = sharedProps as unknown as TypeaheadComponentProps &
    UseAsyncProps & { $size: InputSize }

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
        <StyledReactTypeahead {...bridgeProps} />
      ) : (
        <StyledAsyncTypeahead {...bridgeProps} />
      )}
    </InputFrame>
  )
}
