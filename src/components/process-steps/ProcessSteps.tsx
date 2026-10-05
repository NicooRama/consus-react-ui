import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type ProcessStepStatus = 'done' | 'current' | 'upcoming'

export interface ProcessStep {
  id: string
  label: ReactNode
  status: ProcessStepStatus
  /** Una línea bajo el paso: "Listo", "3 de 10 productos". Los pendientes no la muestran. */
  detail?: ReactNode
}

export interface ProcessStepsProps extends ComponentPropsWithoutRef<'ol'> {
  steps: ProcessStep[]
  /**
   * `below` en una columna angosta, donde el detalle es una línea más ("2 de 4
   * productos"). `end` cuando hay ancho y el detalle es un estado corto ("Listo",
   * "En curso"): alineados a la derecha se recorren como una columna.
   */
  detailPlacement?: 'below' | 'end'
  /** Nombre accesible de la lista: "Avance del pedido". */
  label?: string
}

const STATUS_TEXT: Record<ProcessStepStatus, string> = {
  done: 'completo',
  current: 'en curso',
  upcoming: 'pendiente',
}

/**
 * Los pasos de un proceso que corre solo, en vertical, con el actual marcado.
 *
 * ─── Contra `Stepper`, `StepsProgress` y `Timeline` ──────────────────────────
 * - `Stepper` lo recorre el usuario: cada paso es una pantalla que él completa.
 * - `StepsProgress` es una checklist de un formulario: qué falta, en cualquier
 *   orden, sin paso "actual".
 * - `Timeline` cuenta lo que ya pasó, con la fecha de cada cosa.
 * - Este muestra un proceso de la máquina mientras avanza: lo hecho, lo que
 *   está corriendo ahora y lo que viene. El usuario no lo maneja, lo mira.
 *
 * El paso actual lleva un pulso (apagado con `prefers-reduced-motion`) y
 * `aria-current="step"`; cada paso dice su estado en texto para el lector, porque
 * el color y la tilde no le llegan.
 */
export const ProcessSteps = forwardRef<HTMLOListElement, ProcessStepsProps>(function ProcessSteps(
  { steps, label = 'Avance', detailPlacement = 'below', className = '', ...props },
  ref,
) {
  return (
    <ol ref={ref} aria-label={label} className={cx('m-0 flex list-none flex-col p-0', className)} {...props}>
      {steps.map((step, index) => {
        const last = index === steps.length - 1
        return (
          <li key={step.id} aria-current={step.status === 'current' ? 'step' : undefined} className="flex gap-sm">
            <span aria-hidden="true" className="flex w-5.5 flex-none flex-col items-center">
              <span
                className={cx(
                  'relative flex size-5 flex-none items-center justify-center rounded-full',
                  step.status === 'done' && 'bg-success-solid text-fg-on-success-solid',
                  step.status === 'current' && 'border-[6px] border-info-solid bg-surface',
                  step.status === 'upcoming' && 'border-2 border-line bg-surface',
                )}
              >
                {step.status === 'current' && (
                  <span className="absolute -inset-1.5 rounded-full bg-info-solid opacity-30 motion-safe:animate-ping" />
                )}
                {step.status === 'done' && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                )}
              </span>
              {!last && (
                <span
                  className={cx(
                    'my-1 min-h-3.5 w-0.5 flex-1 rounded-full',
                    step.status === 'done' ? 'bg-success-line' : 'bg-line-muted',
                  )}
                />
              )}
            </span>
            <span
              className={cx(
                'flex min-w-0 flex-1 gap-px pt-px',
                detailPlacement === 'end' ? 'flex-wrap items-baseline justify-between gap-x-sm' : 'flex-col',
                !last && 'pb-3.5',
              )}
            >
              <span
                className={cx(
                  'text-sm leading-snug',
                  step.status === 'current' ? 'font-bold text-fg' : 'font-semibold',
                  step.status === 'done' && 'text-fg',
                  step.status === 'upcoming' && 'text-fg-subtle',
                )}
              >
                {step.label}
                <span className="sr-only"> ({STATUS_TEXT[step.status]})</span>
              </span>
              {step.status !== 'upcoming' && step.detail !== undefined && (
                <span
                  className={cx(
                    'text-xs',
                    step.status === 'current' && cx('text-info-fg', detailPlacement === 'end' && 'font-semibold'),
                    step.status === 'done' && (detailPlacement === 'end' ? 'font-semibold text-success-fg' : 'text-fg-subtle'),
                  )}
                >
                  {step.detail}
                </span>
              )}
            </span>
          </li>
        )
      })}
    </ol>
  )
})
