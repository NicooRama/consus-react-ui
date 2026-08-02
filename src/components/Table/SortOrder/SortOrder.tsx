import { faArrowDown, faArrowUp, faSort } from '@fortawesome/free-solid-svg-icons'

import { IconButton, type CustomIconButtonProps } from '../../icon-button/IconButton'
import { cx } from '../../../utils/cx'

export type SortOrderType = 'default' | 'asc' | 'desc'

export interface SortOrderProps extends CustomIconButtonProps {
  sort?: SortOrderType
}

/**
 * @deprecated `TableCellHeader` ya dibuja el indicador de orden dentro de su
 * propio botón. Este componente renderiza un `<button>`, así que usarlo dentro
 * de un encabezado ordenable produce un botón anidado dentro de otro — HTML
 * inválido y ambiguo para el teclado.
 */
export const SortOrder = ({ sort, className = '', ...props }: SortOrderProps) => {
  return (
    <IconButton
      icon={sort === 'asc' ? faArrowUp : sort === 'desc' ? faArrowDown : faSort}
      data-testid="sortOrder"
      variant="tertiary"
      className={cx('w-[30px] justify-center py-0.5', className)}
      {...props}
    />
  )
}
