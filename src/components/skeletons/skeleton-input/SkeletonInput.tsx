import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { skeletonBackgroundAnimation } from '../skeleton.animations'
import { SkeletonLabel } from '../skeleton-label/SkeletonLabel'

export const SkeletonInput = styled.div`
  width: 100%;
  ${skeletonBackgroundAnimation};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  height: 42px;
`

export interface SkeletonInputWithLabelProps extends ComponentPropsWithoutRef<'div'> {
  labelWidth?: string
}

export const SkeletonInputWithLabel = forwardRef<HTMLDivElement, SkeletonInputWithLabelProps>(
  function SkeletonInputWithLabel({ labelWidth = '100%', ...props }, ref) {
    return (
      <div ref={ref} {...props}>
        <SkeletonLabel width={labelWidth} />
        <SkeletonInput />
      </div>
    )
  },
)
