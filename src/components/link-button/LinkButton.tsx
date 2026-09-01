import { forwardRef } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

import { Button, type ButtonProps } from '../button/Button'

export interface LinkButtonProps extends Omit<ButtonProps, 'asChild' | 'tag' | 'href' | 'type'> {
  to: LinkProps['to']
}

/**
 * Un botón que navega.
 *
 * ─── Por qué `asChild` y no un `<Link>` envolviendo un `<Button>` ────────────
 * `asChild` hace que el `Button` RENDERICE el `<Link>` con sus estilos. La
 * alternativa —envolver un `<button>` en un `<a>`— es HTML inválido: un control
 * interactivo dentro de otro. En la práctica eso le deja al teclado dos paradas
 * para una sola acción, y el lector de pantalla anuncia un enlace que contiene un
 * botón, sin poder decir cuál de los dos hace algo.
 *
 * El `to` va por spread porque `ButtonProps` extiende las props de `<button>`,
 * que no lo incluye; el `Button` reenvía al elemento todo lo que no consume.
 *
 * `react-router-dom` es un peer OPCIONAL de la librería: este módulo solo se
 * carga si alguien lo importa, así que un proyecto sin router no lo paga.
 */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(
  { to, ...props },
  ref,
) {
  return <Button ref={ref as never} asChild={Link} {...({ to } as Record<string, unknown>)} {...props} />
})
