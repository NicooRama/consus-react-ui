import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type BadgeIntent = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeEmphasis = 'soft' | 'solid' | 'outline'
export type BadgeSize = 'sm' | 'md'

/**
 * @deprecated Nombres de v4, donde `variant` expresaba la INTENCIÓN.
 * En v5 la intención va en `intent` y `variant` pasa a ser el énfasis visual.
 * Se siguen aceptando y se mapean solos.
 */
export type LegacyBadgeVariant =
  | 'default'
  | 'information'
  | 'pending'
  | 'success'
  | 'warning'
  | 'error'

export interface BadgeProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
  intent?: BadgeIntent
  /** Énfasis visual. Los nombres de v4 (`success`, `error`, …) se siguen aceptando. */
  variant?: BadgeEmphasis | LegacyBadgeVariant
  /** `xs` de v4 mapea a `sm`, y `sm` de v4 a `md` — el default de v4 era el grande. */
  size?: BadgeSize | 'xs'
  /** Punto de color a la izquierda. Decorativo: nunca reemplaza al texto. */
  dot?: boolean
  /** v4 forzaba `text-transform: uppercase`, que rompe acrónimos y traducciones. */
  uppercase?: boolean
  children?: ReactNode
}

/*
 * `pending` y `warning` eran IDÉNTICOS en v4 (ambos usaban la escala `warn`),
 * así que `pending` no comunicaba nada distinto. Pasa a `neutral`, que es lo que
 * un estado "pendiente / sin resolver" debería leer.
 */
const LEGACY_INTENTS: Record<LegacyBadgeVariant, BadgeIntent> = {
  default: 'brand',
  information: 'info',
  pending: 'neutral',
  success: 'success',
  warning: 'warning',
  error: 'danger',
}

const isLegacyVariant = (v: string): v is LegacyBadgeVariant => v in LEGACY_INTENTS

const SIZES: Record<BadgeSize, string> = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
}

/* Clases literales completas: el scanner de Tailwind no resuelve interpolaciones. */
const SOFT: Record<BadgeIntent, string> = {
  neutral: 'bg-neutral-soft text-neutral-fg',
  brand: 'bg-brand-soft text-brand-fg',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-info-soft text-info-fg',
}

const SOLID: Record<BadgeIntent, string> = {
  neutral: 'bg-neutral-solid text-fg-on-solid',
  brand: 'bg-brand-solid text-fg-on-solid',
  success: 'bg-success-solid text-fg-on-solid',
  warning: 'bg-warning-solid text-fg-on-solid',
  danger: 'bg-danger-solid text-fg-on-solid',
  info: 'bg-info-solid text-fg-on-solid',
}

const OUTLINE: Record<BadgeIntent, string> = {
  neutral: 'bg-transparent border border-neutral-line text-neutral-fg',
  brand: 'bg-transparent border border-brand-line text-brand-fg',
  success: 'bg-transparent border border-success-line text-success-fg',
  warning: 'bg-transparent border border-warning-line text-warning-fg',
  danger: 'bg-transparent border border-danger-line text-danger-fg',
  info: 'bg-transparent border border-info-line text-info-fg',
}

const EMPHASIS: Record<BadgeEmphasis, Record<BadgeIntent, string>> = {
  soft: SOFT,
  solid: SOLID,
  outline: OUTLINE,
}

const DOTS: Record<BadgeIntent, string> = {
  neutral: 'bg-neutral-solid',
  brand: 'bg-brand-solid',
  success: 'bg-success-solid',
  warning: 'bg-warning-solid',
  danger: 'bg-danger-solid',
  info: 'bg-info-solid',
}

/**
 * Etiqueta de ESTADO, no interactiva. Si necesita click o quitarse, es un `Tag`.
 *
 * Renderiza `<span>` y no `<div>`: un badge suele ir dentro de un párrafo o una
 * celda de tabla, y un `<div>` ahí es HTML inválido.
 *
 * Un badge de estado NO es decorativo — si dice "Vencido" junto a una factura,
 * esa palabra tiene que leerse. Por eso lleva texto real y no se marca
 * `aria-hidden`. Cuando el badge es la única señal, conviene agregar contexto:
 *
 *     <Badge intent="danger">Vencido<span className="sr-only"> — estado de la factura</span></Badge>
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    intent,
    variant,
    size = 'md',
    dot = false,
    uppercase = false,
    className = '',
    children,
    ...props
  },
  ref,
) {
  const legacy = variant !== undefined && isLegacyVariant(variant)
  const resolvedIntent: BadgeIntent = intent ?? (legacy ? LEGACY_INTENTS[variant] : 'neutral')
  const resolvedEmphasis: BadgeEmphasis =
    legacy || variant === undefined ? 'soft' : (variant as BadgeEmphasis)
  const resolvedSize: BadgeSize = size === 'xs' ? 'sm' : size

  return (
    <span
      ref={ref}
      className={cx(
        'inline-flex items-center justify-center gap-1.5 text-center align-middle',
        'rounded-full font-semibold leading-tight',
        SIZES[resolvedSize],
        EMPHASIS[resolvedEmphasis][resolvedIntent],
        uppercase && 'uppercase tracking-wide',
        className,
      )}
      {...props}
    >
      {/* Decorativo: un punto de color sin texto sería color como único medio (1.4.1). */}
      {dot && (
        <span
          aria-hidden="true"
          className={cx('size-1.5 shrink-0 rounded-full', DOTS[resolvedIntent])}
        />
      )}
      {children}
    </span>
  )
})
