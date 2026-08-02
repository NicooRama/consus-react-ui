import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Collapse as ReactCollapse } from 'react-collapse'
import { faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons'

import { Text, type TextProps } from '../text/Text'
import { Icon } from '../icon/Icon'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { cx } from '../../utils/cx'

const angleUpIcon = fontAwesomeToIcon(faAngleUp)
const angleDownIcon = fontAwesomeToIcon(faAngleDown)

/** Inlineado de `@consus/js-utils` `StrUtils.isString`. */
const isString = (value: unknown): value is string => typeof value === 'string'

export interface CollapseProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: string | (() => ReactElement)
  titleProps?: Partial<TextProps>
  initialOpen?: boolean
  children: ReactNode
  showArrow?: boolean
  className?: string
}

/**
 * Sección plegable.
 *
 * ─── Qué se arregló ──────────────────────────────────────────────────────────
 * v4 usaba `<div role="button" onClick>`. Un `div` no es enfocable ni se activa
 * con Enter/Espacio, así que declarar `role="button"` prometía una interacción
 * que no existía — plegar era imposible por teclado. Además faltaba
 * `aria-expanded`, sin lo cual no hay forma de saber si la sección está abierta.
 *
 * Ahora es un `<button>` real, con `aria-controls` apuntando al panel.
 */
export const Collapse = forwardRef<HTMLDivElement, CollapseProps>(function Collapse(
  {
    title: Title,
    titleProps = {},
    children,
    initialOpen = true,
    showArrow = true,
    className = '',
    ...props
  },
  ref,
) {
  const [isOpened, setOpened] = useState(initialOpen)
  const panelId = useId()

  return (
    <div ref={ref} className={className} {...props}>
      <button
        type="button"
        aria-expanded={isOpened}
        aria-controls={panelId}
        onClick={() => setOpened(!isOpened)}
        className={cx(
          'collapse-title flex w-full cursor-pointer flex-row items-center gap-1 text-left',
          isOpened ? 'opened' : 'closed',
        )}
      >
        {isString(Title) ? (
          <Text size="md" {...titleProps}>
            {Title}
          </Text>
        ) : (
          <Title />
        )}
        {showArrow && (
          <Icon icon={isOpened ? angleUpIcon : angleDownIcon} className="ms-auto" />
        )}
      </button>
      <div id={panelId}>
        <ReactCollapse isOpened={isOpened}>{children}</ReactCollapse>
      </div>
    </div>
  )
})
