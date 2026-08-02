import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { Card } from '../card/Card'
import { InteractiveCheckIcon } from './InteractiveCheckIcon/InteractiveCheckIcon'
import { cx } from '../../utils/cx'

export interface SelectableCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  active: boolean
  /** Ancho mínimo de la tarjeta, en px. */
  minWidth?: number
  children?: ReactNode
  'data-testid'?: string
}

export const SelectableCard = forwardRef<HTMLDivElement, SelectableCardProps>(
  function SelectableCard(
    {
      active,
      children,
      minWidth,
      className = '',
      style,
      'data-testid': dataTestId = 'selectable-card',
      ...props
    },
    ref,
  ) {
    return (
      <Card
        ref={ref}
        data-testid={dataTestId}
        elevation={0}
        // El estado de selección se comunica acá, no en el check decorativo.
        aria-pressed={active}
        className={cx(
          'relative h-full cursor-pointer p-1 select-none',
          'transition-[box-shadow,border-color] duration-[var(--consus-dur-slow)]',
          'hover:shadow-[var(--consus-shadow-2)]',
          active && 'border-brand-solid-hover shadow-[var(--consus-shadow-2)]',
          className,
        )}
        style={{ minWidth: minWidth ?? 100, ...style }}
        {...props}
      >
        <InteractiveCheckIcon active={active} />
        {children}
      </Card>
    )
  },
)
