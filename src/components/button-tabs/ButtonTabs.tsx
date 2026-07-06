import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import styled from 'styled-components'

import { Button, type ButtonProps } from '../button/Button'
import type { ConsusRender } from '../../utils/types'

const Container = styled.div<{ $minWidth: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${({ $minWidth }) => $minWidth}px, 1fr));
  grid-gap: ${({ theme }) => theme.spacing.xxs}px;

  button {
    margin-right: 0;
    margin-bottom: 0;
  }
`

export interface ButtonTabsProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  /** Minimum column width in px before wrapping. */
  minWidth?: number
  items: T[]
  selected?: T
  /** Key to read off each item, or a render function. */
  render?: ConsusRender<T>
  buttonProps?: Partial<ButtonProps>
  onClick: (item: T) => void
}

/** Inlined `normalizeDisplay` — turn a `render` key/function into a render function. */
function normalizeDisplay<T>(render?: ConsusRender<T>): (item: T) => ReactNode {
  return (item: T) => {
    if (typeof render === 'function') return render(item)
    if (render) return (item as Record<string, ReactNode>)[render]
    return item as ReactNode
  }
}

/** A row of buttons acting as tabs; the button matching `selected` is shown active. */
export const ButtonTabs = <T,>({
  minWidth = 140,
  items,
  selected,
  render,
  className = '',
  onClick,
  buttonProps = {},
  ...props
}: ButtonTabsProps<T>) => {
  const display = normalizeDisplay(render)
  const isActive = (item: T) => item === selected

  return (
    <Container $minWidth={minWidth} className={className} {...props}>
      {items.map((item, key) => (
        <Button key={key} onClick={() => onClick(item)} active={isActive(item)} {...buttonProps}>
          {display(item)}
        </Button>
      ))}
    </Container>
  )
}
