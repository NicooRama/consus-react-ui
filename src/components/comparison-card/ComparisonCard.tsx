import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react'

import { Card, CardSection } from '../card/Card'
import { Heading } from '../heading/Heading'
import { Text } from '../text/Text'
import { comparisonRowStyle } from './ComparisonOptionRow'

export interface ComparisonCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Qué se está comparando: la imagen del producto, el icono del plan. */
  media?: ReactNode
  title: ReactNode
  /** Lo que distingue esta variante de otra: el contenido del envase, el período. */
  subtitle?: ReactNode
  /**
   * La conclusión en una pastilla: cuánto se ahorra, qué tan grande es la brecha.
   *
   *     <Badge intent="success" size="xs" shape="rounded" bordered>−18%</Badge>
   */
  badge?: ReactNode
  /**
   * Renglones reservados para el título, aunque entre en menos.
   *
   * Es lo que hace que los valores de todas las tarjetas de la fila arranquen a
   * la misma altura. Sin la reserva, un nombre de una línea sube su bloque de
   * precios y las tarjetas dejan de compararse de un vistazo.
   */
  titleLines?: 1 | 2 | 3
  /** Nivel del encabezado. La tarjeta es contenido dentro de una página. */
  headingLevel?: 2 | 3 | 4
  /**
   * Alto mínimo de cada fila de opción. Se publica como custom property para
   * TODAS las filas de la tarjeta a la vez: el invariante es que midan lo mismo
   * entre sí, y una prop por fila permitiría romperlo sin querer.
   */
  rowMinHeight?: number | string
  /** Las `ComparisonOptionRow`. */
  children?: ReactNode
  /**
   * El veredicto y la acción, al pie. Se omite en las vistas densas: una línea
   * de texto por tarjeta multiplicada por una grilla entera es más ruido que
   * ayuda, y la conclusión ya está en el `badge`.
   */
  footer?: ReactNode
}

/**
 * Un item y lo que cada opción cobra por él.
 *
 * Es el patrón de comparación del sistema: una tarjeta por ITEM, una fila por
 * OPCIÓN.
 *
 * ─── Por qué las opciones son filas y no columnas ────────────────────────────
 * Con las opciones en columnas, cada opción que se agrega hace la tarjeta más
 * ancha, y a partir de tres o cuatro la grilla deja de entrar en una pantalla.
 * Como filas, una opción más la hace más ALTA: el ancho de la tarjeta no depende
 * de cuántas cosas se comparen, así que la grilla sigue siendo la misma.
 *
 * ─── El orden de las filas ───────────────────────────────────────────────────
 * Van ordenadas por valor, no en el orden en que se eligieron las opciones: la
 * pregunta que se hace al comparar es dónde conviene, y esa respuesta tiene que
 * estar siempre en el mismo lugar —arriba de todo— sin importar el orden en que
 * se armó la comparación. Las no disponibles van al final: no compiten.
 * (Eso lo resuelve quien arma los datos; la tarjeta respeta el orden que recibe.)
 */
export const ComparisonCard = forwardRef<HTMLDivElement, ComparisonCardProps>(
  function ComparisonCard(
    {
      media,
      title,
      subtitle,
      badge,
      titleLines = 2,
      headingLevel = 3,
      rowMinHeight = 64,
      footer,
      className = '',
      style,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <Card
        ref={ref}
        as="article"
        padding="none"
        radius="xl"
        clip
        className={className}
        style={{ ...comparisonRowStyle(rowMinHeight), ...style } as CSSProperties}
        {...props}
      >
        <div className="flex items-start gap-md px-md pb-sm pt-md">
          {media && <div className="flex-none">{media}</div>}
          <div className="flex min-w-0 flex-1 flex-col gap-xs">
            {/* El alto va en el CONTENEDOR y no en el título: `line-clamp` vuelve
                al elemento un `-webkit-box`, que no centra su propio contenido.
                `lh` son renglones de la tipografía real —que es fluida y no mide
                un alto fijo en px— y por eso el contenedor repite la misma
                métrica (`text-sm leading-snug`) que el texto de adentro. */}
            <div
              className="flex items-center text-sm leading-snug"
              style={{ minHeight: `calc(${titleLines} * 1lh)` }}
            >
              <Heading level={headingLevel} size="sm" leading="snug" lines={titleLines} pretty>
                {title}
              </Heading>
            </div>
            {/* Misma razón que el título: la pastilla es más alta que el texto
                suelto, y no la tienen todos los items. */}
            {(subtitle || badge) && (
              <div className="flex min-h-[22px] flex-wrap items-center gap-xs">
                {subtitle && (
                  <Text tag="span" size="xxs" color="subtle">
                    {subtitle}
                  </Text>
                )}
                {badge}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-xs px-md pb-md">{children}</div>

        {footer && (
          <CardSection tone="sunken" divider="top" padding="none" pushToEnd spread className="px-md py-sm">
            {footer}
          </CardSection>
        )}
      </Card>
    )
  },
)
