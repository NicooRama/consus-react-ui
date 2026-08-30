import { type ReactNode } from 'react'

import { Card, CardSection } from '../card/Card'
import { SkeletonSquare } from '../skeletons/skeleton-square/SkeletonSquare'
import { SkeletonText } from '../skeletons/skeleton-text/SkeletonText'

export interface ComparisonCardSkeletonProps {
  /** Una fila por opción, igual que la tarjeta real. */
  optionsCount?: number
  /** El mismo alto de fila que va a tener la tarjeta que reemplaza. */
  rowMinHeight?: number
  mediaSize?: number
  /** La tarjeta real tiene pie. */
  withFooter?: boolean
}

/**
 * El esqueleto de una `ComparisonCard`, con su misma silueta.
 *
 * Las medidas se pasan y no se adivinan: si el esqueleto midiera otra cosa que
 * la tarjeta que lo reemplaza, la grilla entera saltaría al terminar la carga.
 * Eso es peor que no mostrar nada — el ojo ya había fijado dónde iba a leer.
 */
export const ComparisonCardSkeleton = ({
  optionsCount = 2,
  rowMinHeight = 64,
  mediaSize = 44,
  withFooter = false,
}: ComparisonCardSkeletonProps): ReactNode => (
  <Card as="div" padding="none" radius="xl" clip aria-hidden="true">
    <div className="flex items-start gap-md px-md pb-sm pt-md">
      <SkeletonSquare width={mediaSize} height={mediaSize} />
      <div className="flex min-w-0 flex-1 flex-col gap-xs">
        <SkeletonText size="sm" width="95%" />
        <SkeletonText size="sm" width="60%" />
        <SkeletonText size="xxs" width="35%" />
      </div>
    </div>
    <div className="flex flex-col gap-xs px-md pb-md">
      {Array.from({ length: optionsCount }).map((_, index) => (
        <SkeletonSquare key={index} width="100%" height={rowMinHeight} />
      ))}
    </div>
    {withFooter && (
      <CardSection tone="sunken" divider="top" padding="none" pushToEnd className="px-md py-sm">
        <SkeletonText size="xs" width="70%" />
      </CardSection>
    )}
  </Card>
)

export interface ComparisonCardSkeletonsProps extends ComparisonCardSkeletonProps {
  count?: number
}

/**
 * Se renderiza como fragment: el contenedor de la grilla lo define quien la usa,
 * así el esqueleto cae exactamente en la misma grilla que el contenido real.
 */
export const ComparisonCardSkeletons = ({
  count = 9,
  ...props
}: ComparisonCardSkeletonsProps): ReactNode => (
  <>
    {Array.from({ length: count }).map((_, index) => (
      <ComparisonCardSkeleton key={index} {...props} />
    ))}
  </>
)
