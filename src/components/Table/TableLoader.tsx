import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export interface TableLoaderProps extends ComponentPropsWithoutRef<'tr'> {
  height?: number
}

/**
 * Fila de carga.
 *
 * Lleva `role="status"` con texto oculto: sin eso, quien usa lector de pantalla
 * no tiene forma de enterarse de que la tabla está cargando — solo percibe que
 * las filas desaparecieron.
 */
export const TableLoader = forwardRef<HTMLTableRowElement, TableLoaderProps>(function TableLoader(
  { height, ...props },
  ref,
) {
  return (
    <tr ref={ref} data-testid="tableLoader" {...props}>
      <td colSpan={100} style={{ height: height && height > 0 ? height : undefined }}>
        <div role="status" className="flex w-full justify-center">
          <div
            aria-hidden="true"
            className="size-9 animate-spin rounded-full border-4 border-line-muted border-l-brand-solid"
          />
          <span className="sr-only">Cargando</span>
        </div>
      </td>
    </tr>
  )
})
