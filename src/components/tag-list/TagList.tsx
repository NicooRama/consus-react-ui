import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

import type { ConsusRender } from '../../utils/types'
import type { ThemeColorIndex } from '../../styles/theme.interface'
import { Tag } from '../tag/Tag'

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs}px;
`

export interface TagListProps<T = unknown>
  extends Omit<ComponentPropsWithoutRef<'div'>, 'color' | 'onChange'> {
  color?: ThemeColorIndex
  items: T[]
  render?: ConsusRender<T>
  onChange?: (item: T | null) => void
  conditionalClassName?: (item: T, index?: number) => string
  selected?: T | null
}

/**
 * Inlined replacement for `@consus/js-utils`' `normalizeDisplay`: turns a
 * `ConsusRender` (render function or property key) into a function that maps an
 * item to renderable content.
 */
const normalizeDisplay =
  <T,>(render?: ConsusRender<T>) =>
  (item: T): ReactNode => {
    if (typeof render === 'function') return render(item)
    if (render) return (item as Record<string, ReactNode>)[render]
    return item as ReactNode
  }

export const TagList = <T,>({
  color = 'tag',
  items,
  render,
  onChange,
  selected,
  conditionalClassName = () => '',
  className = '',
  ...props
}: TagListProps<T>) => {
  const [itemSelected, setItemSelected] = useState<T | null | undefined>(selected)

  useEffect(() => {
    setItemSelected(selected)
  }, [selected])

  const normalizedRender = normalizeDisplay(render)
  const isOptionSelected = (option: T) => option === itemSelected
  const isClickeable = !!onChange

  const handleClick = (option: T) => {
    if (!isClickeable) return undefined
    return () => {
      const newOption = isOptionSelected(option) ? null : option
      setItemSelected(newOption)
      onChange?.(newOption)
    }
  }

  return (
    <Container className={`tag-list ${className}`.trim()} {...props}>
      {items.map((item, key) => (
        <Tag
          key={key}
          color={color}
          className={conditionalClassName(item, key)}
          onClick={handleClick(item)}
          active={isOptionSelected(item)}
        >
          {normalizedRender(item)}
        </Tag>
      ))}
    </Container>
  )
}
