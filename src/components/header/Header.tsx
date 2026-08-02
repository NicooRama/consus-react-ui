import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'

const Navbar = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Navbar({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-header-navbar', className)} {...props} />
  },
)

export interface HeaderLink {
  id: string
  link: string
  label: string
}

export interface HeaderProps extends ComponentPropsWithoutRef<'div'> {
  appName: string
  active?: string
  className?: string
  centerButtons?: HeaderLink[]
  rightButtons?: HeaderLink[]
}

// TODO: real responsive
export const Header = forwardRef<HTMLDivElement, HeaderProps>(function Header(
  { appName, className = '', centerButtons = [], rightButtons = [], active, ...props },
  ref,
) {
  return (
    <Navbar ref={ref} className={className} {...props}>
      <Link to="/" className="home-button">
        {appName}
      </Link>
      <div className="center-buttons">
        {centerButtons.map((button) => (
          <Link
            to={button.link}
            className={`link-button ${active === button.id ? 'active' : ''}`}
            key={button.id}
          >
            {button.label}
          </Link>
        ))}
      </div>
      <div className="right-buttons">
        {rightButtons.map((button) => (
          <Link to={button.link} className="link-filled-button" key={button.id}>
            {button.label}
          </Link>
        ))}
      </div>
    </Navbar>
  )
})
