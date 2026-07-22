import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { mobileMediaQuery } from '../../styles/common'
import { Button, type ButtonVariant, type ButtonSize } from '../button/Button'

export interface IconButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** FontAwesome icon to render. */
  icon: IconProp
  size?: ButtonSize
  color?: ThemeColorIndex
  variant?: ButtonVariant
  /** Compact size. */
  mini?: boolean
  /** Round the button into a circle. */
  circle?: boolean
  /** Extra class applied to the inner `<FontAwesomeIcon>`. */
  iconClass?: string
  children?: ReactNode
}

/** An `IconButton` without the `icon` prop — for building fixed-icon buttons like `EditButton`. */
export type CustomIconButtonProps = Omit<IconButtonProps, 'icon'>

const StyledButton = styled(Button)`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm}px;
  align-items: center;
  flex-wrap: wrap;

  .children {
    display: inline-flex;
  }

  &.circle {
    border-radius: 50px;
    position: relative;
    padding: ${({ theme }) => `${theme.spacing.sm / 2 + 1}px ${theme.spacing.sm}px`};

    ${mobileMediaQuery} {
      width: auto;
    }
  }

  &.circle:not(.with-children):not(.mini) {
    padding-top: ${({ theme }) => theme.spacing.sm - 1}px;
    padding-bottom: ${({ theme }) => theme.spacing.sm - 1}px;
  }

  &.mini {
    font-size: ${({ theme }) => theme.font.size.xxs}px;
    padding: ${({ theme }) => `${theme.spacing.xxs}px ${theme.spacing.xxs + 0.75}px`};
    height: auto;

    ${mobileMediaQuery} {
      width: auto;
    }
  }

  &.with-children {
    ${mobileMediaQuery} {
      width: 100%;
    }
  }
`

export const IconButton = ({
  className = '',
  icon,
  iconClass = '',
  mini = false,
  circle = false,
  children,
  color = 'primary.normal',
  variant = 'primary',
  ...props
}: IconButtonProps) => {
  const generatedClass = [circle && 'circle', mini && 'mini', children && 'with-children', className]
    .filter(Boolean)
    .join(' ')

  return (
    <StyledButton className={generatedClass} color={color} variant={variant} {...props}>
      <FontAwesomeIcon icon={icon} className={`icon ${iconClass} ${children ? 'with-brother' : ''}`.trim()} />
      {children ? <div className="children">{children}</div> : null}
    </StyledButton>
  )
}
