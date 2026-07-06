/** Spacing scale keys — map 1:1 to `theme.spacing`. */
export type Spacing = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'x1' | 'x2' | 'x3' | 'x4'

/** Font-size scale keys — map 1:1 to `theme.font.size`. */
export type Size = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'xxlg' | 'xxxlg'

/** Font-weight keys — map 1:1 to `theme.font.weight`. */
export type Weight = 'bold' | 'semiBold' | 'regular' | 'light'

/**
 * How to render an item: either a key to read off the item, or a render function.
 * Kept for API-compatibility with the legacy library.
 */
export type ConsusRender<T = unknown> = string | ((item: T) => React.ReactNode)

export type ComparatorFn<T> = (option: T) => (selected: T) => boolean
