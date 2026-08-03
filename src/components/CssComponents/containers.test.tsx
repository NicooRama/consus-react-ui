import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { FlexContainer } from './FlexContainer/FlexContainer'
import { GridContainer } from './GridContainer/GridContainer'
import { NormalContainer } from './NormalContainer/NormalContainer'

/**
 * El layout de estos contenedores sale por CLASE, no por estilo inline.
 *
 * Importa por dos razones, y las dos vienen de bugs reales:
 *
 *  1. Un estilo inline le gana en especificidad a cualquier utility, así que un
 *     `className` del consumidor no podía pisar lo que el componente ponía.
 *  2. La versión anterior mandaba el layout por custom properties inline
 *     (`--cx-cols-d`) que una hoja traducía a la propiedad real. Las custom
 *     properties **heredan**: un contenedor sin `padding` propio se comía el del
 *     ancestro.
 *
 * El escape inline sigue existiendo, pero solo para lo que ninguna clase puede
 * expresar: valores arbitrarios que recién existen en runtime.
 */
describe('contenedores de layout', () => {
  it('manda los tokens por clase, sin estilo inline', () => {
    render(
      <GridContainer data-testid="grid" columns={3} gap="md" padding="lg">
        contenido
      </GridContainer>,
    )

    const grid = screen.getByTestId('grid')
    expect(grid).toHaveClass('grid', 'grid-cols-3', 'gap-md', 'p-lg')
    expect(grid.getAttribute('style')).toBe(null)
  })

  it('aplica los defaults cuando la prop no viene', () => {
    render(<GridContainer data-testid="grid">contenido</GridContainer>)

    expect(screen.getByTestId('grid')).toHaveClass('grid-cols-1', 'gap-sm')
  })

  it('cae al estilo inline solo con valores arbitrarios', () => {
    render(
      <GridContainer data-testid="grid" columns="200px 1fr auto" gap={13}>
        contenido
      </GridContainer>,
    )

    const grid = screen.getByTestId('grid')
    expect(grid.style.gridTemplateColumns).toBe('200px 1fr auto')
    expect(grid.style.gap).toBe('13px')
    expect(grid.className).not.toContain('grid-cols-')
    expect(grid.className).not.toContain('gap-')
  })

  it('un contenedor anidado no hereda el layout de su ancestro', () => {
    render(
      <GridContainer columns={4} padding="lg" margin="xlg">
        <FlexContainer data-testid="hijo">contenido</FlexContainer>
      </GridContainer>,
    )

    const clases = [...screen.getByTestId('hijo').classList]
    expect(clases.filter((c) => /^(p|m|grid-cols)-/.test(c))).toEqual([])
  })

  /**
   * Si un solo miembro del trío cae al escape inline, los tres tienen que caer
   * con él: un `gap` inline le gana a la clase `gap-x-*` y el override se
   * perdería en silencio.
   */
  it('resuelve gap / rowGap / columnGap en bloque', () => {
    render(
      <GridContainer data-testid="grid" gap={13} columnGap="lg">
        contenido
      </GridContainer>,
    )

    const grid = screen.getByTestId('grid')
    expect(grid.style.gap).toBe('13px')
    expect(grid.style.columnGap).toBe('var(--consus-space-5)')
    expect(grid.className).not.toContain('gap-x-lg')
  })

  it('los flags salen por clase', () => {
    render(
      <NormalContainer data-testid="centrado" center spanGridColumn>
        contenido
      </NormalContainer>,
    )

    expect(screen.getByTestId('centrado')).toHaveClass('mx-auto', 'col-span-full', 'w-fit')
  })

  /** Con un `margin` inline, `mx-auto` perdería por especificidad. */
  it('acompaña a un margin arbitrario con el centrado inline', () => {
    render(
      <NormalContainer data-testid="centrado" margin={13} center>
        contenido
      </NormalContainer>,
    )

    const centrado = screen.getByTestId('centrado')
    expect(centrado.style.margin).toBe('13px')
    expect(centrado.style.marginInline).toBe('auto')
    expect(centrado.className).not.toContain('mx-auto')
  })

  it('el `className` del consumidor va después del del componente', () => {
    render(
      <FlexContainer data-testid="flex" gap="sm" className="gap-x1">
        contenido
      </FlexContainer>,
    )

    const flex = screen.getByTestId('flex')
    expect(flex.className.indexOf('gap-x1')).toBeGreaterThan(flex.className.indexOf('gap-sm'))
  })

  it('el `style` del consumidor gana sobre el que arma el componente', () => {
    render(
      <FlexContainer data-testid="flex" gap={13} style={{ gap: '20px' }}>
        contenido
      </FlexContainer>,
    )

    expect(screen.getByTestId('flex').style.gap).toBe('20px')
  })
})
