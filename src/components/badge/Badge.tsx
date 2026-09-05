import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type BadgeIntent = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeEmphasis = 'soft' | 'solid' | 'outline'
export type BadgeSize = 'xs' | 'sm' | 'md'
export type BadgeShape = 'pill' | 'rounded'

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
  /**
   * `xs` es la pastilla minúscula que va DENTRO de otro componente: el ahorro en
   * el encabezado de una tarjeta, una promo al pie de una fila de precio. Estaba
   * escrita a mano en cada uno de esos lugares.
   *
   * En v5.0 `xs` era un alias de `sm`; desde v5.1 es un tamaño real.
   */
  size?: BadgeSize
  /** Punto de color a la izquierda. Decorativo: nunca reemplaza al texto. */
  dot?: boolean
  /**
   * `pill` (default) es la cápsula redonda de un estado. `rounded` es el
   * rectángulo de esquinas suaves que se usa cuando la pastilla va embebida en
   * una línea de texto o pegada a otro dato: una cápsula ahí se lee como un
   * botón.
   */
  shape?: BadgeShape
  /**
   * Agrega el borde del intent al énfasis `soft`.
   *
   * Un fondo teñido sobre una superficie ya teñida —la pastilla de ahorro dentro
   * de una fila destacada— pierde el contorno y las dos manchas se leen como una.
   */
  bordered?: boolean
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
  /* Sin padding vertical: el alto lo da el interlineado del texto. Una pastilla
     de este cuerpo con padding arriba y abajo desalinea el renglón donde vive. */
  xs: 'px-xs py-0 text-xxs',
  sm: 'px-sm py-xs text-xs',
  md: 'px-md py-1.5 text-sm',
}

const SHAPES: Record<BadgeShape, string> = {
  pill: 'rounded-full',
  rounded: 'rounded-sm',
}

const BORDERS: Record<BadgeIntent, string> = {
  neutral: 'border border-neutral-line',
  brand: 'border border-brand-line',
  success: 'border border-success-line',
  warning: 'border border-warning-line',
  danger: 'border border-danger-line',
  info: 'border border-info-line',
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
  neutral: 'bg-neutral-solid text-fg-on-neutral-solid',
  brand: 'bg-brand-solid text-fg-on-brand-solid',
  success: 'bg-success-solid text-fg-on-success-solid',
  warning: 'bg-warning-solid text-fg-on-warning-solid',
  danger: 'bg-danger-solid text-fg-on-danger-solid',
  info: 'bg-info-solid text-fg-on-info-solid',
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
    shape = 'pill',
    bordered = false,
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
  const resolvedSize: BadgeSize = size

  return (
    <span
      ref={ref}
      className={cx(
        'inline-flex items-center justify-center gap-1.5 text-center align-middle',
        'font-semibold leading-tight',
        SHAPES[shape],
        SIZES[resolvedSize],
        EMPHASIS[resolvedEmphasis][resolvedIntent],
        /* El énfasis `outline` ya trae su propio borde; agregarle otro lo duplica. */
        bordered && resolvedEmphasis !== 'outline' && BORDERS[resolvedIntent],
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
