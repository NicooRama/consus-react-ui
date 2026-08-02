import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface DescriptionProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** HTML renderizado con `dangerouslySetInnerHTML`. */
  content: string
}

/**
 * Bloque de HTML enriquecido (la salida de `RichInput`).
 *
 * Los estilos apuntan a markup generado dinámicamente, así que van como
 * selectores de descendiente: no hay forma de ponerle clases a etiquetas que
 * vienen de un string.
 */
export const Description = forwardRef<HTMLDivElement, DescriptionProps>(function Description(
  { content, className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'break-all',
        '[&_p:first-of-type]:m-0',
        '[&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_pre]:my-1 [&_blockquote]:my-1',
        '[&_pre]:rounded-md [&_pre]:bg-surface-sunken [&_pre]:p-1',
        '[&_blockquote]:mx-0 [&_blockquote]:border-l-4 [&_blockquote]:border-line-muted',
        '[&_blockquote]:px-2 [&_blockquote]:py-1 [&_blockquote]:text-fg-muted [&_blockquote]:italic',
        "[&_blockquote]:font-['Hoefler_Text','Georgia',serif]",
        '[&_ul]:ps-6 [&_ol]:ps-6 [&_ul_ul]:m-0 [&_ol_ol]:m-0',
        className,
      )}
      dangerouslySetInnerHTML={{ __html: content }}
      {...props}
    />
  )
})
