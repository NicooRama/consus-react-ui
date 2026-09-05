import { useState, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Loader } from '../loader/Loader'

export type PullState = 'idle' | 'loading' | 'done'

export interface PullToRefreshProps {
  /** Qué hacer al refrescar. La promesa decide cuánto dura el spinner. */
  onRefresh: () => Promise<void> | void
  children?: ReactNode
  idleLabel?: string
  loadingLabel?: string
  doneLabel?: string
  className?: string
}

/**
 * Zona de "actualizar" arriba de una lista.
 *
 * ─── Es un botón, no solo un gesto ───────────────────────────────────────────
 * El pull-to-refresh nativo no existe con teclado, no se anuncia y en
 * escritorio no hay nada que tirar. Acá la zona es un `<button>` de verdad: el
 * gesto puede montarse encima, pero el camino accesible está siempre.
 *
 * ─── Por qué hay un estado `done` ────────────────────────────────────────────
 * Sin confirmación, refrescar una lista que no cambió no da ninguna señal de
 * que haya pasado algo, y el usuario vuelve a tirar. El estado se anuncia con
 * `aria-live` para que también llegue a quien no lo ve.
 */
export const PullToRefresh = ({
  onRefresh,
  children,
  idleLabel = 'Actualizar',
  loadingLabel = 'Actualizando…',
  doneLabel = 'Actualizado recién',
  className = '',
}: PullToRefreshProps) => {
  const [state, setState] = useState<PullState>('idle')

  const run = async () => {
    if (state === 'loading') return
    setState('loading')
    try {
      await onRefresh()
      setState('done')
    } catch {
      // Volver a `idle` y no a un estado de error: el error real lo reporta el
      // consumidor donde corresponda. Acá lo único que importa es que se pueda
      // volver a intentar.
      setState('idle')
    }
  }

  return (
    <div className={cx('flex flex-col gap-2.5', className)}>
      <button
        type="button"
        onClick={state === 'done' ? () => setState('idle') : run}
        disabled={state === 'loading'}
        aria-live="polite"
        className={cx(
          'flex h-11 items-center justify-center gap-sm rounded-lg border text-xs font-semibold',
          'transition-colors duration-[var(--consus-dur-fast)]',
          state === 'done'
            ? 'border-success-line bg-success-soft font-bold text-success-fg'
            : 'cursor-pointer border-dashed border-line bg-transparent text-fg-muted',
          state === 'loading' && 'cursor-wait',
        )}
      >
        {/* `center={false}`: acá el spinner es un ícono dentro del botón, no
            un bloque de carga que ocupa el ancho. */}
        {state === 'loading' && <Loader size={15} center={false} label={loadingLabel} />}
        {state === 'idle' ? idleLabel : state === 'loading' ? loadingLabel : doneLabel}
      </button>
      {children}
    </div>
  )
}
