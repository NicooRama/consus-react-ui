import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentProps,
  type ComponentRef,
} from 'react'

import { cx } from '../../utils/cx'
import { Text } from '../text/Text'

export type StepStatus = 'actual' | 'completed' | 'uncompleted'
export type StepAlignment = 'start' | 'center' | 'end'

const Content = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Content({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-step-content', className)} {...props} />
  },
)

const Title = forwardRef<ComponentRef<typeof Text>, ComponentProps<typeof Text>>(function Title(
  { className = '', ...props },
  ref,
) {
  return <Text ref={ref} className={cx('consus-step-title', className)} {...props} />
})

const CIRCLE_SIZE = 40

/**
 * Color de la línea que une los pasos.
 *
 * La regla no es "completado = azul": depende de la alineación, porque con
 * `center` cada paso dibuja DOS mitades y la del paso actual se pinta distinto a
 * izquierda y a derecha. Por eso sigue siendo una función y no un mapa de clases.
 */
const dividerColor = (status: StepStatus, alignment: StepAlignment, second: boolean): string => {
  const brand = 'var(--consus-bg-brand-solid)'
  const muted = 'var(--consus-bg-disabled)'

  if (alignment === 'end') return status === 'uncompleted' ? muted : brand
  if (alignment === 'center') {
    if (status === 'completed') return brand
    if (status === 'actual') return second ? muted : brand
    return muted
  }
  if (alignment === 'start') return status === 'actual' ? muted : brand
  return muted
}

const ALIGN: Record<StepAlignment, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
}

interface StepDividerProps {
  alignment: StepAlignment
  status: StepStatus
  second?: boolean
}

const StepDivider = ({ alignment, status, second = false }: StepDividerProps) => (
  <div
    aria-hidden="true"
    className={cx(
      'absolute top-5 -z-1 h-px',
      alignment === 'center' && status === 'actual' ? 'w-1/2' : 'w-full',
      alignment === 'center' && !second && 'me-auto flex self-start',
      alignment === 'center' && second && 'ms-auto flex self-end',
      alignment === 'start' && 'ms-[var(--step-circle)] w-[calc(100%-var(--step-circle))]',
      alignment === 'end' && 'me-[var(--step-circle)] w-[calc(100%-var(--step-circle))]',
    )}
    style={{ borderBottom: `1px solid ${dividerColor(status, alignment, second)}` }}
  />
)

export interface StepProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  title: string
  number: number
  status: StepStatus
  alignment: StepAlignment
  onClick?: () => void
}

export const Step = forwardRef<HTMLDivElement, StepProps>(function Step(
  { title, number, alignment, status, onClick, className = '', style, ...props },
  ref,
) {
  const done = status === 'completed' || status === 'actual'

  return (
    <div
      ref={ref}
      className={cx('relative flex w-full flex-col', ALIGN[alignment], className)}
      style={{ ['--step-circle' as string]: `${CIRCLE_SIZE}px`, ...style }}
      {...props}
    >
      <Content>
        {/*
         * El número es decorativo: el paso actual lo comunica `aria-current` en
         * el título, no el color del círculo — que sería color como único medio.
         */}
        <Text
          size="md"
          weight="semiBold"
          aria-hidden="true"
          onClick={onClick}
          className={cx(
            'flex size-10 place-content-center place-items-center rounded-full',
            done ? 'bg-brand-solid text-fg-on-brand-solid' : 'bg-disabled text-fg-muted',
            onClick && 'cursor-pointer',
          )}
        >
          {number}
        </Text>
        <Title size="xs" aria-current={status === 'actual' ? 'step' : undefined}>
          {title}
        </Title>
      </Content>
      <StepDivider alignment={alignment} status={status} />
      {alignment === 'center' && status === 'actual' && (
        <StepDivider alignment={alignment} status={status} second />
      )}
    </div>
  )
})
