import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DateTile, DateTileGroup } from './DateTile'
import { SlotTile } from '../slot-tile/SlotTile'
import { AutoGrid } from '../auto-grid/AutoGrid'

const meta: Meta<typeof DateTile> = {
  title: 'Patrones/DateTile',
  component: DateTile,
  args: { weekday: 'Lun', day: 5, month: 'oct' },
  parameters: {
    docs: {
      description: {
        component: 'Un día para elegir entre pocos días seguidos. Suele ir encima de una grilla de `SlotTile`.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Elegido: Story = { args: { selected: true } }

const DAYS: [string, number][] = [['Lun', 5], ['Mar', 6], ['Mié', 7], ['Jue', 8], ['Vie', 9]]
const SLOTS: [string, string | null][] = [
  ['07:00 a 11:00', 'Envío gratis'],
  ['11:00 a 15:00', '$3.990'],
  ['15:00 a 18:00', null],
  ['18:00 a 21:00', '$2.990'],
]

export const DiaYFranja: Story = {
  render: function DiaYFranja() {
    const [day, setDay] = useState(0)
    const [slot, setSlot] = useState<number | null>(null)
    return (
      <div className="flex flex-col gap-md">
        <DateTileGroup label="Día">
          {DAYS.map(([weekday, number], i) => (
            <DateTile
              key={number}
              weekday={weekday}
              day={number}
              month="oct"
              selected={day === i}
              onClick={() => {
                setDay(i)
                setSlot(null)
              }}
            />
          ))}
        </DateTileGroup>
        <AutoGrid minItemWidth={150} gap="xs">
          {SLOTS.map(([label, price], i) => (
            <SlotTile
              key={label}
              label={label}
              caption={price ?? 'Sin cupo'}
              disabled={!price}
              captionTone={price === 'Envío gratis' ? 'success' : 'muted'}
              selected={slot === i}
              onClick={() => setSlot(i)}
            />
          ))}
        </AutoGrid>
      </div>
    )
  },
}
