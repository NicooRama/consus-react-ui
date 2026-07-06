import { cloneElement, type ReactElement } from 'react'
import styled from 'styled-components'
import { Tooltip } from 'react-tooltip'

import { toDimension } from '../skeletons/skeleton.utils'

export interface WithTooltipProps {
  /** Shared id linking the tooltip to its anchor element. */
  tooltipId: string
  /** Text shown inside the tooltip. */
  content: string
  /** The element the tooltip is attached to. */
  children: ReactElement
  /** Maximum tooltip width; numbers are coerced to `px`. */
  maxWidth?: number | string
}

const StyledTooltip = styled(Tooltip)<{ $maxWidth: number | string }>`
  z-index: 2;
  text-align: center;
  max-width: ${({ $maxWidth }) => toDimension($maxWidth)};
`

/** Attaches a `react-tooltip` tooltip to a single child element. */
export const WithTooltip = ({ tooltipId, content, maxWidth = 250, children }: WithTooltipProps) => {
  const modifiedChildren = cloneElement(children, {
    'data-tooltip-id': tooltipId,
    'data-tooltip-content': content,
  } as Partial<Record<string, string>>)

  return (
    <>
      <StyledTooltip id={tooltipId} $maxWidth={maxWidth} />
      {modifiedChildren}
    </>
  )
}
