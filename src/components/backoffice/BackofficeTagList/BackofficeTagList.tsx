import { TagList, type TagListProps } from '../../tag-list/TagList'
import { cx } from '../../../utils/cx'

export type BackofficeTagListProps<T = unknown> = TagListProps<T>

/** Un {@link TagList} centrado en su contenedor. */
export const BackofficeTagList = <T,>({ className = '', ...props }: TagListProps<T>) => (
  <TagList<T> className={cx('justify-center', className)} {...props} />
)
