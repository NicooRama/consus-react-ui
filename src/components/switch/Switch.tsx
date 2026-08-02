import {
  forwardRef,
  useId,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

import { cx } from '../../utils/cx'
import type { ControlSize } from '../checkbox/Checkbox'

export interface SwitchProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange' | 'type' | 'children'> {
  checked?: boolean
  /**
   * v4 pasaba `(value, event)` con el event de mouse/teclado del `<button>`.
   * Ahora el segundo argumento es el `ChangeEvent` del input nativo.
   */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
  size?: ControlSize
  /** Etiqueta visible, a la derecha del track. */
  children?: ReactNode
  className?: string

  /**
   * @deprecated El texto dentro del track no soporta traducción ni escalado de
   * fuente: con una cadena larga se desborda. Usar `children`, que va afuera.
   */
  checkedText?: string
  /** @deprecated Ver `checkedText`. */
  unCheckedText?: string
  /** @deprecated El track tiene ancho fijo por token; ya no se pasa en px. */
  width?: number
}

const TEXT_SIZES: Record<ControlSize, string> = { sm: 'text-xs', md: 'text-sm', lg: 'text-md' }

/**
 * Interruptor de aplicación inmediata.
 *
 * ─── Por qué se fue `rc-switch` ──────────────────────────────────────────────
 * Eran ~150 líneas de números mágicos (`Math.abs(height - 32)`,
 * `left: calc(6px - ${width - 30}px)`) más `black`, `#ccc` y `#9e9e9e`
 * hardcodeados que ignoraban el theme y no se invertían en dark mode. Un input
 * nativo resuelve lo mismo y aporta foco, teclado y formulario gratis.
 *
 * ─── Switch vs Checkbox ──────────────────────────────────────────────────────
 * `role="switch"` hace que el lector anuncie "activado/desactivado" en vez de
 * "marcado/no marcado", que es la semántica correcta: un switch aplica el cambio
 * DE INMEDIATO. Si la acción necesita un submit o una confirmación, es un
 * `Checkbox`, no un `Switch`.
 *
 * No lleva `aria-checked` a mano: el input nativo ya lo deriva de `checked`, y
 * declararlo crearía dos fuentes de verdad.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  {
    checked,
    onChange,
    size = 'md',
    children,
    className = '',
    disabled,
    id,
    checkedText: _checkedText,
    unCheckedText: _unCheckedText,
    width: _width,
    ...props
  },
  ref,
) {
  const reactId = useId()
  const inputId = id ?? reactId

  return (
    <label
      htmlFor={inputId}
      className={cx(
        'relative inline-flex items-center gap-2 touch-target',
        TEXT_SIZES[size],
        disabled ? 'cursor-not-allowed text-fg-disabled' : 'cursor-pointer text-fg',
        className,
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked, e)}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden="true"
        className={cx(
          'relative shrink-0 rounded-full bg-neutral-solid',
          'w-[var(--consus-switch-track-w)] h-[var(--consus-switch-track-h)]',
          'transition-colors duration-[var(--consus-dur-fast)]',
          // El thumb. `translate` lógico (`start`) para que se invierta solo en RTL.
          "after:absolute after:top-0.5 after:start-0.5 after:content-['']",
          'after:size-[var(--consus-switch-thumb)] after:rounded-full',
          'after:bg-surface after:shadow-[var(--consus-shadow-1)]',
          'after:transition-transform after:duration-[var(--consus-dur-normal)]',
          'after:ease-[var(--consus-ease-spring)]',
          'peer-checked:after:translate-x-[calc(var(--consus-switch-track-w)-var(--consus-switch-thumb)-4px)]',
          'peer-[:checked:enabled]:bg-brand-solid',
          'peer-focus-visible:focus-ring',
          'peer-disabled:bg-disabled',
        )}
      />
      {children && <span className="text-left">{children}</span>}
    </label>
  )
})
