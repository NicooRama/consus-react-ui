import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { TopSidebar, type TopSidebarProps } from './TopSidebar/TopSidebar'
import { LeftSidebar, type LeftSidebarProps } from './LeftSidebar'

export interface SidebarProps
  extends TopSidebarProps,
    LeftSidebarProps,
    Omit<ComponentPropsWithoutRef<'div'>, keyof TopSidebarProps | keyof LeftSidebarProps> {}

export const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(function Sidebar(
  {
    sections,
    topButtons,
    active,
    isLoggedIn,
    signInText,
    signInLink,
    signUpLink,
    signUpText,
    logoutText,
    logoutLink,
    loading,
    ...props
  },
  ref,
) {
  return (
    <div ref={ref} {...props}>
      <TopSidebar
        isLoggedIn={isLoggedIn}
        topButtons={topButtons}
        signInLink={signInLink}
        signInText={signInText}
        signUpLink={signUpLink}
        signUpText={signUpText}
        logoutText={logoutText}
        logoutLink={logoutLink}
        loading={loading}
      />
      <LeftSidebar sections={sections} active={active} />
    </div>
  )
})
