import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { MobileNavBar } from './MobileNavBar'
import { Fab } from '../fab/Fab'
import { PullToRefresh } from '../pull-to-refresh/PullToRefresh'
import { SwipeAction } from '../swipe-action/SwipeAction'
import { Text } from '../text/Text'

const ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'buscar', label: 'Buscar' },
  { id: 'canasta', label: 'Canasta', badge: 3 },
  { id: 'cuenta', label: 'Cuenta' },
]

const meta = {
  title: 'Móvil/MobileNavBar',
  component: MobileNavBar,
  args: { items: ITEMS, value: 'inicio', onChange: () => {}, label: 'Navegación principal' },
  argTypes: {
    value: { control: 'select', options: ITEMS.map((item) => item.id) },
    label: { control: 'text', description: 'Nombre del landmark. Puede haber más de un nav.' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'SOLO destinos, nunca acciones: es un nav, y cada entrada lleva a un lugar. Meter «Crear» acá mezcla navegación con acción, y quien vuelve a la barra buscando dónde estaba se encuentra con que un botón hizo algo — para eso está el Fab. De tres a cinco entradas: con seis, cada objetivo baja de los 44px que necesita un pulgar.',
      },
    },
  },
} satisfies Meta<typeof MobileNavBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value)
    return (
      <div className="w-[320px] rounded-xl border border-line">
        <MobileNavBar {...args} value={value} onChange={setValue} />
      </div>
    )
  },
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** La pantalla completa: barra, Fab, swipe y pull-to-refresh juntos. */
export const PantallaCompleta: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [tab, setTab] = useState('inicio')
    const [rows, setRows] = useState(['Leche entera', 'Yerba mate', 'Aceite girasol'])

    return (
      <div className="relative flex h-[520px] w-[300px] flex-col overflow-hidden rounded-3xl border border-line bg-canvas shadow-2">
        <div className="flex flex-1 flex-col gap-2.5 overflow-auto p-3">
          <PullToRefresh onRefresh={() => sleep(1200)}>
            <div className="flex flex-col gap-2 pt-sm">
              {rows.map((name) => (
                <SwipeAction
                  key={name}
                  actionLabel="Quitar"
                  onAction={() => setRows((current) => current.filter((x) => x !== name))}
                >
                  <div className="flex items-center gap-2.5 p-3">
                    <span className="grid size-10 flex-none place-items-center rounded-lg bg-brand-soft text-[11px] font-bold text-brand-fg">
                      1 L
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <Text size="xs" weight="bold">
                        {name}
                      </Text>
                      <Text size="xxs" color="subtle">
                        Coto · $1.290
                      </Text>
                    </span>
                  </div>
                </SwipeAction>
              ))}
            </div>
          </PullToRefresh>
        </div>

        <Fab
          aria-label="Agregar producto"
          className="absolute right-4 bottom-20"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          }
        />

        <MobileNavBar value={tab} onChange={setTab} items={ITEMS} />
      </div>
    )
  },
}
