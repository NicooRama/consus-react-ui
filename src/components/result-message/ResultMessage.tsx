import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ComponentProps } from 'react'
import { INTENT_FG } from '../../styles/intent'
import { faCheckCircle, faTimesCircle } from '@fortawesome/free-regular-svg-icons'
import { cx } from '../../utils/cx'

import type { ConsusIntent } from '../../utils/types'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { Card } from '../card/Card'
import { Icon } from '../icon/Icon'
import { Text } from '../text/Text'
import { Button } from '../button/Button'

// The legacy component was built on top of `FormFrame`, which is not part of this
// migration pass; its layout (centred card with a floating circular icon) is
// inlined here to keep the same visuals without depending on an unported component.
const FrameContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function FrameContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-result-message-frame-container', className)} {...props} />
  },
)

const FrameCard = forwardRef<
  ComponentRef<typeof Card>,
  ComponentProps<typeof Card>
>(function FrameCard({ className = '', ...props }, ref) {
  return <Card ref={ref} className={cx('consus-result-message-frame-card', className)} {...props} />
})

/**
 * Círculo con el icono, montado sobre el borde superior de la tarjeta.
 *
 * El color entra por `style` y el SVG lo hereda con `currentColor`: un `var()`
 * no se resuelve dentro de un atributo de presentación de SVG, solo como
 * propiedad CSS.
 */
const CircleIconContainer = ({
  intent,
  className = '',
  style,
  ...props
}: ComponentPropsWithoutRef<'div'> & { intent: ConsusIntent }) => (
  <div
    aria-hidden="true"
    className={cx(
      'absolute top-0 left-1/2 z-1 flex size-20 min-w-20 -translate-x-1/2',
      'items-center justify-center rounded-full border border-line bg-surface',
      '[&_svg]:self-center [&_svg_path]:fill-current',
      INTENT_FG[intent],
      className,
    )}
    style={style}
    {...props}
  />
)

const Content = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Content({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-result-message-content', className)} {...props} />
  },
)

export interface ResultMessageProps extends ComponentPropsWithoutRef<'div'> {
  message: string
  title: string
  error?: boolean
  errorMessage?: string
  buttonText?: string
  onButtonClick?: () => void
}

export const ResultMessage = forwardRef<HTMLDivElement, ResultMessageProps>(function ResultMessage(
  {
    message,
    title,
    error = false,
    errorMessage = '¡Algo salio mal!',
    buttonText = '',
    onButtonClick,
    className = '',
    ...props
  },
  ref,
) {
  const resolvedTitle = error ? errorMessage : title
  const intent: ConsusIntent = error ? 'danger' : 'success'
  const icon = fontAwesomeToIcon(error ? faTimesCircle : faCheckCircle)

  return (
    <FrameContainer ref={ref} className={className} {...props}>
      <CircleIconContainer className="circle-icon" intent={intent}>
        <Icon data-testid="icon" icon={icon} height={40} width={40} />
      </CircleIconContainer>
      <FrameCard className="form-frame-card">
        <Content>
          <Text size="lg" weight="semiBold" className="title">
            {resolvedTitle}
          </Text>
          <Text className="message" size="sm">
            {message}
          </Text>
          {onButtonClick ? (
            <div className="button-container">
              <Button onClick={onButtonClick}>{buttonText}</Button>
            </div>
          ) : null}
        </Content>
      </FrameCard>
    </FrameContainer>
  )
})
