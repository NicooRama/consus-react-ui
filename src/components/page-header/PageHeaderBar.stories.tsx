import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { AutoGrid } from '../auto-grid/AutoGrid'
import { Button } from '../button/Button'
import { Badge } from '../badge/Badge'
import { ComparisonCard } from '../comparison-card/ComparisonCard'
import {
  COMPARISON_ROW_MIN_HEIGHT,
  ComparisonOptionRow,
} from '../comparison-card/ComparisonOptionRow'
import { LabeledControl } from '../labeled-control/LabeledControl'
import { PageContainer } from '../page-container/PageContainer'
import { SearchField } from '../search-field/SearchField'
import { SegmentedControl } from '../segmented-control/SegmentedControl'
import { Stat } from '../stat/Stat'
import { StickyActionBar } from '../sticky-action-bar/StickyActionBar'
import { ChipGroup, ToggleChip } from '../toggle-chip/ToggleChip'
import { PageHeaderBar, PageHeaderRow, PageHeaderTitle } from './PageHeaderBar'

const meta: Meta<typeof PageHeaderBar> = {
  title: 'Patrones/PageHeaderBar',
  component: PageHeaderBar,
  args: { sticky: 'desktop', bleed: false },
  argTypes: {
    sticky: {
      control: 'inline-radio',
      options: ['desktop', 'always', 'never'],
      description: 'Dónde la barra queda pegada al hacer scroll.',
    },
    bleed: { control: 'boolean', description: 'Contenido a sangre, sin el padding interno.' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'La barra de encabezado de una pagina. Llega a los bordes del area de contenido cancelando `--consus-page-gutter` y reponiendolo adentro, asi su texto queda alineado con el del contenido que scrollea por debajo.',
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

const SHOPS = [
  { id: 'coto', name: 'Coto' },
  { id: 'dia', name: 'Dia' },
  { id: 'jumbo', name: 'Jumbo' },
  { id: 'carrefour', name: 'Carrefour' },
]

const PRODUCTS = [
  { name: 'Cafe instantaneo La Virginia clasico 170 g', best: '$3.160', other: '$3.850', unit: '$18.588 x kg' },
  { name: 'Arroz largo fino Gallo 1 kg', best: '$1.890', other: '$2.050', unit: '$1.890 x kg' },
  { name: 'Aceite de girasol Natura 1,5 L', best: '$3.202', other: '$3.940', unit: '$2.135 x L' },
  { name: 'Fideos tirabuzon Matarazzo 500 g', best: '$1.240', other: '$1.310', unit: '$2.480 x kg' },
  { name: 'Leche entera La Serenisima 1 L', best: '$1.450', other: '$1.450', unit: '$1.450 x L' },
  { name: 'Yerba mate Playadito 500 g', best: '$4.200', other: '$4.780', unit: '$8.400 x kg' },
]

/** Un comparador entero, armado solo con patrones de la libreria. */
const ComparadorDemo = () => {
  const [search, setSearch] = useState('')
  const [density, setDensity] = useState<'compact' | 'expanded'>('compact')
  const [selected, setSelected] = useState<string[]>(['coto', 'dia'])

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const isCompact = density === 'compact'

  return (
    <PageContainer rhythm="none" className="min-h-[720px] bg-canvas">
      <PageHeaderBar>
        <PageHeaderRow align="end">
          <PageHeaderTitle
            title="Comparador de precios de supermercados"
            subtitle={PRODUCTS.length + ' productos - comparando ' + selected.length + ' supers'}
          />
          <SearchField
            value={search}
            onChange={setSearch}
            onSubmit={() => {}}
            placeholder="Buscar producto..."
          />
        </PageHeaderRow>

        <PageHeaderRow>
          <LabeledControl label="Comparar">
            <ChipGroup label="Tiendas a comparar">
              {SHOPS.map((shop) => (
                <ToggleChip
                  key={shop.id}
                  label={shop.name}
                  emphasis="brand"
                  dimWhenUnselected
                  selected={selected.includes(shop.id)}
                  leading={<Logo>{shop.id.slice(0, 3).toUpperCase()}</Logo>}
                  onClick={() => toggle(shop.id)}
                />
              ))}
            </ChipGroup>
          </LabeledControl>

          <LabeledControl label="Vista">
            <SegmentedControl
              label="Densidad de la vista"
              value={density}
              onChange={setDensity}
              options={[
                { value: 'compact', label: 'Compacta' },
                { value: 'expanded', label: 'Detallada' },
              ]}
            />
          </LabeledControl>
        </PageHeaderRow>
      </PageHeaderBar>

      <div className="pt-lg">
        <AutoGrid minItemWidth={340}>
          {PRODUCTS.map((product, index) => (
            <ComparisonCard
              key={product.name}
              media={<Media />}
              title={product.name}
              subtitle="1 u"
              badge={product.best === product.other ? undefined : <Badge intent="success" size="xs" shape="rounded" bordered>-{10 + index}%</Badge>}
              rowMinHeight={
                isCompact
                  ? COMPARISON_ROW_MIN_HEIGHT.compact
                  : COMPARISON_ROW_MIN_HEIGHT.comfortable
              }
              footer={
                isCompact ? undefined : (
                  <p className="text-xs text-pretty text-fg-muted">
                    {product.best === product.other
                      ? 'Mismo precio en los ' + selected.length + ' supers'
                      : 'Comprandolo en Coto ahorras $690'}
                  </p>
                )
              }
            >
              {selected.map((id, position) => (
                <ComparisonOptionRow
                  key={id}
                  leading={<Logo>{id.slice(0, 3).toUpperCase()}</Logo>}
                  state={position === 0 && product.best !== product.other ? 'best' : 'default'}
                  bestLabel="MAS BARATO"
                  value={position === 0 ? product.best : product.other}
                  caption={product.unit}
                  tags={!isCompact && position === 0 ? ['2x1 los martes', 'Banco Nacion 25%'] : []}
                  href="#"
                />
              ))}
            </ComparisonCard>
          ))}
        </AutoGrid>
      </div>

      <StickyActionBar>
        <Stat label="3 productos" value="$11.480" hint="Precio mas bajo de cada uno" size="sm" />
        <div className="flex items-center gap-sm">
          <Button variant="outline" intent="neutral">
            Vaciar
          </Button>
          <Button>Crear lista de compras</Button>
        </div>
      </StickyActionBar>
    </PageContainer>
  )
}

export const PantallaCompleta: Story = {
  name: 'Pantalla completa (comparador)',
  render: () => <ComparadorDemo />,
}

/** Las props de la barra (`sticky`, `bleed`) se manejan desde el panel. */
export const SoloElEncabezado: Story = {
  render: (args) => (
    <PageContainer rhythm="none">
      <PageHeaderBar {...args}>
        <PageHeaderRow align="end">
          <PageHeaderTitle
            eyebrow={<p className="text-xs text-fg-subtle">Mi despensa</p>}
            title="Stock"
            subtitle="42 productos - 11 por reponer"
          />
          <SearchField value="" onChange={() => {}} placeholder="Buscar en mi stock..." />
        </PageHeaderRow>
        <PageHeaderRow>
          <LabeledControl label="Vista">
            <SegmentedControl
              label="Como se ven los productos"
              value="grid"
              onChange={() => {}}
              options={[
                { value: 'grid', label: 'Grilla' },
                { value: 'list', label: 'Lista' },
              ]}
            />
          </LabeledControl>
          <LabeledControl label="Orden">
            <SegmentedControl
              label="Como se ordenan los productos"
              value="stock"
              onChange={() => {}}
              options={[
                { value: 'stock', label: 'Estado' },
                { value: 'alpha', label: 'A-Z' },
                { value: 'manual', label: 'Mi orden' },
              ]}
            />
          </LabeledControl>
        </PageHeaderRow>
      </PageHeaderBar>
    </PageContainer>
  ),
}
