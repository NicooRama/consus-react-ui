import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

export interface TableLoaderProps extends ComponentPropsWithoutRef<'tr'> {
  height?: number
}

const LoaderWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;

  .loader {
    width: 36px;
    height: 36px;
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    border-left-color: ${({ theme }) => theme.colors.primary.normal};
    animation: consus-table-loader-spin 1s ease infinite;
  }

  @keyframes consus-table-loader-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`

export const TableLoader = forwardRef<HTMLTableRowElement, TableLoaderProps>(function TableLoader(
  { height, ...props },
  ref,
) {
  return (
    <tr ref={ref} data-testid="tableLoader" {...props}>
      <td colSpan={100} style={{ height: height && height > 0 ? height : undefined }}>
        <LoaderWrapper>
          <div className="loader" />
        </LoaderWrapper>
      </td>
    </tr>
  )
})
