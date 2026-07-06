import styled from 'styled-components'

import { TagList, type TagListProps } from '../../tag-list/TagList'

export type BackofficeTagListProps<T = unknown> = TagListProps<T>

/**
 * A {@link TagList} centred within its container. The generic call signature is
 * preserved via the cast so consumers keep full item typing/autocomplete.
 */
export const BackofficeTagList = styled(TagList)`
  justify-content: center;
` as typeof TagList
