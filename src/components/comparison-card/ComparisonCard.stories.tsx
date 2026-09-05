import type { Meta, StoryObj } from '@storybook/react-vite'

import { AutoGrid } from '../auto-grid/AutoGrid'
import { Badge } from '../badge/Badge'
import { ComparisonCard } from './ComparisonCard'
import { ComparisonCardSkeletons } from './ComparisonCardSkeleton'
import { COMPARISON_ROW_MIN_HEIGHT, ComparisonOptionRow } from './ComparisonOptionRow'

const meta: Meta<typeof ComparisonCard> = {
  title: 'Patrones/ComparisonCard',
  component: ComparisonCard,
  args: { titleLines: 2, headingLevel: 3, rowMinHeight: COMPARISON_ROW_MIN_HEIGHT.compact },
  argTypes: {
    titleLines: {
      control: 'inline-radio',
      options: [1, 2, 3],
      description: 'Renglones reservados para el título. Es lo que alinea los precios entre tarjetas.',
    },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
    rowMinHeight: {
      control: { type: 'range', min: 32, max: 96, step: 4 },
      description: 'Alto mínimo de TODAS las filas de la tarjeta.',
    },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Un item y lo que cada opción cobra por él. Una tarjeta por producto, una fila por opción: agregar una opción la hace más ALTA, no más ancha, así que la grilla no cambia.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const Logo = ({ children }: { children: string }) => (
  <span className="flex h-[20px] w-[40px] flex-none items-center justify-center rounded-sm bg-neutral-solid text-[8px] font-bold text-fg-on-neutral-solid">
    {children}
  </span>
)

const Media = () => (
  <span className="flex h-[44px] w-[44px] items-center justify-center rounded-lg bg-canvas text-xxs text-fg-subtle">
    img
  </span>
)

/** Las props de la tarjeta se manejan desde el panel; las filas son fijas. */
export const Compacta: Story = {
  render: (args) => (
    <div className="max-w-[360px]">
      <ComparisonCard
        {...args}
        media={<Media />}
        title="Café instantáneo La Virginia clásico 170 g"
        subtitle="170 g"
        badge={<Badge intent="success" size="xs" shape="rounded" bordered>−18%</Badge>}
      >
        <ComparisonOptionRow
          leading={<Logo>COT</Logo>}
          state="best"
          bestLabel="MÁS BARATO"
          value="$3.160"
          compareAtValue="$3.850"
          caption="$18.588 x kg"
          href="#"
        />
        <ComparisonOptionRow leading={<Logo>DIA</Logo>} value="$3.850" caption="$22.647 x kg" href="#" />
        <ComparisonOptionRow leading={<Logo>JUM</Logo>} state="unavailable" unavailableLabel="Sin stock en este súper" />
      </ComparisonCard>
    </div>
  ),
}

export const Detallada: Story = {
  render: () => (
    <div className="max-w-[360px]">
      <ComparisonCard
        media={<Media />}
        title="Café instantáneo La Virginia clásico 170 g"
        subtitle="170 g"
        badge={<Badge intent="success" size="xs" shape="rounded" bordered>−18%</Badge>}
        rowMinHeight={COMPARISON_ROW_MIN_HEIGHT.comfortable}
        footer={
          <p className="text-xs text-pretty text-fg-muted">Comprándolo en Coto ahorrás $690</p>
        }
      >
        <ComparisonOptionRow
          leading={<Logo>COT</Logo>}
          state="best"
          bestLabel="MÁS BARATO"
          value="$3.160"
          compareAtValue="$3.850"
          caption="$18.588 x kg"
          tags={['2x1 los martes', 'Banco Nación 25%', 'Ahora 12']}
          href="#"
        />
        <ComparisonOptionRow
          leading={<Logo>DIA</Logo>}
          value="$3.850"
          caption="$22.647 x kg"
          tags={['Club Dia 15%']}
          href="#"
        />
        <ComparisonOptionRow leading={<Logo>JUM</Logo>} state="unavailable" unavailableLabel="Sin stock en este súper" />
      </ComparisonCard>
    </div>
  ),
}

export const EmpateSinGanador: Story = {
  name: 'Empate: nadie es el mejor',
  render: () => (
    <div className="max-w-[360px]">
      <ComparisonCard
        media={<Media />}
        title="Yerba mate Playadito 500 g"
        subtitle="500 g"
        footer={<p className="text-xs text-fg-muted">Mismo precio en los 2 súpers</p>}
      >
        <ComparisonOptionRow leading={<Logo>COT</Logo>} value="$4.200" caption="$8.400 x kg" href="#" />
        <ComparisonOptionRow leading={<Logo>DIA</Logo>} value="$4.200" caption="$8.400 x kg" href="#" />
      </ComparisonCard>
    </div>
  ),
}

export const EnGrilla: Story = {
  name: 'En grilla: por qué el alto de fila es uniforme',
  render: () => (
    <AutoGrid minItemWidth={340}>
      {[
        { name: 'Café instantáneo La Virginia clásico 170 g', tags: ['2x1 los martes'], caption: '$18.588 x kg' },
        { name: 'Arroz largo fino Gallo 1 kg', tags: [], caption: '' },
        { name: 'Aceite de girasol Natura 1,5 L', tags: ['Banco Galicia 20%', 'Ahora 12'], caption: '$2.135 x L' },
      ].map((item) => (
        <ComparisonCard
          key={item.name}
          media={<Media />}
          title={item.name}
          subtitle="1 u"
          badge={<Badge intent="success" size="xs" shape="rounded" bordered>−12%</Badge>}
          rowMinHeight={COMPARISON_ROW_MIN_HEIGHT.comfortable}
        >
          <ComparisonOptionRow
            leading={<Logo>COT</Logo>}
            state="best"
            bestLabel="MÁS BARATO"
            value="$3.160"
            caption={item.caption}
            tags={item.tags}
            href="#"
          />
          <ComparisonOptionRow leading={<Logo>DIA</Logo>} value="$3.850" caption={item.caption} href="#" />
        </ComparisonCard>
      ))}
    </AutoGrid>
  ),
}

export const Cargando: Story = {
  render: () => (
    <AutoGrid minItemWidth={340}>
      <ComparisonCardSkeletons count={3} optionsCount={2} />
    </AutoGrid>
  ),
}
