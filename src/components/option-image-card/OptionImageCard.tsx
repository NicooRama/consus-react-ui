import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { SelectableCard, type SelectableCardProps } from '../selectable-card/SelectableCard'
import { GridContainer } from '../CssComponents/GridContainer/GridContainer'
import { Text } from '../text/Text'
import { SmartImage } from '../smart-image/SmartImage'

const StyledGridContainer = forwardRef<
  ComponentRef<typeof GridContainer>,
  ComponentProps<typeof GridContainer>
>(function StyledGridContainer({ className = '', ...props }, ref) {
  return <GridContainer ref={ref} className={cx('consus-option-image-card-styled-grid-container', className)} {...props} />
})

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
        <Text size="xs" textAlign="center" className={cx(!image && 'mt-2')}>
          {name}
        </Text>
      </StyledGridContainer>
    </SelectableCard>
  )
}
