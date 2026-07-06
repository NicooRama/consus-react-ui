import styled, { css } from 'styled-components'

import { SelectableCard, type SelectableCardProps } from '../selectable-card/SelectableCard'
import { GridContainer } from '../CssComponents/GridContainer/GridContainer'
import { Text } from '../text/Text'
import { SmartImage } from '../smart-image/SmartImage'

const StyledGridContainer = styled(GridContainer)`
  place-items: center;
  grid-template-rows: 1fr auto;
  height: 100%;
`

const Name = styled(Text)<{ $withMargin: boolean }>`
  ${({ $withMargin }) =>
    $withMargin &&
    css`
      margin-top: ${({ theme }) => theme.spacing.sm}px;
    `}
`

export interface OptionImageCardProps extends Omit<SelectableCardProps, 'active' | 'children'> {
  name: string
  image?: string
  minWidth?: number
  active?: boolean
  'data-testid'?: string
}

export function OptionImageCard({
  name,
  image,
  active = false,
  minWidth = 100,
  'data-testid': dataTestId = 'option-image-card',
  ...props
}: OptionImageCardProps) {
  return (
    <SelectableCard data-testid={dataTestId} active={active} minWidth={minWidth} {...props}>
      <StyledGridContainer columns={1}>
        {image && <SmartImage src={image} alt={name} />}
        <Name size="xs" textAlign="center" $withMargin={!image}>
          {name}
        </Name>
      </StyledGridContainer>
    </SelectableCard>
  )
}
