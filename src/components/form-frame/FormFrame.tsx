import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'
import { Card } from '../card/Card'
import { Icon, type IconInterface } from '../icon/Icon'

const Container = styled.div`
  position: relative;
  padding-top: 40px;
`

const StyledCard = styled(Card)`
  &.form-frame-card {
    width: auto;
    max-width: 425px;
    display: block;
    margin: 0 auto;
    padding-top: calc(30px + ${({ theme }) => theme.spacing.md}px);
  }
`

const CircleIconContainer = styled.div<{ $color: ThemeColorIndex }>`
  display: flex;
  z-index: 1;
  justify-content: center;
  border: ${({ theme }) => theme.border};
  border-radius: 80px;
  position: absolute;
  top: 0;
  left: calc(50% - 40px);
  background-color: white;
  height: 80px;
  width: 80px;
  min-width: 80px;

  svg {
    align-self: center;

    path {
      fill: ${({ theme, $color }) => resolveColor(theme, $color)};
    }
  }
`

export interface FormFrameProps extends ComponentPropsWithoutRef<'div'> {
  /** Icon rendered inside the circular badge at the top of the frame. */
  icon: IconInterface
  /** Theme colour token for the icon fill. Defaults to `"primary.normal"`. */
  color?: ThemeColorIndex
  children?: ReactNode
}

export const FormFrame = forwardRef<HTMLDivElement, FormFrameProps>(function FormFrame(
  { icon, color = 'primary.normal', children, className = '', ...props },
  ref,
) {
  return (
    <Container ref={ref} className={className} {...props}>
      <CircleIconContainer className="circle-icon" $color={color}>
        <Icon data-testid="icon" icon={icon} height={40} width={40} />
      </CircleIconContainer>
      <StyledCard className="form-frame-card">{children}</StyledCard>
    </Container>
  )
})
