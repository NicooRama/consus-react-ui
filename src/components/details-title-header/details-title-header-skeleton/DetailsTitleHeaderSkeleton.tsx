import { type ComponentPropsWithoutRef } from 'react'

import { SkeletonText } from '../../skeletons'
import { Container } from '../DetailsTitleHeader.layout'

export interface DetailsTitleHeaderSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  titleWidth?: string | number
  subTitleWidth?: string | number
}

export const DetailsTitleHeaderSkeleton = ({
  titleWidth = 150,
  subTitleWidth = 50,
  ...props
}: DetailsTitleHeaderSkeletonProps) => {
  return (
    <Container {...props}>
      <SkeletonText width={titleWidth} />
      <SkeletonText width={subTitleWidth} />
    </Container>
  )
}
