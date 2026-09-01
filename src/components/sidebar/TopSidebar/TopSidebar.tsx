import {
  forwardRef,
  type MouseEvent,
  type ReactNode,
  type ComponentRef,
  type ComponentPropsWithoutRef,
  type ComponentProps,
} from 'react'
import { Link } from 'react-router-dom'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'
import { cx } from '../../../utils/cx'

import { HamburgerButton } from '../HamburgerButton'
import { useSidebar } from '../SidebarContext'
import type { SidebarButton } from '../sidebar.interfaces'
import { Text } from '../../text/Text'
import { Icon, type IconInterface } from '../../icon/Icon'
import { icons } from '../../icon/icons'
import { IconButton } from '../../icon-button/IconButton'
import { TopSidebarLoading } from './TopSidebarLoading'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-top-sidebar-container', className)} {...props} />
  },
)

const Dummy = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(function Dummy(
  { className = '', ...props },
  ref,
) {
  return <div ref={ref} className={cx('consus-top-sidebar-dummy', className)} {...props} />
})

export interface TopSidebarProps {
  isLoggedIn?: boolean
  topButtons?: SidebarButton[]
  signInText?: string
  signInLink?: string
  signUpText?: string
  signUpLink?: string
  logoutText?: string
  logoutLink?: string
  loading?: boolean
  /** Se aplica al wrapper, que envuelve la barra fija y su spacer. */
  className?: string
}

const BarLink = forwardRef<ComponentRef<typeof Link>, ComponentProps<typeof Link>>(function BarLink(
  { className = '', ...props },
  ref,
) {
  return <Link ref={ref} className={cx('consus-top-sidebar-bar-link', className)} {...props} />
})

const ButtonsContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function ButtonsContainer({ className = '', ...props }, ref) {
    return (
      <div ref={ref} className={cx('consus-top-sidebar-buttons-container', className)} {...props} />
    )
  },
)

/**
 * @deprecated La barra superior de mobile viene incluida en `AppSidebar`, que
 * ademas muestra en que pantalla esta uno. Ver `docs/ds-2026/07-sidebar.md`.
 */
export const TopSidebar = forwardRef<HTMLDivElement, TopSidebarProps>(function TopSidebar(
  {
    topButtons,
    isLoggedIn = false,
    signInText = 'Acceder',
    signUpText = 'Registrarse',
    logoutText = 'Salir',
    signInLink = '/sign-in',
    signUpLink = '/sign-up',
    logoutLink = '/logout',
    loading = false,
    className = '',
    ...props
  },
  ref,
) {
  const { opened, open } = useSidebar()

  const resolvedButtons: SidebarButton[] =
    topButtons ||
    (!isLoggedIn
      ? [
          {
            id: 'signIn',
            label: signInText || 'Acceder',
            to: signInLink,
            icon: icons.user,
          },
          {
            id: 'signUp',
            label: signUpText || 'Registrarse',
            to: signUpLink,
            icon: icons.signUp,
          },
        ]
      : [
          {
            id: 'logout',
            label: logoutText || 'Salir',
            to: logoutLink,
            icon: icons.logout,
          },
        ])

  const openLink = (link: string) => {
    window.open(link, '_blank')
  }

  const onMiddleClick = (link: string) => (event: MouseEvent<HTMLButtonElement>) => {
    if (event.nativeEvent.button === 1) {
      openLink(link)
    }
  }

  const renderMap = new Map<string, (button: SidebarButton) => ReactNode>([
    [
      'button',
      (button: SidebarButton) => (
        <IconButton
          icon={button.icon as IconProp}
          onClick={() => openLink(button.to)}
          onMouseDown={onMiddleClick(button.to)}
        >
          {button.label}
        </IconButton>
      ),
    ],
    [
      'link',
      (button: SidebarButton) => (
        <BarLink to={button.to} key={button.id} title={button.label}>
          <Icon icon={button.icon as IconInterface} width={16} height={16} className="link-icon" />
          <Text size="xs" className="link-label">
            {button.label}
          </Text>
        </BarLink>
      ),
    ],
    ['custom', (button: SidebarButton) => button.render],
  ])

  return (
    <div ref={ref} className={className} {...props}>
      <Container>
        {/*
         * Solo en mobile: en escritorio el sidebar es persistente.
         *
         * Y solo con el drawer cerrado: abierto, el propio drawer trae su botón
         * de cierre, así que había DOS — este quedaba visible a través del
         * overlay, que es translúcido (48%), y encima los dos comparten
         * `expanded`, con lo que ambos dibujaban la misma ×.
         *
         * Se oculta con `invisible` (`visibility: hidden`) y no desmontándolo:
         * sale del orden de tabulación y del árbol de accesibilidad igual, pero
         * sin cambiar el ancho de la barra al aparecer y desaparecer.
         */}
        <HamburgerButton
          expanded={opened}
          onClick={open}
          label="Abrir menú"
          className={cx('lg:hidden', opened && 'invisible')}
        />
        <ButtonsContainer>
          {loading ? (
            <TopSidebarLoading quantity={resolvedButtons.length || 0} />
          ) : (
            resolvedButtons.map((button) => {
              const render = renderMap.get(button.type || '')
              return render ? render(button) : undefined
            })
          )}
        </ButtonsContainer>
      </Container>
      <Dummy />
    </div>
  )
})
