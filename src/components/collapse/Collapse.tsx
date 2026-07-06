import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react'
import styled from 'styled-components'
import { Collapse as ReactCollapse } from 'react-collapse'
import { faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons'

import { Text, type TextProps } from '../text/Text'
import { Icon } from '../icon/Icon'
import { fontAwesomeToIcon } from '../icon/icon.utils'

const angleUpIcon = fontAwesomeToIcon(faAngleUp)
const angleDownIcon = fontAwesomeToIcon(faAngleDown)

/** Inlined from `@consus/js-utils` `StrUtils.isString`. */
const isString = (value: unknown): value is string => typeof value === 'string'

const TitleContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${({ theme }) => theme.spacing.xs}px;
  align-items: center;
  cursor: pointer;
`

const ArrowIcon = styled(Icon)`
  margin-left: auto;
`

export interface CollapseProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: string | (() => ReactElement)
  titleProps?: Partial<TextProps>
  initialOpen?: boolean
  children: ReactNode
  showArrow?: boolean
  className?: string
}

export const Collapse = forwardRef<HTMLDivElement, CollapseProps>(function Collapse(
  {
    title: Title,
    titleProps = {},
    children,
    initialOpen = true,
    showArrow = true,
    className = '',
    ...props
  },
  ref,
) {
  const [isOpened, setOpened] = useState(initialOpen)

  const renderTitle = (
    <TitleContainer>
      {isString(Title) ? (
        <Text size="md" {...titleProps}>
          {Title}
        </Text>
      ) : (
        <Title />
      )}
      {showArrow && <ArrowIcon icon={isOpened ? angleUpIcon : angleDownIcon} />}
    </TitleContainer>
  )

  return (
    <div ref={ref} className={className} {...props}>
      <div
        className={`collapse-title ${isOpened ? 'opened' : 'closed'}`}
        role="button"
        onClick={() => setOpened(!isOpened)}
      >
        {renderTitle}
      </div>
      <ReactCollapse isOpened={isOpened}>{children}</ReactCollapse>
    </div>
  )
})
