import { cx } from '../../utils/cx'
import { Icon } from '../icon/Icon'
import { icons } from '../icon/icons'
import { LinkButton } from '../link-button/LinkButton'
import { SkeletonCircleImage } from '../skeletons/skeleton-circle-image/SkeletonCircleImage'
import { SkeletonText } from '../skeletons/skeleton-text/SkeletonText'
import { Text } from '../text/Text'
import type { AppSidebarLabels, SidebarAccount } from './appSidebar.interfaces'
import { DEFAULT_SIDEBAR_LABELS } from './appSidebar.interfaces'
import { getInitials, inheritColor } from './appSidebar.utils'

export interface SidebarAccountPanelProps {
  /** Sin cuenta, el pie es la invitación a entrar. */
  account?: SidebarAccount
  loading?: boolean
  rail: boolean
  signInTo?: string
  signOutTo?: string
  onNavigate: () => void
  labels?: AppSidebarLabels
}

const Avatar = ({ account }: { account: SidebarAccount }) =>
  account.picture ? (
    <img src={account.picture} alt="" className="size-[32px] flex-none rounded-full object-cover" />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-[32px] flex-none items-center justify-center rounded-full bg-brand-soft text-xxs font-bold text-brand-fg"
    >
      {getInitials(account.name)}
    </span>
  )

/**
 * Pie del sidebar: quién está usando la app y cómo salir.
 *
 * ─── Por qué no es una entrada más del menú ──────────────────────────────────
 * Cuando "Mi cuenta" es un item de la navegación, cerrar sesión se ve igual que
 * ir a otra pantalla — misma forma, mismo peso, y una de las dos es irreversible.
 * Acá queda fijo abajo, fuera del scroll de la navegación y con la identidad a la
 * vista, que además responde la pregunta que nadie debería tener que buscar: con
 * qué cuenta estoy entrado.
 */
export const SidebarAccountPanel = ({
  account,
  loading = false,
  rail,
  signInTo,
  signOutTo,
  onNavigate,
  labels,
}: SidebarAccountPanelProps) => {
  const t = { ...DEFAULT_SIDEBAR_LABELS, ...labels }

  if (loading) {
    return (
      <div className={cx('flex items-center gap-sm', rail && 'justify-center')}>
        <SkeletonCircleImage size={32} />
        {!rail && (
          <div className="flex min-w-0 flex-1 flex-col gap-xxs">
            <SkeletonText width="70%" size="xs" />
            <SkeletonText width="90%" size="xxs" />
          </div>
        )}
      </div>
    )
  }

  if (!account) {
    if (!signInTo) return null

    return rail ? (
      <div className="flex justify-center">
        <LinkButton
          to={signInTo}
          onClick={onNavigate}
          iconOnly
          size="sm"
          variant="solid"
          intent="brand"
          title={t.signIn}
          aria-label={t.signIn}
        >
          <Icon icon={icons.user} width={16} height={16} style={inheritColor} />
        </LinkButton>
      </div>
    ) : (
      <LinkButton
        to={signInTo}
        onClick={onNavigate}
        fullWidth
        size="sm"
        variant="solid"
        intent="brand"
        iconStart={<Icon icon={icons.user} width={16} height={16} style={inheritColor} />}
      >
        {t.signIn}
      </LinkButton>
    )
  }

  const signOut = signOutTo && (
    <LinkButton
      to={signOutTo}
      onClick={onNavigate}
      iconOnly
      size="sm"
      variant="outline"
      intent="neutral"
      title={t.signOut}
      aria-label={t.signOut}
    >
      <Icon icon={icons.logout} width={16} height={16} style={inheritColor} />
    </LinkButton>
  )

  /* En riel no entra el nombre, y un avatar solo no ofrece ninguna acción: lo
     único que queda es la salida. */
  if (rail) {
    return signOut ? <div className="flex justify-center">{signOut}</div> : null
  }

  return (
    <div className="flex items-center gap-sm">
      <Avatar account={account} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Text size="xs" weight="semiBold" leading="tight" truncate>
          {account.name}
        </Text>
        {account.email && (
          <Text size="xxs" color="subtle" truncate>
            {account.email}
          </Text>
        )}
      </div>
      {signOut}
    </div>
  )
}
