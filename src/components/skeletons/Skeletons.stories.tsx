import type { Meta, StoryObj } from '@storybook/react-vite'

import { SkeletonButton } from './skeleton-button/SkeletonButton'
import { SkeletonButtonList } from './skeleton-button-list/SkeletonButtonList'
import { SkeletonCard } from './skeleton-card/SkeletonCard'
import { SkeletonCircleImage } from './skeleton-circle-image/SkeletonCircleImage'
import { SkeletonInputWithLabel } from './skeleton-input/SkeletonInput'
import { SkeletonText } from './skeleton-text/SkeletonText'
import { SkeletonPagination } from './skeleton-pagination/SkeletonPagination'
import { SkeletonRadioButtonGroup } from './skeleton-radio-button-group/SkeletonRadioButtonGroup'
import { SkeletonList } from './skeleton-list/SkeletonList'

/*
 * El archivo cubre nueve componentes, así que `component` apunta al más chico —
 * `SkeletonText`, el que compone a casi todos los demás — y las stories que
 * manipulan otro declaran sus `argTypes` a mano.
 */
const meta = {
  title: 'Feedback/Skeletons',
  component: SkeletonText,
  args: { width: '60%', size: 'lg' },
  argTypes: {
    width: { control: 'text', description: 'Ancho del bloque. Acepta cualquier longitud CSS o un número de px.' },
    size: {
      control: 'inline-radio',
      options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xlg'],
      description: 'Alto del bloque: sigue la escala fluida del texto que simula.',
    },
  },
} satisfies Meta<typeof SkeletonText>

export default meta
type Story = StoryObj<typeof meta>

/** El bloque de texto suelto, manipulable desde el panel. */
export const Texto: Story = {
  render: (args) => <SkeletonText {...args} />,
}

/** Todos los esqueletos juntos, con medidas fijas para poder compararlos. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
      <SkeletonText width="60%" size="lg" />
      <SkeletonButton width="180px" />
      <SkeletonButtonList quantity={3} width="120px" />
      <SkeletonCircleImage size={48} />
      <SkeletonInputWithLabel labelWidth="40%" />
      <SkeletonCard height="120px" />
      <SkeletonRadioButtonGroup quantity={4} />
      <SkeletonPagination />
    </div>
  ),
}

/**
 * La lista completa. Sus `argTypes` van a mano: `component` del meta apunta a
 * `SkeletonText`, así que acá no hay nada que inferir desde los tipos.
 */
export const List: StoryObj<typeof SkeletonList> = {
  args: { cardQuantity: 4, cardWidth: '80px', showInput: true, showPagination: true },
  argTypes: {
    cardQuantity: { control: { type: 'range', min: 1, max: 12, step: 1 } },
    cardWidth: { control: 'text' },
    showInput: { control: 'boolean', description: 'Agrega el buscador arriba de la lista.' },
    showPagination: { control: 'boolean' },
  },
  parameters: { controls: { include: ['cardQuantity', 'cardWidth', 'showInput', 'showPagination'] } },
  render: (args) => <SkeletonList {...args} />,
}
