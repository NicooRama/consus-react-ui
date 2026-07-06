import { type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react'
import styled from 'styled-components'

import { mobileMediaQuery } from '../../styles/common'
import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'
import { TrashButton } from '../icon-button/TrashButton'
import { ListCard } from '../list-card/ListCard'

const Container = styled(ListCard)`
  cursor: pointer;

  &:hover {
    & > div {
      .confirmation-popover {
        .entity-delete-button {
          visibility: visible;
          opacity: 1;
        }
      }
    }
  }
`

const Content = styled.div`
  min-height: 38px;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;

  .confirmation-popover {
    margin-left: auto;

    .entity-delete-button {
      height: fit-content;
      visibility: hidden;
      opacity: 0;
      transition: visibility 0s, opacity 0.4s linear;

      &.circle {
        padding-top: ${({ theme }) => theme.spacing.sm - 1}px;
        padding-bottom: ${({ theme }) => theme.spacing.sm - 1}px;
        padding-left: ${({ theme }) => theme.spacing.sm}px;
        padding-right: ${({ theme }) => theme.spacing.sm}px;
      }

      &:focus {
        visibility: visible;
        opacity: 1;
      }

      ${mobileMediaQuery} {
        visibility: hidden;
        opacity: 1;
      }
    }
  }
`

export interface EntityListCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  children: ReactNode
  confirmationRemoveMessage?: string
  onClickRemove?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>
  className?: string
}

export function EntityListCard({
  children,
  confirmationRemoveMessage = '¿Estas seguro que queres eliminar?',
  onClickRemove,
  className = '',
  ...props
}: EntityListCardProps) {
  const handleRemove = async (event: MouseEvent<HTMLButtonElement>) => {
    if (onClickRemove) await onClickRemove(event)
  }

  return (
    <Container className={className} {...props}>
      <Content>
        <div>{children}</div>
        {onClickRemove && (
          <ConfirmationPopoverButton
            message={confirmationRemoveMessage}
            onAccept={handleRemove}
            className="confirmation-popover"
          >
            {({ onClick }) => <TrashButton onClick={onClick} className="entity-delete-button" />}
          </ConfirmationPopoverButton>
        )}
      </Content>
    </Container>
  )
}
