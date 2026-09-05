import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { EntryCard } from './EntryCard'
import { ContextSwitcher } from '../context-switcher/ContextSwitcher'
import { FacetProgressItem } from '../facet-progress-item/FacetProgressItem'
import { GroupHeader } from '../group-header/GroupHeader'
import { ProgressRing } from '../progress-ring/ProgressRing'
import { SelectableRow } from '../selectable-row/SelectableRow'
import { StatusChip } from '../status-chip/StatusChip'

const Media = () => (
  <span className="flex size-11 items-center justify-center rounded-lg bg-canvas text-xxs text-fg-subtle">
    img
  </span>
)

const Sun = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
  </svg>
)

const Moon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
  </svg>
)

const meta = {
  title: 'Patrones/EntryCard',
  component: EntryCard,
  args: {
    title: 'Café instantáneo La Virginia',
    code: '#021',
    headline: 'Coto — Rosario Centro',
    headlineMeta: 'Góndola · 62%',
    headingLevel: 3,
    muted: false,
  },
  argTypes: {
    title: { control: 'text' },
    code: { control: 'text', description: 'Identificador corto: un SKU, un número de catálogo.' },
    headline: { control: 'text', description: 'El mejor dato. Contesta la pregunta sin bajar a la tabla.' },
    headlineMeta: { control: 'text' },
    muted: { control: 'boolean', description: 'Atenúa lo ya resuelto sin ocultarlo.' },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Titular arriba, detalle abajo: contestan preguntas distintas. El titular dice cuál es la mejor opción de un vistazo; la tabla dice por qué, para quien quiera verificar. Las filas son una grilla de tres columnas para que los números de la derecha se puedan comparar en vertical.',
      },
    },
  },
} satisfies Meta<typeof EntryCard>

export default meta
type Story = StoryObj<typeof meta>

const ROWS = [
  {
    id: 'a',
    label: 'Rosario Centro',
    chips: <StatusChip intent="warning" icon={<Sun />}>De día</StatusChip>,
    meta: 'Góndola · 500 g',
    value: '62%',
  },
  {
    id: 'b',
    label: 'Fisherton',
    chips: <StatusChip intent="info" icon={<Moon />}>Nocturno</StatusChip>,
    meta: 'Depósito · 500 g',
    value: '31%',
  },
]

export const Default: Story = {
  render: (args) => <EntryCard {...args} media={<Media />} rows={ROWS} />,
}

/** Con selección: el estado marcado ATENÚA la fila, porque lo que falta es lo que hay que ver. */
export const ConSeleccion: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [done, setDone] = useState(false)
    return (
      <EntryCard
        title="Café instantáneo La Virginia"
        code="#021"
        headline="Coto — Rosario Centro"
        headlineMeta="Góndola · 62%"
        media={<Media />}
        rows={ROWS}
        muted={done}
        leading={
          <SelectableRow
            checked={done}
            onCheckedChange={setDone}
            label="Marcar Café instantáneo como conseguido"
            className="w-auto border-none bg-transparent p-0 opacity-100"
          />
        }
      />
    )
  },
}

/** El conjunto completo: switcher, anillo, facetas y encabezado de grupo. */
export const PantallaCompleta: Story = {
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => {
    const [zone, setZone] = useState('Todo')
    const [done, setDone] = useState<Record<string, boolean>>({ b: true })
    const total = 2
    const got = Object.values(done).filter(Boolean).length

    return (
      <div className="flex flex-col gap-lg bg-canvas p-lg">
        <div className="flex flex-wrap items-center gap-md">
          <ContextSwitcher
            eyebrow="Catálogo"
            value="Canasta semanal"
            media={
              <span className="grid size-6.5 place-items-center rounded-full bg-brand-solid text-fg-on-brand-solid">
                <span className="h-0.5 w-6.5 bg-current" />
              </span>
            }
          />
          <span className="flex items-center gap-md border-l border-line-muted pl-lg">
            <span className="flex flex-col items-end leading-none">
              <span className="text-lg font-bold tabular-nums">
                {got}
                <span className="text-xs font-bold text-fg-subtle">/{total}</span>
              </span>
              <span className="text-xxs font-bold tracking-wide text-fg-subtle uppercase">
                Registro
              </span>
            </span>
            <ProgressRing value={got} max={total} label="Avance del registro" />
          </span>
        </div>

        <div className="flex flex-wrap gap-sm">
          {[
            { name: 'Todo', value: got, total },
            { name: 'Lácteos', value: 1, total: 1 },
            { name: 'Almacén', value: 0, total: 1 },
          ].map((facet) => (
            <FacetProgressItem
              key={facet.name}
              name={facet.name}
              value={facet.value}
              total={facet.total}
              active={zone === facet.name}
              onClick={() => setZone(facet.name)}
            />
          ))}
        </div>

        <GroupHeader title="Rosario Centro" count="2 entradas" />

        <div className="grid gap-md md:grid-cols-2">
          {[
            { id: 'a', title: 'Café instantáneo La Virginia', code: '#021' },
            { id: 'b', title: 'Leche entera La Serenísima', code: '#047' },
          ].map((item) => (
            <EntryCard
              key={item.id}
              title={item.title}
              code={item.code}
              media={<Media />}
              headline="Coto — Rosario Centro"
              headlineMeta="Góndola · 62%"
              rows={ROWS}
              muted={done[item.id] === true}
              leading={
                <SelectableRow
                  checked={done[item.id] === true}
                  onCheckedChange={(checked) =>
                    setDone((current) => ({ ...current, [item.id]: checked }))
                  }
                  label={`Marcar ${item.title} como conseguido`}
                  className="w-auto border-none bg-transparent p-0 opacity-100"
                />
              }
            />
          ))}
        </div>
      </div>
    )
  },
}
