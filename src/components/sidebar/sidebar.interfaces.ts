import type { IconProp } from '@fortawesome/fontawesome-svg-core'
import type { ReactNode } from 'react'

import type { IconInterface } from '../icon/icons'

export type SidebarButtonType = 'link' | 'button' | 'custom'

export interface SidebarButton {
  id: string
  icon: IconInterface | IconProp
  to: string
  label: string
  type?: SidebarButtonType
  render?: ReactNode
}
