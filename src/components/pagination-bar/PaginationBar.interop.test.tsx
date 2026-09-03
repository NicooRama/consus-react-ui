import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

/**
 * Reproduce la forma en la que el pre-bundler de Vite entrega react-paginate en
 * `storybook dev`: el export por defecto es el `module.exports` entero del UMD
 * (`{ __esModule: true, default: Componente }`) en vez del componente.
 *
 * Sin el desenvuelto de PaginationBar.tsx, React recibe un objeto como tipo de
 * elemento y tira "Element type is invalid ... got: object". Ni el build ni el
 * resto de los tests lo detectan, porque ahi la interop si desenvuelve sola.
 */
vi.mock('react-paginate', async (importOriginal) => {
  const actual = (await importOriginal()) as { default: unknown }
  return { default: { __esModule: true, default: actual.default } }
})

const { PaginationBar } = await import('./PaginationBar')

describe('PaginationBar / interop con react-paginate', () => {
  it('renderiza aunque el default venga envuelto en el namespace del CJS', () => {
    render(<PaginationBar pageCount={5} pageNumber={0} onChange={() => {}} />)

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByLabelText('Page 2')).toBeInTheDocument()
  })
})
