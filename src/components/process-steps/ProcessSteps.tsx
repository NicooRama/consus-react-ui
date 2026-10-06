import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

/** `failed` es el paso donde el proceso se cortó: lo que sigue queda `upcoming`. */
export type ProcessStepStatus = 'done' | 'current' | 'failed' | 'upcoming'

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
  /**
   * `vertical` cuenta el proceso: un paso abajo del otro, unidos por la línea.
   * `grid` es el resumen de un proceso entre varios (el detalle desplegable de una
   * fila): los pasos en columnas, solo marca y nombre, sin línea ni detalle.
   */
  layout?: 'vertical' | 'grid'
  /** Nombre accesible de la lista: "Avance del pedido". */
  label?: string
}

const STATUS_TEXT: Record<ProcessStepStatus, string> = {
  done: 'completo',
  current: 'en curso',
  failed: 'con error',
  upcoming: 'pendiente',
}

const Marker = ({ status, compact }: { status: ProcessStepStatus; compact: boolean }) => (
  <span
    className={cx(
      'relative flex flex-none items-center justify-center rounded-full',
      compact ? 'size-4.5' : 'size-5',
      status === 'done' && 'bg-success-solid text-fg-on-success-solid',
      status === 'failed' && 'bg-danger-solid text-fg-on-danger-solid',
      status === 'current' && cx('border-info-solid bg-surface', compact ? 'border-[5px]' : 'border-[6px]'),
      status === 'upcoming' && 'border-2 border-line bg-surface',
    )}
  >
    {status === 'current' && (
      <span className="absolute -inset-1.5 rounded-full bg-info-solid opacity-30 motion-safe:animate-ping" />
    )}
    {status === 'done' && (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    )}
    {status === 'failed' && (
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
        <path d="M12 6v7M12 18h.01" />
      </svg>
    )}
  </span>
)

const labelClass = (status: ProcessStepStatus) =>
  cx(
    'text-sm leading-snug',
    status === 'current' || status === 'failed' ? 'font-bold' : 'font-semibold',
    (status === 'done' || status === 'current') && 'text-fg',
    status === 'failed' && 'text-danger-fg',
    status === 'upcoming' && 'text-fg-subtle',
  )

/**
 * Los pasos de un proceso que corre solo, con el actual marcado.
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
  { steps, label = 'Avance', detailPlacement = 'below', layout = 'vertical', className = '', ...props },
  ref,
) {
  if (layout === 'grid') {
    return (
      <ol
        ref={ref}
        aria-label={label}
        className={cx('m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-sm p-0', className)}
        {...props}
      >
        {steps.map((step) => (
          <li
            key={step.id}
            aria-current={step.status === 'current' ? 'step' : undefined}
            className="flex min-w-0 items-start gap-xs"
          >
            <span aria-hidden="true" className="flex pt-px">
              <Marker status={step.status} compact />
            </span>
            {/* baja de línea en vez de cortarse: un paso a medio nombre no se entiende */}
            <span className={cx(labelClass(step.status), 'min-w-0 text-pretty')}>
              {step.label}
              <span className="sr-only"> ({STATUS_TEXT[step.status]})</span>
            </span>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <ol ref={ref} aria-label={label} className={cx('m-0 flex list-none flex-col p-0', className)} {...props}>
      {steps.map((step, index) => {
        const last = index === steps.length - 1
        return (
          <li key={step.id} aria-current={step.status === 'current' ? 'step' : undefined} className="flex gap-sm">
            <span aria-hidden="true" className="flex w-5.5 flex-none flex-col items-center">
              <Marker status={step.status} compact={false} />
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
              <span className={labelClass(step.status)}>
                {step.label}
                <span className="sr-only"> ({STATUS_TEXT[step.status]})</span>
              </span>
              {step.status !== 'upcoming' && step.detail !== undefined && (
                <span
                  className={cx(
                    'text-xs',
                    step.status === 'current' && cx('text-info-fg', detailPlacement === 'end' && 'font-semibold'),
                    step.status === 'failed' && 'font-semibold text-danger-fg',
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
