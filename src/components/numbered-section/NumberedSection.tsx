import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react'

import { cx } from '../../utils/cx'
import { Card } from '../card/Card'

export interface NumberedSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** El número del paso. */
  number: number
  title: ReactNode
  /** Una línea que explica qué se decide acá. */
  description?: ReactNode
  /** El paso ya tiene lo que necesita: el número se pinta de marca. */
  done?: boolean
  /** Lo que va a la derecha del título: una acción secundaria, una pastilla de estado. */
  actions?: ReactNode
  /** Nivel del título. Las secciones suelen ir debajo del título de la página. */
  headingLevel?: 2 | 3
  children?: ReactNode
}

/**
 * Una sección numerada de un formulario largo en una sola pantalla: un checkout,
 * un alta en varios bloques.
 *
 * El número cambia de gris a marca cuando la sección está completa. Con cinco
 * bloques uno debajo del otro, es lo que deja ver de un vistazo cuál falta sin
 * leer cada uno.
 */
export const NumberedSection = forwardRef<HTMLElement, NumberedSectionProps>(function NumberedSection(
  { number, title, description, done = false, actions, headingLevel = 2, className = '', children, ...props },
  ref,
) {
  const titleId = useId()
  const Heading = `h${headingLevel}` as const

  return (
    <Card
      as="section"
      // Card tipa su ref como div; renderizada como section el elemento es el mismo tipo base
      ref={ref as Ref<HTMLDivElement>}
      aria-labelledby={titleId}
      className={cx('flex flex-col gap-md px-[clamp(14px,2vw,20px)] py-[18px]', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="flex min-w-0 items-center gap-sm">
          <span
            aria-hidden="true"
            className={cx(
              'flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-xs font-bold',
              done ? 'bg-brand-solid text-fg-on-brand-solid' : 'border border-line bg-canvas text-fg-subtle',
            )}
          >
            {number}
          </span>
          <div className="flex min-w-0 flex-col gap-[1px]">
            <Heading id={titleId} className="m-0 text-md font-bold text-fg">
              {title}
              <span className="sr-only">{done ? ' (completo)' : ''}</span>
            </Heading>
            {description && <p className="m-0 text-xs text-fg-muted">{description}</p>}
          </div>
        </div>
        {actions}
      </div>
      {children}
    </Card>
  )
})
