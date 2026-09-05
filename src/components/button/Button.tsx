import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from 'react'

import { cx } from '../../utils/cx'

export type ButtonIntent = 'brand' | 'neutral' | 'danger' | 'success' | 'warning' | 'info'
export type ButtonSize = 'sm' | 'md' | 'lg'

/** Las cuatro variantes canónicas de v5. */
export type ButtonVariantModern = 'solid' | 'outline' | 'ghost' | 'link'

/** @deprecated Nombres de v4. Mapean a `solid`/`outline`/`ghost`. */
export type LegacyButtonVariant = 'primary' | 'secondary' | 'tertiary'

/**
 * Unión de ambas generaciones.
 *
 * `ButtonVariant` tiene que seguir siendo un SUPERCONJUNTO: es un tipo público
 * y varios componentes declaran `variant?: ButtonVariant` en sus propias props
 * (`IconButton`, `ButtonsPanel`, `CardFooter`…). Reducirlo a las cuatro nuevas
 * rompería a cualquier consumidor que pase `variant="secondary"` — justamente lo
 * que el shim de compatibilidad busca evitar.
 */
export type ButtonVariant = ButtonVariantModern | LegacyButtonVariant

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /**
   * Intención semántica del botón. Reemplaza a `color`.
   *
   * En v4 el intent destructivo se expresaba como `intent="danger"`, lo que
   * confundía paleta con semántica: `intent="neutral"` también compilaba y
   * producía blanco sobre blanco. `intent` no admite estados imposibles.
   */
  intent?: ButtonIntent
  /** Forma visual. `primary`/`secondary`/`tertiary` siguen aceptándose (deprecados). */
  variant?: ButtonVariant
  size?: ButtonSize
  /**
   * Ocupa el ancho del contenedor.
   *
   * Reemplaza al `width: 100%` bajo 768px que tenía v4: el viewport no sabe qué
   * tan ancho es el contenedor del botón, así que uno dentro de una toolbar
   * angosta en desktop no se adaptaba y uno dentro de un modal ancho en mobile
   * se estiraba sin motivo.
   */
  fullWidth?: boolean
  /** Deshabilita e inserta un spinner, anunciando el cambio con `aria-busy`. */
  loading?: boolean
  /** Texto que lee el lector de pantalla mientras `loading`. */
  loadingLabel?: string
  iconStart?: ReactNode
  iconEnd?: ReactNode
  /** Botón cuadrado solo-icono. Exige `aria-label`. */
  iconOnly?: boolean
  /** Estado presionado de un toggle. Emite `aria-pressed`. */
  pressed?: boolean
  /** Elemento a renderizar. Reemplaza a `tag`. */
  asChild?: ElementType
  /**
   * Destino, cuando se renderiza como `<a>` vía `asChild`.
   *
   * Un `<a>` SIN `href` no es enfocable ni accionable, así que un botón-link sin
   * este atributo queda inaccesible por teclado. Va acá porque `ButtonProps`
   * extiende las props de `<button>`, que no lo incluye.
   */
  href?: string
  children?: ReactNode

  /** @deprecated Usar `pressed`. */
  active?: boolean
  /** @deprecated Usar `asChild`. */
  tag?: ElementType
}

/* ------------------------------------------------------------------ compat v4 */

const LEGACY_VARIANTS: Record<LegacyButtonVariant, ButtonVariantModern> = {
  primary: 'solid',
  secondary: 'outline',
  tertiary: 'ghost',
}

const isLegacyVariant = (v: string): v is LegacyButtonVariant => v in LEGACY_VARIANTS

/* --------------------------------------------------------------------- estilos */

/*
 * Las clases van escritas COMPLETAS, nunca interpoladas.
 * El scanner de Tailwind lee los archivos como texto plano: `bg-${intent}-solid`
 * no produce ninguna clase en el CSS final. Es la restricción que obliga a
 * escribir la matriz entera — y a cambio garantiza que lo que no se usa no se
 * emite.
 *
 * `enabled:` en hover/active y no `:hover` a secas: en CSS `:hover` matchea
 * igual sobre un elemento deshabilitado, y confiar en el orden de la cascada
 * entre dos variantes de la misma especificidad es frágil.
 */
const BASE = cx(
  'relative inline-flex items-center justify-center gap-2',
  'font-semibold leading-tight text-center whitespace-nowrap',
  'border rounded-md cursor-pointer select-none',
  'transition-[background-color,border-color,color,box-shadow]',
  'duration-[var(--consus-dur-fast)] ease-[var(--consus-ease-standard)]',
  'touch-target',
)

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-[var(--consus-control-h-sm)] px-[var(--consus-button-px-sm)] text-xs',
  md: 'min-h-[var(--consus-control-h-md)] px-[var(--consus-button-px-md)] text-sm',
  lg: 'min-h-[var(--consus-control-h-lg)] px-[var(--consus-button-px-lg)] text-md',
}

const ICON_ONLY_SIZES: Record<ButtonSize, string> = {
  sm: 'min-w-[var(--consus-control-h-sm)] px-0 aspect-square',
  md: 'min-w-[var(--consus-control-h-md)] px-0 aspect-square',
  lg: 'min-w-[var(--consus-control-h-lg)] px-0 aspect-square',
}

const SOLID: Record<ButtonIntent, string> = {
  brand:
    'bg-brand-solid border-transparent text-fg-on-brand-solid enabled:hover:bg-brand-solid-hover enabled:active:bg-brand-solid-active',
  neutral:
    'bg-neutral-solid border-transparent text-fg-on-neutral-solid enabled:hover:bg-neutral-solid-hover enabled:active:bg-neutral-solid-active',
  danger:
    'bg-danger-solid border-transparent text-fg-on-danger-solid enabled:hover:bg-danger-solid-hover enabled:active:bg-danger-solid-active',
  success:
    'bg-success-solid border-transparent text-fg-on-success-solid enabled:hover:bg-success-solid-hover enabled:active:bg-success-solid-active',
  warning:
    'bg-warning-solid border-transparent text-fg-on-warning-solid enabled:hover:bg-warning-solid-hover enabled:active:bg-warning-solid-active',
  info: 'bg-info-solid border-transparent text-fg-on-info-solid enabled:hover:bg-info-solid-hover enabled:active:bg-info-solid-active',
}

const OUTLINE: Record<ButtonIntent, string> = {
  brand:
    'bg-transparent border-brand-line text-brand-fg enabled:hover:bg-brand-soft enabled:hover:border-brand-fg enabled:active:bg-brand-soft-hover',
  neutral:
    'bg-transparent border-neutral-line text-neutral-fg enabled:hover:bg-neutral-soft enabled:hover:border-neutral-fg enabled:active:bg-neutral-soft-hover',
  danger:
    'bg-transparent border-danger-line text-danger-fg enabled:hover:bg-danger-soft enabled:hover:border-danger-fg enabled:active:bg-danger-soft-hover',
  success:
    'bg-transparent border-success-line text-success-fg enabled:hover:bg-success-soft enabled:hover:border-success-fg enabled:active:bg-success-soft-hover',
  warning:
    'bg-transparent border-warning-line text-warning-fg enabled:hover:bg-warning-soft enabled:hover:border-warning-fg enabled:active:bg-warning-soft-hover',
  info: 'bg-transparent border-info-line text-info-fg enabled:hover:bg-info-soft enabled:hover:border-info-fg enabled:active:bg-info-soft-hover',
}

const GHOST: Record<ButtonIntent, string> = {
  brand:
    'bg-transparent border-transparent text-brand-fg enabled:hover:bg-brand-plain-hover enabled:active:bg-brand-soft',
  neutral:
    'bg-transparent border-transparent text-neutral-fg enabled:hover:bg-neutral-plain-hover enabled:active:bg-neutral-soft',
  danger:
    'bg-transparent border-transparent text-danger-fg enabled:hover:bg-danger-plain-hover enabled:active:bg-danger-soft',
  success:
    'bg-transparent border-transparent text-success-fg enabled:hover:bg-success-plain-hover enabled:active:bg-success-soft',
  warning:
    'bg-transparent border-transparent text-warning-fg enabled:hover:bg-warning-plain-hover enabled:active:bg-warning-soft',
  info: 'bg-transparent border-transparent text-info-fg enabled:hover:bg-info-plain-hover enabled:active:bg-info-soft',
}

const LINK: Record<ButtonIntent, string> = {
  brand:
    'bg-transparent border-transparent text-brand-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-brand-solid-hover',
  neutral:
    'bg-transparent border-transparent text-neutral-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-neutral-solid-hover',
  danger:
    'bg-transparent border-transparent text-danger-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-danger-solid-hover',
  success:
    'bg-transparent border-transparent text-success-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-success-solid-hover',
  warning:
    'bg-transparent border-transparent text-warning-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-warning-solid-hover',
  info: 'bg-transparent border-transparent text-info-fg underline underline-offset-[3px] decoration-1 enabled:hover:decoration-2 enabled:hover:text-info-solid-hover',
}

const VARIANTS: Record<ButtonVariantModern, Record<ButtonIntent, string>> = {
  solid: SOLID,
  outline: OUTLINE,
  ghost: GHOST,
  link: LINK,
}

/**
 * v4 usaba `opacity: 0.5`, que sobre el fondo de marca daba ~2.3:1 de contraste
 * y fallaba WCAG 1.4.11. Los tokens dedicados están validados.
 *
 * Se aplica desde JS y no con la variante `disabled:` para no depender del orden
 * en que Tailwind serializa dos variantes de la misma especificidad.
 */
const DISABLED = 'bg-disabled border-line-disabled text-fg-disabled cursor-not-allowed no-underline'

const Spinner = () => (
  <span
    aria-hidden="true"
    className="absolute size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
  />
)

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    intent,
    variant,
    size = 'md',
    fullWidth = false,
    loading = false,
    loadingLabel = 'Cargando',
    iconStart,
    iconEnd,
    iconOnly = false,
    pressed,
    asChild,
    tag,
    active,
    disabled = false,
    className = '',
    type = 'button',
    onClick,
    children,
    ...props
  },
  ref,
) {
  const Component = (asChild ?? tag ?? 'button') as ElementType
  const isNativeButton = Component === 'button'

  const resolvedIntent = intent ?? 'brand'
  const resolvedVariant: ButtonVariantModern =
    variant === undefined
      ? 'solid'
      : isLegacyVariant(variant)
        ? LEGACY_VARIANTS[variant]
        : variant

  // `active` es un boolean con default `false` en v4, así que no puede mapearse
  // directo: `aria-pressed="false"` en cada botón haría que el lector anuncie
  // "no presionado" en botones que no son toggles.
  const isPressed = pressed ?? (active ? true : undefined)

  const ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true'
  const visuallyDisabled = disabled || ariaDisabled

  if (import.meta.env?.DEV && iconOnly && !props['aria-label']) {
    console.error(
      '[consus-ui] <Button iconOnly> necesita `aria-label`: sin texto visible no tiene nombre accesible.',
    )
  }

  return (
    <Component
      ref={ref}
      type={isNativeButton ? type : undefined}
      disabled={isNativeButton ? disabled || loading : undefined}
      aria-busy={loading || undefined}
      aria-pressed={isPressed}
      data-loading={loading || undefined}
      onClick={visuallyDisabled ? undefined : onClick}
      className={cx(
        BASE,
        iconOnly ? ICON_ONLY_SIZES[size] : SIZES[size],
        resolvedVariant === 'link' && 'min-h-0 px-0',
        visuallyDisabled ? DISABLED : VARIANTS[resolvedVariant][resolvedIntent],
        loading && 'cursor-progress',
        fullWidth ? 'w-full' : 'w-auto',
        // Se mantiene la clase `active` de v4: hay tests y CSS de consumidores
        // que la usan como hook.
        active && 'active',
        className,
      )}
      {...props}
    >
      <span className={cx('inline-flex items-center gap-2', loading && 'opacity-0')}>
        {iconStart && <span aria-hidden="true">{iconStart}</span>}
        {children}
        {iconEnd && <span aria-hidden="true">{iconEnd}</span>}
      </span>
      {loading && (
        <>
          <Spinner />
          <span role="status" className="sr-only">
            {loadingLabel}
          </span>
        </>
      )}
    </Component>
  )
})
