import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

import type { ConsusRender } from '../../utils/types'
import { RadioButton } from '../radio-button/RadioButton'
import { mobileMediaQuery } from '../../styles/common'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs}px;
  flex-wrap: wrap;

  .radio-container {
    color: black;
    border: ${({ theme }) => theme.border};
    border-radius: ${({ theme }) => theme.borderRadius}px;
    padding-top: ${({ theme }) => theme.spacing.sm - 1.5}px;
    padding-bottom: ${({ theme }) => theme.spacing.sm - 1.5}px;
    padding-left: ${({ theme }) => theme.spacing.sm}px;
    padding-right: ${({ theme }) => theme.spacing.lg}px;

    &:focus:not(.disabled) {
      border-color: ${({ theme }) => theme.colors.primary.normal};
    }

    &.disabled {
      background-color: ${({ theme }) => theme.colors.inputs.disabled};
      cursor: default;
    }

    &.disabled:not(.checked) {
      .box {
        background-color: ${({ theme }) => theme.colors.inputs.disabled};
      }
    }

    ${mobileMediaQuery} {
      width: 100%;
    }
  }
`

/** Turn a `ConsusRender` (key string or fn) into a render function. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string') return (item: T) => (item as Record<string, ReactNode>)[render]
  return (item: T) => item as ReactNode
}

export interface RadioButtonGroupProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  options: T[]
  render?: ConsusRender<T>
  selected?: T
  className?: string
  comparator?: (option: T) => boolean
  onCheck: (option: T) => void
  disabled?: boolean
}

export function RadioButtonGroup<T>({
  options,
  render,
  onCheck,
  selected,
  comparator,
  className = '',
  disabled,
  ...props
}: RadioButtonGroupProps<T>) {
  const display = normalizeDisplay(render)
  const isChecked = comparator ?? ((option: T) => option === selected)

  return (
    <Container className={className} {...props}>
      {options.map((option, index) => (
        <RadioButton
          onCheck={() => onCheck(option)}
          checked={isChecked(option)}
          className="radio-container"
          key={index}
          disabled={disabled}
        >
          {display(option)}
        </RadioButton>
      ))}
    </Container>
  )
}
