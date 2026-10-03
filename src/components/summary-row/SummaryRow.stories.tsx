import type { Meta, StoryObj } from '@storybook/react-vite'

import { LineItem, SummaryRow } from './SummaryRow'
import { Card } from '../card/Card'

const meta: Meta<typeof SummaryRow> = {
  title: 'Patrones/SummaryRow',
  component: SummaryRow,
  args: { label: 'Subtotal', value: '$36.195' },
  parameters: {
    docs: {
      description: {
        component:
          'Líneas de un resumen de compra: `LineItem` por producto y `SummaryRow` para el desglose y el total.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Resumen: Story = {
  render: () => (
    <Card className="flex max-w-[360px] flex-col gap-md">
      <LineItem quantity={5} name="Agua mineral sin gas Villa del Sur 600 ml" amount="$5.533,60" />
      <LineItem quantity={1} name="Leche UAT Zero lactosa La Serenísima 1L" amount="$3.119" />
      <div className="flex flex-col gap-xs border-t border-line-muted pt-md">
        <SummaryRow label="Subtotal" value="$36.195" />
        <SummaryRow label="Descuentos" value="−$7.734,65" tone="success" />
        <SummaryRow label="Envío" value="Elegí franja" tone="muted" />
      </div>
      <SummaryRow label="Total" value="$28.460,70" total />
    </Card>
  ),
}
