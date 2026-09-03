import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { useState } from 'react'

import { LeftSidebar, type LeftSidebarProps } from './LeftSidebar'
import { SidebarProvider, useSidebar } from './SidebarContext'
import { HamburgerButton } from './HamburgerButton'
import { icons } from '../icon/icons'
import { Text } from '../text/Text'

const sections = [
  {
    buttons: [
      { id: 'dashboard', icon: icons.check, label: 'Dashboard', to: '/' },
      { id: 'search', icon: icons.check, label: 'Búsqueda', to: '/search' },
      { id: 'insights', icon: icons.check, label: 'Insights', to: '/insights' },
    ],
  },
  {
    title: 'Catálogo',
    buttons: [
      { id: 'products', icon: icons.check, label: 'Productos', to: '/products' },
      { id: 'categories', icon: icons.check, label: 'Categorías', to: '/categories' },
    ],
  },
  {
    title: 'Configuración',
    buttons: [
      { id: 'team', icon: icons.check, label: 'Equipo', to: '/team' },
      { id: 'billing', icon: icons.check, label: 'Facturación con nombre largo', to: '/billing' },
    ],
  },
]

/**
 * El shell de la app.
 *
 * En escritorio el sidebar es `position: sticky` dentro de una fila flex, así
 * que ocupa su lugar en el flujo y el contenido nunca queda tapado — sin
 * offsets mágicos ni `padding-left` calculado a mano.
 *
 * Debajo de `lg` el sidebar se saca del flujo (drawer) y el contenido pasa a
 * ocupar todo el ancho.
 */
const Shell = (props: Partial<LeftSidebarProps>) => {
  const { opened, toggle } = useSidebar()

  return (
    <div className="flex min-h-[520px] bg-canvas">
      <LeftSidebar
        {...props}
        sections={sections}
        brand={
          <span className="flex items-center gap-2 font-semibold">
            <span className="grid size-7 place-items-center rounded-md bg-nav-fg-active/15">C</span>
            <span>Consus</span>
          </span>
        }
        footer={<Text size="xxs">v5.0.0</Text>}
      />

      <main className="min-w-0 flex-1 p-4">
        {/* El disparador vive fuera del sidebar: es el header de la app. */}
        <HamburgerButton
          expanded={opened}
          onClick={toggle}
          label="Abrir menú"
          className="mb-4 text-fg lg:hidden"
        />
        <Text tag="h1" size="xlg" weight="bold">
          Contenido
        </Text>
        <Text>
          Achicá la ventana por debajo de 1024px para ver el modo drawer. En escritorio, el botón
          &quot;Colapsar&quot; del pie pasa el sidebar a riel de iconos.
        </Text>
      </main>
    </div>
  )
}

const meta = {
  title: 'Commons/LeftSidebar',
  component: LeftSidebar,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <SidebarProvider>
          <Story />
        </SidebarProvider>
      </MemoryRouter>
    ),
  ],
  args: { sections, active: 'dashboard', collapsible: true, label: 'Navegación principal' },
  argTypes: {
    active: {
      control: 'select',
      options: sections.flatMap((section) => section.buttons.map((button) => button.id)),
      description: 'Id del botón activo. Se comunica con aria-current="page".',
    },
    collapsible: { control: 'boolean', description: 'Habilita el riel de iconos en escritorio.' },
    label: { control: 'text', description: 'Nombre accesible del landmark de navegación.' },
  },
} satisfies Meta<typeof LeftSidebar>

export default meta
type Story = StoryObj<typeof meta>

/** La story manipulable. Las demás fijan su estado a propósito. */
export const Default: Story = { render: (args) => <Shell {...args} /> }

/** Arranca en modo riel: solo iconos, con el texto oculto pero accesible. */
export const Colapsado: Story = {
  render: () => <Shell active="products" />,
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <SidebarProvider defaultCollapsed persistCollapsed={false}>
          <Story />
        </SidebarProvider>
      </MemoryRouter>
    ),
  ],
}

/** Sin el botón de colapsar: el sidebar queda siempre expandido en escritorio. */
export const SinColapsar: Story = {
  render: () => {
    const Fixed = () => (
      <div className="flex min-h-[420px] bg-canvas">
        <LeftSidebar sections={sections} active="team" collapsible={false} brand={<b>Consus</b>} />
        <main className="flex-1 p-4">
          <Text>Sin control de riel.</Text>
        </main>
      </div>
    )
    return <Fixed />
  },
}

/** Estado abierto del drawer, para inspeccionarlo sin achicar la ventana. */
export const DrawerAbierto: Story = {
  render: () => {
    const Open = () => {
      const { open } = useSidebar()
      const [once, setOnce] = useState(false)
      if (!once) {
        setOnce(true)
        open()
      }
      return <Shell active="search" />
    }
    return <Open />
  },
}
