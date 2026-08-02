import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../../utils/cx'

import { Container } from '../../container/Container'
import { NotFound, type NotFoundProps } from '../NotFound'

const StyledContainer = forwardRef<
  ComponentRef<typeof Container>,
  ComponentProps<typeof Container>
>(function StyledContainer({ className = '', ...props }, ref) {
  return <Container ref={ref} className={cx('consus-not-found-page-styled-container', className)} {...props} />
})

export const NotFoundPage = (props: NotFoundProps) => {
  return (
    <StyledContainer>
      <NotFound {...props} />
    </StyledContainer>
  )
}
