import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Overline } from '../overline/Overline'

export interface LabeledControlProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** El rótulo del control. Se renderiza como `Overline`. */
  label: ReactNode
  /** `column` cuando el control es ancho y al lado no entra. */
  direction?: 'row' | 'column'
  children: ReactNode
}

/**
 * Un control secundario con su rótulo al lado.
 *
 * Es el par que se repite en cada encabezado: "VISTA" + el selector de densidad,
 * "ORDEN" + el de criterio, "COMPARAR" + los chips de tienda.
 *
 * ─── Por qué no es un `<label>` ──────────────────────────────────────────────
 * Lo que rotula casi nunca es un control único con su propio `id` — es un grupo
 * (`role="group"`) o una fila de botones. Un `<label for>` apuntando a un grupo
 * no lo nombra: el nombre accesible del grupo lo da su `aria-label`, que el
 * control ya trae. Este componente aporta el rótulo VISUAL; el accesible es
 * responsabilidad del control, y por eso todos los de esta librería piden un
 * `label` obligatorio.
 */
export const LabeledControl = forwardRef<HTMLDivElement, LabeledControlProps>(
  function LabeledControl({ label, direction = 'row', className = '', children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          'flex gap-sm',
          direction === 'row' ? 'flex-wrap items-center' : 'flex-col items-start gap-xs',
          className,
        )}
        {...props}
      >
        <Overline className="flex-none">{label}</Overline>
        {children}
      </div>
    )
  },
)
