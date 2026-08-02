import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export interface ErrorImageProps extends ComponentPropsWithoutRef<'div'> {
  'data-testid'?: string
}

export const ErrorImage = forwardRef<HTMLDivElement, ErrorImageProps>(function ErrorImage(
  props,
  ref,
) {
  return <div ref={ref} {...props} />
})
