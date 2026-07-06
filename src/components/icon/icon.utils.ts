import type { IconInterface } from './icons'

/** A FontAwesome icon definition as exported by `@fortawesome/*` packages. */
export interface FontAwesomeIconDefinition {
  icon: [width: number, height: number, ligatures: string[], unicode: string, svgPathData: string | string[]]
}

/** Convert a FontAwesome icon definition into a Consus `IconInterface`. */
export const fontAwesomeToIcon = (fontAwesomeIcon: FontAwesomeIconDefinition): IconInterface => {
  const { icon } = fontAwesomeIcon
  const path = icon[4]
  return {
    path: Array.isArray(path) ? path.join('') : path,
    viewBox: `0 0 ${icon[0]} ${icon[1]}`,
  }
}
