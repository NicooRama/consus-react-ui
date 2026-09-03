import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { PaginationBar } from './PaginationBar'

describe('PaginationBar', () => {
  it('hides itself when there is a single page and hideOnSinglePage is set', () => {
    render(<PaginationBar pageCount={1} hideOnSinglePage onChange={() => {}} />)

    expect(screen.queryByRole('navigation')).toBeNull()
  })

  it('renders a single page when hideOnSinglePage is disabled', () => {
    render(<PaginationBar pageCount={1} hideOnSinglePage={false} onChange={() => {}} />)

    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('usa el pageRangeDisplayed por defecto de la config', () => {
    render(<PaginationBar pageCount={20} pageNumber={0} onChange={() => {}} />)

    expect(screen.getByLabelText('Page 3')).toBeInTheDocument()
    expect(screen.queryByLabelText('Page 6')).toBeNull()
  })

  it('lets the caller override pageRangeDisplayed', () => {
    render(
      <PaginationBar pageCount={20} pageRangeDisplayed={7} pageNumber={0} onChange={() => {}} />,
    )

    expect(screen.getByLabelText('Page 6')).toBeInTheDocument()
  })

  it('marks the forced page as selected and reports changes', async () => {
    const onChange = vi.fn()
    render(<PaginationBar pageCount={10} pageNumber={4} onChange={onChange} />)

    expect(screen.getByLabelText('Page 5 is your current page')).toBeInTheDocument()

    await userEvent.click(screen.getByLabelText('Page 6'))
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ selected: 5 }))
  })

  /*
   * Los estados visuales del componente cuelgan de las clases que emite
   * react-paginate: "selected", "break" y "disabled". Si una subida de version
   * las renombra, el CSS de .consus-pagination-bar-container deja de aplicar en
   * silencio y no lo detecta ningun otro test.
   */
  it('emite las clases de estado sobre las que se apoya el CSS', () => {
    const { container } = render(
      <PaginationBar pageCount={20} pageNumber={0} onChange={() => {}} />,
    )

    expect(container.querySelector('li.selected > a')).toBeInTheDocument()
    expect(container.querySelector('li.break > a')).toBeInTheDocument()
    expect(container.querySelector('li.previous.disabled > a')).toBeInTheDocument()
    expect(container.querySelector('li.next:not(.disabled) > a')).toBeInTheDocument()
  })
})
