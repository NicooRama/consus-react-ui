import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface ProgressStep {
  id: string
  label: string
  done: boolean
}

export interface StepsProgressProps extends ComponentPropsWithoutRef<'ol'> {
  steps: ProgressStep[]
  /** Nombre accesible de la lista: "Progreso del checkout". */
  label?: string
}

/**
 * Qué pasos de un formulario largo ya están completos, en una sola línea.
 *
 * ─── Por qué no `Stepper` ────────────────────────────────────────────────────
 * `Stepper` es para un asistente que muestra un paso por vez y se recorre en
 * orden. Acá todos los pasos están en la misma pantalla y se completan en
 * cualquier orden: lo que importa es cuáles faltan, no en cuál estás. Por eso no
 * hay paso "actual", solo hechos y pendientes — y los pendientes van en tono de
 * aviso, porque son los que frenan el envío.
 */
export const StepsProgress = forwardRef<HTMLOListElement, StepsProgressProps>(function StepsProgress(
  { steps, label = 'Progreso', className = '', ...props },
  ref,
) {
  return (
    <ol ref={ref} aria-label={label} className={cx('m-0 flex list-none flex-wrap items-center gap-xs p-0', className)} {...props}>
      {steps.map((step, index) => (
        <li key={step.id} className="flex items-center gap-xs">
          <span
            aria-hidden="true"
            className={cx(
              'flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full text-xxs font-bold',
              step.done ? 'bg-success-soft text-success-fg' : 'border border-warning-line bg-warning-soft text-warning-fg',
            )}
          >
            {step.done ? '✓' : index + 1}
          </span>
          <span className={cx('text-xs font-semibold', step.done ? 'text-fg-muted' : 'text-fg')}>
            {step.label}
            <span className="sr-only">{step.done ? ' (completo)' : ' (pendiente)'}</span>
          </span>
          {index < steps.length - 1 && <span aria-hidden="true" className="h-px w-[14px] bg-line" />}
        </li>
      ))}
    </ol>
  )
})
