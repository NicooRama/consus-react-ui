import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface StickyActionBarProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * `sticky` (default) vive en el flujo de la página: no tapa el final del
   * contenido y no necesita que nadie le reserve padding abajo.
   *
   * `fixed` se despega del flujo y queda sobre el viewport. Hace falta cuando el
   * que scrollea no es la página sino un contenedor interno — y entonces sí hay
   * que dejarle lugar al final del contenido, porque la barra lo tapa.
   */
  position?: 'sticky' | 'fixed'
  children?: ReactNode
}

/**
 * La barra de acciones al pie: qué se lleva de esta pantalla y qué se hace con
 * eso.
 *
 * El resumen a la izquierda y las acciones a la derecha. Es el lugar donde vive
 * el total de un carrito, el "guardar" de un formulario largo, lo seleccionado
 * de un listado.
 *
 * ─── Por qué `sticky` y no `fixed` por defecto ───────────────────────────────
 * Un `fixed` no sabe nada del layout: si la app tiene un sidebar, la barra le
 * pasa por encima, y hay que corregirla con un `left` que replique el ancho del
 * sidebar en cada estado (abierto, colapsado, mobile). Encima tapa el final del
 * contenido, así que la página tiene que agregarse un padding inferior que
 * coincida con el alto de la barra — dos valores acoplados a mano que se
 * desincronizan en cuanto la barra cambia de alto.
 *
 * Un `sticky bottom-0` no tiene ninguno de los dos problemas: es un hijo más del
 * contenedor de la página, así que respeta el ancho que ya tiene, y ocupa su
 * lugar al final del contenido.
 *
 * ─── Siempre al pie ──────────────────────────────────────────────────────────
 * `sticky` solo se pega cuando el contenido desborda: con poco contenido la
 * barra quedaba pegada al último elemento, flotando a mitad de pantalla. Por eso
 * lleva `mt-auto` y se marca con `data-consus-sticky-action-bar`: el
 * `PageContainer` que la tiene como hija directa pasa a ser una columna flex que
 * llena el alto disponible, y el `mt-auto` la empuja al fondo. Con contenido
 * largo no cambia nada (el margen automático vale 0 y el sticky hace lo suyo).
 *
 * ─── El gutter ───────────────────────────────────────────────────────────────
 * Igual que `PageHeaderBar`: cancela `--consus-page-gutter` con margen negativo
 * y lo repone como padding, para que la barra llegue a los bordes y su contenido
 * siga alineado con el de la página.
 */
export const StickyActionBar = forwardRef<HTMLDivElement, StickyActionBarProps>(
  function StickyActionBar({ position = 'sticky', className = '', children, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-consus-sticky-action-bar=""
        className={cx(
          'border-t border-line-muted bg-surface shadow-[var(--consus-shadow-3)]',
          'mx-[calc(var(--consus-page-gutter,0px)*-1)] px-[var(--consus-page-gutter,0px)]',
          position === 'sticky'
            ? 'sticky bottom-0 mt-auto z-[var(--consus-z-sticky)]'
            : 'fixed inset-x-0 bottom-0 left-[var(--consus-app-inset-left,0px)] z-[var(--consus-z-sticky)]',
          className,
        )}
        {...props}
      >
        <div className="flex flex-wrap items-center justify-between gap-md py-md">{children}</div>
      </div>
    )
  },
)
