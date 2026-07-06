import { forwardRef } from 'react'
import styled, { css } from 'styled-components'
import { Link } from 'react-router-dom'

import { Text } from '../text/Text'
import { Icon, type IconInterface } from '../icon/Icon'
import { Divider } from '../divider/Divider'
import { HamburgerButton } from './HamburgerButton'
import { useSidebar } from './SidebarContext'
import type { SidebarButton } from './sidebar.interfaces'

export interface SidebarSection {
  title?: string
  buttons: SidebarButton[]
}

export interface LeftSidebarProps {
  sections: SidebarSection[]
  active?: string
}

const SectionDivider = styled(Divider)`
  &.section-divider {
    border-color: ${({ theme }) => theme.colors.sidebar.background.hover};
  }
`

const Section = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xxs}px;
  flex-direction: column;
  padding-top: ${({ theme }) => theme.spacing.xs}px;
  padding-bottom: ${({ theme }) => theme.spacing.xs}px;
`

const SectionTitle = styled(Text)`
  &.section-title {
    color: ${({ theme }) => theme.colors.sidebar.text.normal};
  }

  padding-left: ${({ theme }) => theme.spacing.sm}px;
  padding-right: ${({ theme }) => theme.spacing.sm}px;
  padding-top: ${({ theme }) => theme.spacing.xs}px;
  padding-bottom: ${({ theme }) => theme.spacing.xs}px;
`

const SidebarLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.sidebar.text.normal};
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
  padding: ${({ theme }) => theme.spacing.sm}px;
  border-radius: ${({ theme }) => theme.borderRadius}px;
  min-width: 120px;

  ${({ theme, $active }) =>
    $active &&
    css`
      background-color: ${theme.colors.sidebar.background.active};

      .button-label {
        color: ${theme.colors.sidebar.text.active} !important;
      }

      .sidebar-icon {
        path {
          fill: ${theme.colors.sidebar.text.active};
        }
      }
    `}
  &:active {
    background-color: ${({ theme }) => theme.colors.sidebar.background.pressed};
  }

  &:hover {
    transition-duration: 0.2s;
    background-color: ${({ theme }) => theme.colors.sidebar.background.hover};

    .sidebar-icon {
      path {
        fill: ${({ theme }) => theme.colors.sidebar.text.hover};
      }
    }

    .button-label {
      color: ${({ theme }) => theme.colors.sidebar.text.hover};
    }
  }
`

const ButtonLabel = styled(Text)`
  &.button-label {
    color: ${({ theme }) => theme.colors.sidebar.text.normal};
  }
`

const StyledIcon = styled(Icon)`
  &.sidebar-icon {
    path {
      fill: ${({ theme }) => theme.colors.sidebar.text.normal};
    }
  }
`

const Nav = styled.nav<{ $open: boolean }>`
  width: ${({ $open }) => ($open ? '100%' : 'auto')};
  opacity: 1;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
`

const Overlay = styled.div<{ $open: boolean }>`
  background-color: rgba(0, 0, 0, 0.4);
  width: 100%;
  height: 100%;
  position: ${({ $open }) => ($open ? 'fixed' : 'absolute')};
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 21;
`

const Content = styled.div`
  position: fixed;
  z-index: 22;
  background-color: ${({ theme }) => theme.colors.sidebar.background.normal};
  overflow-y: auto;
  height: 100%;
  width: 0;
  transition-duration: 0.25s;

  &.open {
    width: 200px;
    padding-top: ${({ theme }) => theme.spacing.xs}px;
    padding-left: ${({ theme }) => theme.spacing.xs}px;
    padding-right: ${({ theme }) => theme.spacing.xs}px;
    border-right: 1px solid ${({ theme }) => theme.colors.sidebar.background.hover};
  }

  ::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  ::-webkit-scrollbar-track {
    box-shadow: none;
    border-radius: ${({ theme }) => theme.borderRadius}px;
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.sidebar.text.normal};
    border-radius: ${({ theme }) => theme.borderRadius}px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.sidebar.text.active};
  }
`

export const LeftSidebar = forwardRef<HTMLElement, LeftSidebarProps>(function LeftSidebar(
  { sections, active, ...props },
  ref,
) {
  const { opened, close } = useSidebar()

  return (
    <Nav ref={ref} $open={opened} {...props}>
      <Content className={opened ? 'open' : ''}>
        <HamburgerButton onClick={close} />
        {sections
          .filter((section) => section.buttons.length > 0)
          .map((section, i) => (
            <div key={section.title || `section-${i}`}>
              <Section>
                {section.title && (
                  <SectionTitle className="section-title" size="xxs" weight="semiBold">
                    {section.title}
                  </SectionTitle>
                )}
                {section.buttons.map((button) => (
                  <SidebarLink
                    to={button.to}
                    $active={button.id === active}
                    key={button.id}
                  >
                    <StyledIcon
                      icon={button.icon as IconInterface}
                      width={16}
                      height={16}
                      className="sidebar-icon"
                    />
                    <ButtonLabel size="xs" className="button-label">
                      {button.label}
                    </ButtonLabel>
                  </SidebarLink>
                ))}
              </Section>
              {i !== sections.length - 1 && <SectionDivider className="section-divider" />}
            </div>
          ))}
      </Content>
      <Overlay onClick={close} $open={opened} />
    </Nav>
  )
})
