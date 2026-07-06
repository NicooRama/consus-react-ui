import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { Text } from '../text/Text'
import { Container } from './DetailsTitleHeader.layout'

export interface DetailsTitleHeaderProps extends ComponentPropsWithoutRef<'div'> {
  title: string
  subTitle?: string
}

export const DetailsTitleHeader = forwardRef<HTMLDivElement, DetailsTitleHeaderProps>(
  function DetailsTitleHeader({ title, subTitle, ...props }, ref) {
    return (
      <Container ref={ref} {...props}>
        <Text size="md" weight="semiBold">
          {title}
        </Text>
        {subTitle && (
          <Text size="sm" color="fade" data-testid="details-title-subtitle">
            ({subTitle})
          </Text>
        )}
      </Container>
    )
  },
)
