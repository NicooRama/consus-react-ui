import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import ReactPaginateModule, { type ReactPaginateProps } from 'react-paginate'

import { cx } from '../../utils/cx'

import { paginationConfig } from './pagination.config'

/**
 * react-paginate publica un unico bundle UMD hecho con webpack: en runtime su
 * `module.exports` es `{ __esModule: true, default: Componente }`, pero esa marca
 * la escribe webpack en runtime y el pre-bundler de Vite no la ve al analizar el
 * paquete. En dev el dep optimizado queda como `export default require_react_paginate()`,
 * asi que el import por defecto entrega el namespace entero — un objeto — y React
 * corta con "Element type is invalid ... got: object".
 *
 * En el build de produccion rolldown si desenvuelve, y vitest resuelve por Node,
 * donde el `__esModule` en runtime si se respeta. Por eso el bug se veia solo con
 * `storybook dev` y no lo agarraba ni el build ni los tests.
 */
const ReactPaginate = ((ReactPaginateModule as unknown as { default?: typeof ReactPaginateModule })
  .default ?? ReactPaginateModule) as typeof ReactPaginateModule

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-pagination-bar-container', className)} {...props} />
  },
)

export interface PaginationBarProps
  extends Omit<
    ReactPaginateProps,
    | 'pageCount'
    | 'onPageChange'
    | 'forcePage'
    | 'pageRangeDisplayed'
    | 'marginPagesDisplayed'
  > {
  /** Cantidad total de páginas. Es lo único que define el largo de la barra. */
  pageCount: number
  /** Página actual, empezando en 0. El componente es controlado. */
  pageNumber?: number
  /**
   * Cuántos botones de página se muestran alrededor de la actual.
   *
   * Se declara explícitamente y no se hereda de `ReactPaginateProps` porque el
   * `propFilter` de Storybook descarta todo lo que venga de `node_modules`: si
   * se hereda, la prop que de verdad controla el largo de la barra se queda sin
   * control en el panel.
   */
  pageRangeDisplayed?: number
  /** Cuántos botones se fijan en cada extremo, antes y después del `...`. */
  marginPagesDisplayed?: number
  /** Con una sola página la barra no aporta nada: por defecto se oculta. */
  hideOnSinglePage?: boolean
  onChange: (selectedItem: { selected: number }) => void
  className?: string
  containerClassName?: string
  'data-testid'?: string
}

/**
 * Barra de paginación controlada.
 *
 * Recibe `pageCount` y `pageNumber` y avisa por `onChange`; no guarda estado ni
 * sabe nada de los elementos que se están paginando. Para paginar un array en
 * memoria está `ListPaginationBar`, que envuelve a esta.
 *
 * No expone `pageSize`: el tamaño de página no cambia nada de lo que se dibuja
 * acá — eso ya viene resuelto en `pageCount`.
 */
export const PaginationBar = forwardRef<HTMLDivElement, PaginationBarProps>(
  function PaginationBar(
    {
      pageNumber = 0,
      pageCount,
      hideOnSinglePage = true,
      onChange,
      className = '',
      containerClassName = 'pagination',
      pageRangeDisplayed = paginationConfig.pageRangeDisplayed,
      marginPagesDisplayed = paginationConfig.marginPagesDisplayed,
      'data-testid': dataTestId,
      ...props
    },
    ref,
  ) {
    if (pageCount <= 1 && hideOnSinglePage) {
      return <div ref={ref} className={className} data-testid={dataTestId} />
    }

    return (
      <Container ref={ref} className={className} data-testid={dataTestId}>
        <ReactPaginate
          {...paginationConfig}
          containerClassName={containerClassName}
          previousClassName="previous"
          nextClassName="next"
          pageRangeDisplayed={pageRangeDisplayed}
          marginPagesDisplayed={marginPagesDisplayed}
          {...props}
          forcePage={pageNumber}
          pageCount={pageCount}
          onPageChange={onChange}
        />
      </Container>
    )
  },
)
