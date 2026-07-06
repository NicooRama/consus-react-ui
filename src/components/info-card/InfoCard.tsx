import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons'

import type { Size } from '../../utils/types'
import { Card } from '../card/Card'
import { Icon } from '../icon/Icon'
import { Text } from '../text/Text'
import { fontAwesomeToIcon } from '../icon/icon.utils'

const Container = styled(Card)`
  display: grid;
  grid-template-columns: auto 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.info.lightest};
`

export interface InfoCardProps extends ComponentPropsWithoutRef<'div'> {
  size?: Size
  message: string
}

export const InfoCard = forwardRef<HTMLDivElement, InfoCardProps>(function InfoCard(
  { size = 'sm', message, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      <Icon icon={fontAwesomeToIcon(faInfoCircle)} color="info.dark" />
      <Text size={size} color="info.dark">
        {message}
      </Text>
    </Container>
  )
})
