import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../../utils/cx'

import { PageContainer } from '../../page-container/PageContainer'
import { NotFound, type NotFoundProps } from '../NotFound'

const StyledContainer = forwardRef<
  ComponentRef<typeof PageContainer>,
  ComponentProps<typeof PageContainer>
>(function StyledContainer({ className = '', ...props }, ref) {
  return <PageContainer ref={ref} className={cx('consus-not-found-page-styled-container', className)} {...props} />
})

export const NotFoundPage = (props: NotFoundProps) => {
  return (
    <StyledContainer>
      <NotFound {...props} />
    </StyledContainer>
  )
}
