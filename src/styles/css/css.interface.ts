import type { Spacing } from '../../utils/types'

/**
 * Layout props shared by containers and typographic components.
 * `padding`/`margin` accept a spacing key (`"sm"`), a space-separated set of keys
 * (`"sm md"`), a raw number (px), or any CSS length string.
 */
export interface CommonStyleProps {
  padding?: Spacing | string | number
  margin?: Spacing | string | number
  spanGridColumn?: boolean
  right?: boolean
  center?: boolean
}

export interface ContainerStyleProps {
  align?: string
  justify?: string
  gap?: Spacing | string | number
}
