import styled from 'styled-components'

import { Container } from '../../container/Container'
import { mobileMediaQuery } from '../../../styles/common'
import { NotFound, type NotFoundProps } from '../NotFound'

const StyledContainer = styled(Container)`
  margin-top: ${({ theme }) => theme.spacing.xlg * 4}px;

  ${mobileMediaQuery} {
    margin-top: 0;
  }

  p {
    margin-bottom: ${({ theme }) => theme.spacing.lg}px;
  }
`

export const NotFoundPage = (props: NotFoundProps) => {
  return (
    <StyledContainer>
      <NotFound {...props} />
    </StyledContainer>
  )
}
