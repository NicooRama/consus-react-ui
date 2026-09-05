import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

import { cx } from '../../utils/cx'

export type ControlSize = 'sm' | 'md' | 'lg'

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange' | 'type' | 'children'> {
  size?: ControlSize
  /** Estado mixto. No tiene atributo HTML: solo existe como propiedad del DOM. */
  indeterminate?: boolean
  invalid?: boolean
  errorText?: string
  /** El segundo argumento es nuevo en v5; el primero mantiene la firma de v4. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode

  /**
   * Si el texto alterna el control al hacerle click. Default `true`.
   *
   * @deprecated Es el comportamiento nativo de un `<label>`; `false` obliga a
   * sacar el texto del label, lo que le quita al control parte de su nombre
   * accesible. Preferible dejarlo en `true` y no envolver texto que no describa
   * al checkbox.
   */
  handleLabelClick?: boolean
  /** @deprecated El check ya no se dibuja con el componente `Icon`. Se ignora. */
  iconProps?: Record<string, unknown>
}

const BOX_SIZES: Record<ControlSize, string> = {
  sm: 'size-[var(--consus-control-sm)]',
  md: 'size-[var(--consus-control-md)]',
  lg: 'size-[var(--consus-control-lg)]',
}

const TEXT_SIZES: Record<ControlSize, string> = { sm: 'text-xs', md: 'text-sm', lg: 'text-md' }

/**
 * Casilla de verificación.
 *
 * ─── Por qué se reescribió sobre un `<input>` nativo ─────────────────────────
 * v4 renderizaba un `<button>` (`ButtonWrapper`) con dos `<div onClick>` adentro.
 * Eso implicaba:
 *
 *   · Sin `role="checkbox"` ni `aria-checked` → el lector anunciaba "botón", no
 *     "casilla, no marcada" (fallo WCAG 4.1.2).
 *   · Controles interactivos anidados dentro de un `<button>` → HTML inválido.
 *   · Sin participación en formularios: no enviaba valor, no funcionaba con
 *     `FormData`, sin `:invalid`, sin `indeterminate`.
 *   · Caja de 17×17 px, por debajo del mínimo de 24×24 (WCAG 2.2 · 2.5.8).
 *   · Estado duplicado (`useState` + `useEffect` sincronizador) que perdía updates.
 *
 * La técnica es un input nativo visualmente oculto más un indicador hermano
 * dibujado con `peer-checked:`. El input conserva foco, teclado, semántica,
 * formulario e `indeterminate`; es la única forma de no reimplementar
 * accesibilidad a mano.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    size = 'md',
    indeterminate = false,
    invalid,
    errorText,
    checked,
    defaultChecked,
    disabled,
    onChange,
    children,
    className = '',
    id,
    handleLabelClick = true,
    iconProps: _iconProps,
    ...props
  },
  ref,
) {
  const innerRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => innerRef.current as HTMLInputElement, [])

  const reactId = useId()
  const inputId = id ?? reactId
  const errorId = `${inputId}-error`

  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate
  }, [indeterminate])

  const control = (
    <>
      <input
        ref={innerRef}
        id={inputId}
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={errorText ? errorId : undefined}
        onChange={(e) => onChange?.(e.target.checked, e)}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden="true"
        className={cx(
          'relative grid shrink-0 place-items-center rounded-sm border-[1.5px]',
          'border-line-strong bg-surface text-fg-on-brand-solid',
          'transition-[background-color,border-color] duration-[var(--consus-dur-fast)]',
          BOX_SIZES[size],
          // El check se revela escalando un `::after` recortado con clip-path:
          // sin SVG y sin capas extra.
          "after:absolute after:size-[60%] after:scale-0 after:bg-current after:content-['']",
          'after:transition-transform after:duration-[var(--consus-dur-fast)]',
          'after:ease-[var(--consus-ease-spring)]',
          'after:[clip-path:polygon(14%_44%,0_65%,40%_100%,100%_22%,82%_6%,38%_62%)]',
          // El check se muestra siempre que esté marcado; el COLOR de la caja
          // solo cambia si además está habilitado, para que un checkbox marcado
          // y deshabilitado se vea deshabilitado sin perder la marca.
          //
          // Las variantes se escriben como `peer-[:checked:enabled]` y no
          // apilando `peer-checked:peer-enabled:`: apilar genera dos selectores
          // de hermano encadenados en vez de uno solo con ambas pseudoclases.
          'peer-checked:after:scale-100',
          'peer-[:checked:enabled]:border-brand-solid peer-[:checked:enabled]:bg-brand-solid',
          // Indeterminate: guion, no check.
          'peer-indeterminate:after:scale-100 peer-indeterminate:after:h-0.5',
          'peer-indeterminate:after:w-[55%] peer-indeterminate:after:rounded-full',
          'peer-indeterminate:after:[clip-path:none]',
          'peer-[:indeterminate:enabled]:border-brand-solid peer-[:indeterminate:enabled]:bg-brand-solid',
          'peer-[:enabled:hover]:border-brand-solid',
          // El anillo se dibuja en el INDICADOR pero lo dispara el foco del input.
          'peer-focus-visible:focus-ring',
          'peer-disabled:border-line-disabled peer-disabled:bg-disabled peer-disabled:text-fg-disabled',
          invalid && 'border-danger-solid',
        )}
      />
    </>
  )

  const text = children && <span className="text-left">{children}</span>

  const tone = cx(
    TEXT_SIZES[size],
    disabled ? 'cursor-not-allowed text-fg-disabled' : 'cursor-pointer text-fg',
  )

  return (
    <span className={cx('inline-flex flex-col gap-1', className)}>
      {/*
       * Con `handleLabelClick={false}` el texto queda FUERA del `<label>` para que
       * no alterne el control. El layout es el mismo (fila con gap); lo que cambia
       * es qué envuelve el label.
       *
       * Sacar el texto del label también lo saca del nombre accesible, así que
       * solo tiene sentido cuando ese texto no describe al checkbox — p. ej. una
       * fila de tabla que ya tiene sus propios controles adentro.
       */}
      {handleLabelClick ? (
        <label
          htmlFor={inputId}
          className={cx('relative inline-flex items-start gap-2 touch-target', tone)}
        >
          {control}
          {text}
        </label>
      ) : (
        <span className={cx('inline-flex items-start gap-2', tone)}>
          <label htmlFor={inputId} className="relative inline-flex touch-target">
            {control}
          </label>
          {text}
        </span>
      )}
      {errorText && (
        <span id={errorId} role="alert" className="text-xxs text-danger-fg">
          {errorText}
        </span>
      )}
    </span>
  )
})
