import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import {
  faBoxesStacked,
  faChartLine,
  faGear,
  faHouse,
  faReceipt,
  faRulerCombined,
  faScaleBalanced,
  faTags,
} from '@fortawesome/free-solid-svg-icons'

import { fontAwesomeToIcon } from '../icon/icon.utils'
import { PageContainer } from '../page-container/PageContainer'
import { PageHeaderBar, PageHeaderRow, PageHeaderTitle } from '../page-header/PageHeaderBar'
import { SidebarProvider } from '../sidebar/SidebarContext'
import { Text } from '../text/Text'
import { AppSidebar } from './AppSidebar'
import type { SidebarNavSection } from './appSidebar.interfaces'

const icon = (definition: Parameters<typeof fontAwesomeToIcon>[0]) => fontAwesomeToIcon(definition)

const SECTIONS: SidebarNavSection[] = [
  {
    id: 'explore',
    title: 'Explorar',
    items: [
      { id: 'home', to: '/', label: 'Inicio', icon: icon(faHouse) },
      { id: 'compare', to: '/comparador', label: 'Comparador', icon: icon(faScaleBalanced) },
      { id: 'discounts', to: '/descuentos', label: 'Descuentos', icon: icon(faTags), badge: '12' },
    ],
  },
  {
    id: 'mine',
    title: 'Lo mío',
    items: [
      {
        id: 'stock',
        to: '/stock',
        label: 'Stock',
        icon: icon(faBoxesStacked),
        badge: '5',
        badgeLabel: '5 productos por reponer',
      },
      { id: 'orders', to: '/ordenes', label: 'Órdenes', icon: icon(faReceipt) },
    ],
  },
  {
    id: 'backoffice',
    title: 'Backoffice',
    collapsible: true,
    items: [
      { id: 'units', to: '/backoffice/unidades', label: 'Unidades', icon: icon(faRulerCombined) },
      { id: 'metrics', to: '/backoffice/metricas', label: 'Métricas', icon: icon(faChartLine) },
      { id: 'settings', to: '/backoffice/ajustes', label: 'Ajustes', icon: icon(faGear) },
    ],
  },
]

/** Los ids navegables, para ofrecerlos como opciones de `active` en el panel. */
const ITEM_IDS = SECTIONS.flatMap((section) => section.items.map((item) => item.id))

const meta: Meta<typeof AppSidebar> = {
  title: 'Patrones/AppSidebar',
  component: AppSidebar,
  args: {
    active: 'compare',
    searchable: true,
    loadingAccount: false,
    desktopBreakpoint: 1024,
  },
  argTypes: {
    active: {
      control: 'select',
      options: ITEM_IDS,
      description: 'Id del item activo. Se comunica con aria-current="page".',
    },
    searchable: { control: 'boolean', description: 'Buscador del menú, arriba de las secciones.' },
    loadingAccount: { control: 'boolean', description: 'El pie muestra el esqueleto de la sesión.' },
    desktopBreakpoint: {
      control: { type: 'range', min: 480, max: 1440, step: 32 },
      description: 'Debajo de este ancho el aside es un drawer y no hay riel. Subilo para ver el modo mobile sin achicar la ventana.',
    },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'El shell de la app: navegación lateral + contenido. En escritorio es chrome permanente que se colapsa a riel de iconos; abajo del breakpoint es un drawer con overlay. Achicá el panel de la story por debajo de 1024px para ver el segundo modo.',
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <SidebarProvider>
          <Story />
        </SidebarProvider>
      </MemoryRouter>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

const Logo = () => (
  <span className="flex size-[28px] flex-none items-center justify-center rounded-md bg-brand-solid text-xs font-bold text-fg-on-brand-solid">
    C
  </span>
)

const Contenido = () => (
  <PageContainer rhythm="none" className="bg-canvas">
    <PageHeaderBar>
      <PageHeaderRow align="end">
        <PageHeaderTitle title="Comparador de precios" subtitle="18 productos · 2 súpers" />
      </PageHeaderRow>
    </PageHeaderBar>
    <div className="pt-lg">
      <Text color="muted">
        El contenido va DENTRO del sidebar: en escritorio el aside es `sticky`, o sea que sigue en
        el flujo y ocupa la línea entera. Un hermano posterior caería debajo, fuera de la ventana.
      </Text>
    </div>
  </PageContainer>
)

/** La story manipulable: `active`, buscador, estado de sesión y breakpoint. */
export const ConSesion: Story = {
  name: 'Con sesión',
  render: (args) => (
    <AppSidebar
      {...args}
      sections={SECTIONS}
      brand={{ name: 'Consus', logo: <Logo />, to: '/' }}
      account={{ name: 'Martín Gómez', email: 'martin@consus.app' }}
      signInTo="/ingresar"
      signOutTo="/salir"
    >
      <Contenido />
    </AppSidebar>
  ),
}

export const SinSesion: Story = {
  name: 'Sin sesión',
  render: () => (
    <AppSidebar
      sections={SECTIONS}
      brand={{ name: 'Consus', logo: <Logo />, to: '/' }}
      active="discounts"
      signInTo="/ingresar"
    >
      <Contenido />
    </AppSidebar>
  ),
}

export const CargandoLaSesion: Story = {
  name: 'Cargando la sesión',
  render: () => (
    <AppSidebar
      sections={SECTIONS}
      brand={{ name: 'Consus', logo: <Logo />, to: '/' }}
      active="home"
      loadingAccount
      signInTo="/ingresar"
    >
      <Contenido />
    </AppSidebar>
  ),
}

export const MenuCorto: Story = {
  name: 'Menú corto (sin buscador)',
  parameters: {
    docs: {
      description: {
        story:
          'Con pocas entradas a la vista, un campo de búsqueda arriba es una fila que no ayuda a nadie.',
      },
    },
  },
  render: () => (
    <AppSidebar
      searchable={false}
      sections={[SECTIONS[0]!]}
      brand={{ name: 'Consus', logo: <Logo />, to: '/' }}
      active="home"
      footer={
        <Text size="xxs" color="subtle">
          Versión 1.2.3
        </Text>
      }
    >
      <Contenido />
    </AppSidebar>
  ),
}

export const EnIngles: Story = {
  name: 'Textos traducidos',
  render: () => (
    <AppSidebar
      sections={SECTIONS}
      brand={{ name: 'Consus', logo: <Logo />, to: '/' }}
      active="compare"
      account={{ name: 'Martin Gomez' }}
      signOutTo="/logout"
      labels={{
        nav: 'Main navigation',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        collapse: 'Collapse menu',
        expand: 'Expand menu',
        search: 'Search the menu',
        noResults: (query) => `No results for “${query}”.`,
        signIn: 'Sign in',
        signOut: 'Sign out',
      }}
    >
      <Contenido />
    </AppSidebar>
  ),
}
