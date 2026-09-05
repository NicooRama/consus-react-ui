import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { PaginationBar, type PaginationBarProps } from './PaginationBar'

/**
 * Envuelve la barra en estado local para que las stories se puedan clickear.
 *
 * `PaginationBar` es controlada: sin alguien que le devuelva el `pageNumber`
 * nuevo se queda clavada en la página 1 y parece rota. El `useEffect` resincroniza
 * cuando se toca el control `pageNumber` del panel — con `useState` a secas el
 * valor inicial queda capturado en el primer render y el control no hace nada.
 */
const Interactive = ({ pageNumber = 0, onChange, ...props }: PaginationBarProps) => {
  const [page, setPage] = useState(pageNumber)

  useEffect(() => setPage(pageNumber), [pageNumber])

  return (
    <PaginationBar
      {...props}
      pageNumber={page}
      onChange={(selectedItem) => {
        setPage(selectedItem.selected)
        onChange(selectedItem)
      }}
    />
  )
}

const meta = {
  title: 'Navigation/PaginationBar',
  component: PaginationBar,
  args: {
    pageCount: 10,
    pageNumber: 0,
    pageRangeDisplayed: 3,
    marginPagesDisplayed: 2,
    hideOnSinglePage: true,
    onChange: ({ selected }: { selected: number }) => console.log('page', selected),
  },
  argTypes: {
    pageCount: { control: { type: 'number', min: 1 } },
    pageNumber: { control: { type: 'number', min: 0 } },
    pageRangeDisplayed: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    marginPagesDisplayed: { control: { type: 'range', min: 0, max: 5, step: 1 } },
  },
  render: (args) => <Interactive {...args} />,
} satisfies Meta<typeof PaginationBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/**
 * Con muchas páginas aparece el `...`: no es un botón, no se puede clickear ni
 * recibe el hover de una página.
 */
export const ManyPages: Story = {
  args: { pageCount: 40, pageNumber: 19 },
}

/**
 * En los extremos, "Anterior" / "Siguiente" quedan deshabilitados. Se ven
 * apagados y con `cursor: not-allowed`, no como un control disponible.
 */
export const AtFirstPage: Story = {
  args: { pageNumber: 0 },
}

export const AtLastPage: Story = { 
  args: { pageCount: 10, pageNumber: 9 },
}

/**
 * Con `hideOnSinglePage` (el default) una sola página no dibuja nada — abajo no
 * hay una barra vacía, no hay barra. Apagándolo se ve la barra de una página.
 */
export const SinglePage: Story = {
  args: { pageCount: 1 },
  render: (args) => (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div>
        <p style={{ margin: '0 0 .5rem', font: 'italic 12px system-ui', opacity: 0.7 }}>
          hideOnSinglePage: true — no renderiza nada
        </p>
        <Interactive {...args} hideOnSinglePage />
      </div>
      <div>
        <p style={{ margin: '0 0 .5rem', font: 'italic 12px system-ui', opacity: 0.7 }}>
          hideOnSinglePage: false
        </p>
        <Interactive {...args} hideOnSinglePage={false} />
      </div>
    </div>
  ),
}
