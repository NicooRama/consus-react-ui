export { SkeletonButton, type SkeletonButtonProps } from './skeleton-button/SkeletonButton'
export {
  SkeletonButtonList,
  type SkeletonButtonListProps,
} from './skeleton-button-list/SkeletonButtonList'
export { SkeletonCard, type SkeletonCardProps } from './skeleton-card/SkeletonCard'
export {
  SkeletonCircleImage,
  type SkeletonCircleImageProps,
} from './skeleton-circle-image/SkeletonCircleImage'
export {
  SkeletonInput,
  SkeletonInputWithLabel,
  type SkeletonInputWithLabelProps,
} from './skeleton-input/SkeletonInput'
export { SkeletonLabel, type SkeletonLabelProps } from './skeleton-label/SkeletonLabel'
export { SkeletonLoader, type SkeletonLoaderProps } from './skeleton-loader/SkeletonLoader'
export { SkeletonPagination } from './skeleton-pagination/SkeletonPagination'
export { SkeletonSquare, type SkeletonSquareProps } from './skeleton-square/SkeletonSquare'
export {
  SkeletonSquareCard,
  type SkeletonSquareCardProps,
} from './skeleton-square-card/SkeletonSquareCard'
export { SkeletonText, type SkeletonTextProps } from './skeleton-text/SkeletonText'
export {
  SkeletonRadioButtonGroup,
  SkeletonRadioButtonGroup as SkeletonCheckOptionsSelector,
  type SkeletonRadioButtonGroupProps,
} from './skeleton-radio-button-group/SkeletonRadioButtonGroup'
/**
 * @deprecated Los mixins de animación eran fragmentos de styled-components.
 * Desde v5 la animación vive en CSS: aplicá la clase `consus-skeleton` (fondo) o
 * `consus-skeleton-border` (borde), que además respetan `prefers-reduced-motion`
 * y usan tokens, así que se invierten en dark mode.
 *
 * Se exportan como los nombres de clase para no romper imports existentes.
 * Se eliminan en v6.
 */
export const skeletonBackgroundAnimation = 'consus-skeleton'
export const skeletonBorderAnimation = 'consus-skeleton-border'
export const skeletonBackgroundLoading = 'consus-skeleton-bg'
export const borderSkeletonLoading = 'consus-skeleton-border'
export { SkeletonList, type SkeletonListProps } from './skeleton-list/SkeletonList'

export {
  SkeletonCardList,
  SkeletonCardList as CardListSkeleton,
  type SkeletonCardListProps,
} from './skeleton-card-list/SkeletonCardList'
