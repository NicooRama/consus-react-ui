import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'

import type { ConsusRender, Spacing } from '../../utils/types'
import type { InputSize } from '../input/Input'
import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { resolveFieldSize } from '../input/input.styles'
import { optionsStyles, optionStyles } from './optionsStyles'

export interface SelectProps<T = unknown> {
  className?: string
  /** Text rendered before the selected value. */
  pretext?: string
  items: T[]
  selected: T | null | undefined
  placeholder?: string
  onChange: (item: T) => void
  /** Called with the open/closed state whenever the trigger is clicked. */
  onClick?: (showOptions: boolean) => void
  /** A key to read off each item, or a render function. */
  render?: ConsusRender<T>
  id?: string
  /**
   * Field height, matching the equivalently-sized `Input`. Drives the padding
   * token (`sm`→8px, `md`→12px, `lg`→16px) around a fixed content line box.
   */
  size?: InputSize
  minHeight?: number
}

/** Turn a `ConsusRender` (key string or fn) into a render function. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => React.ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string') return (item: T) => (item as Record<string, React.ReactNode>)[render]
  return (item: T) => item as React.ReactNode
}

const Container = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'minHeight' && prop !== '$size',
})<{ minHeight: number; $size: Spacing }>`
  display: flex;
  position: relative;
  width: -webkit-fill-available;
  width: -moz-available;

  .content {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: ${({ minHeight }) => minHeight - 3}px;

    .placeholder {
      color: ${({ theme }) => theme.colors.inputs.placeholder};
      font-size: ${({ theme }) => theme.font.size.xs}px;
    }

    .selected-item {
      display: flex;
    }
  }

  .select {
    border: solid 1px ${({ theme }) => theme.colors.inputs.border};
    border-radius: ${({ theme }) => theme.inputs.borderRadius}px;
    cursor: pointer;
    width: inherit;
    background-color: ${({ theme }) => theme.colors.gray.white};
    position: relative;
    color: ${({ theme }) => theme.colors.typographic.solid};
    box-sizing: content-box;
    padding: ${({ theme, $size }) => {
      const { paddingY, paddingX } = resolveFieldSize(theme, $size)
      return `${paddingY}px ${paddingX}px`
    }};
    padding-right: 35px;
    font-size: ${({ theme, $size }) => resolveFieldSize(theme, $size).fontSize}px;
    display: flex;
    align-items: center;
    min-height: ${({ minHeight }) => minHeight}px;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary.normal};

      & + .options {
        border-color: ${({ theme }) => theme.colors.primary.normal};
      }
    }

    svg {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 12px;

      path {
        fill: ${({ theme }) => theme.colors.primary.normal};
      }
    }
  }

  .options {
    ${({ theme }) => optionsStyles(theme)}

    div {
      width: inherit;
    }

    .option {
      ${({ theme }) => optionStyles(theme)}
    }

    position: absolute;
    z-index: 5;
  }
`

export function Select<T = unknown>({
  className = '',
  pretext = '',
  items,
  selected,
  placeholder,
  onChange,
  onClick,
  render,
  id,
  size = 'md',
  minHeight = 16,
}: SelectProps<T>) {
  const [showOptions, setShowOptions] = useState(false)
  const [selectedItem, setSelectedItem] = useState<T | null | undefined>(selected)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    setSelectedItem(selected)
  }, [selected])

  const display = normalizeDisplay(render)

  const selectItem = (item: T) => {
    setSelectedItem(item)
    setShowOptions(false)
    onChange(item)
  }

  const onSelectClick = () => {
    onClick?.(!showOptions)
    setShowOptions((prev) => !prev)
  }

  const selectHandleKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      if (!showOptions) {
        setShowOptions(true)
        return
      }
      optionRefs.current[0]?.focus()
    }
  }

  const optionHandleKey = (index: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const isLast = index === items.length - 1
    if (e.key === 'ArrowDown') {
      if (isLast) {
        setShowOptions(false)
        return
      }
      optionRefs.current[index + 1]?.focus()
      return
    }
    if (e.key === 'ArrowUp' && index > 0) {
      optionRefs.current[index - 1]?.focus()
      return
    }
    if (isLast && e.key === 'Tab') {
      setShowOptions(false)
    }
  }

  const hasSelection = selectedItem !== null && selectedItem !== undefined

  return (
    <Container minHeight={minHeight} $size={size} className={`${className} fix-firefox`.trim()} id={id}>
      <ButtonWrapper
        className={`select ${showOptions ? 'focus' : ''}`.trim()}
        onClick={onSelectClick}
        onKeyDown={selectHandleKey}
      >
        <div className="content">
          <div className={hasSelection ? '' : 'placeholder'}>
            {hasSelection ? (
              <div className="selected-item">
                <div>{pretext}</div>
                {display(selectedItem as T)}
              </div>
            ) : (
              placeholder
            )}
          </div>
          <FontAwesomeIcon icon={faChevronDown} />
        </div>
      </ButtonWrapper>
      {showOptions && (
        <div data-testid="select-options" className="options">
          {items.map((item, index) => (
            <ButtonWrapper
              data-testid={`option-${index}`}
              key={index}
              className="option"
              onClick={() => selectItem(item)}
              ref={(el) => {
                optionRefs.current[index] = el
              }}
              onKeyDown={optionHandleKey(index)}
            >
              {display(item)}
            </ButtonWrapper>
          ))}
        </div>
      )}
    </Container>
  )
}
