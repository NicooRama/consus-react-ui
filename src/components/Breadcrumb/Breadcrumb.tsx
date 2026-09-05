import { Fragment, type ComponentProps } from 'react'
import { Link } from 'react-router-dom'

import { cx } from '../../utils/cx'
import { Text } from '../text/Text'

/**
 * Enlace de la miga de pan.
 *
 * El subrayado solo al hover era la única señal de que es un enlace, y
 * desaparece para quien navega por teclado: ahora también aparece con foco.
 */
const CrumbLink = ({ className = '', ...props }: ComponentProps<typeof Link>) => (
  <Link
    className={cx(
      'text-fg-muted no-underline hover:text-fg hover:underline focus-visible:underline',
      className,
    )}
    {...props}
  />
)

export interface BreadcrumbProps {
  items?: { link: string; label: string }[]
  /** Dónde estás. Cierra la miga y, con `showTitle`, encabeza la página. */
  title: string
  /** Repite el título como encabezado grande debajo de la miga. */
  showTitle?: boolean
  className?: string
}

/**
 * Miga de pan.
 *
 * ─── Por qué la última no es un enlace ───────────────────────────────────────
 * Es dónde estás, no a dónde podés ir. Antes se renderizaba un chevron después
 * de CADA item, incluido el último, así que la miga terminaba apuntando a un
 * lugar que no existía. Ahora el último tramo es un `<span aria-current="page">`
 * y el separador va solo entre pares.
 *
 * ─── Por qué `<nav>` ─────────────────────────────────────────────────────────
 * Un lector de pantalla lista los landmarks para saltar entre ellos. Sin `<nav>`
 * con nombre, la miga era un puñado de enlaces sueltos en medio del contenido.
 *
 * El separador `/` va en un elemento aparte y `aria-hidden`: leído en voz alta
 * entre cada tramo, no aporta nada.
 */
export const Breadcrumb = ({ items = [], title, showTitle = true, className }: BreadcrumbProps) => (
  <div className={cx('flex flex-col gap-xxs', className)}>
    <nav aria-label="Miga de pan" className="flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item) => (
        <Fragment key={item.label}>
          <CrumbLink to={item.link}>{item.label}</CrumbLink>
          <span aria-hidden="true" className="text-fg-subtle">
            /
          </span>
        </Fragment>
      ))}
      <span aria-current="page" className="font-bold text-fg">
        {title}
      </span>
    </nav>
    {showTitle && (
      <Text tag="h1" size="lg" weight="semiBold">
        {title}
      </Text>
    )}
  </div>
)
