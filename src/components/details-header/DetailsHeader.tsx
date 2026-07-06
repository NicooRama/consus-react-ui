import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { ButtonsPanel } from '../buttons-panel/ButtonsPanel'
import { Container } from './detailsHeader.layout'

export interface DetailsHeaderProps extends ComponentPropsWithoutRef<'div'> {
  editLink: string
  confirmationText: string
  detailsLink?: string
  showRemove: boolean
  onRemoveConfirmation: () => void | Promise<void>
  children?: ReactNode
}

export const DetailsHeader = forwardRef<HTMLDivElement, DetailsHeaderProps>(function DetailsHeader(
  { editLink, confirmationText, detailsLink, onRemoveConfirmation, showRemove, children, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      {children}
      <ButtonsPanel
        detailsLink={detailsLink}
        showDetails={!!detailsLink}
        editLink={editLink}
        confirmationText={confirmationText}
        onRemoveConfirmation={onRemoveConfirmation}
        showRemove={showRemove}
      />
    </Container>
  )
})
