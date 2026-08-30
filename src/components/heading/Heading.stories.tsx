import type { Meta, StoryObj } from '@storybook/react-vite'

import { Heading } from './Heading'

const meta: Meta<typeof Heading> = {
  title: 'Typography/Heading',
  component: Heading,
  args: { children: 'Comparador de precios de supermercados' },
  argTypes: {
    level: { control: 'inline-radio', options: [1, 2, 3, 4, 5, 6] },
    size: { control: 'select', options: [undefined, 'xs', 'sm', 'md', 'lg', 'xlg', 'xxlg'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'El NIVEL es estructura y el TAMAÑO es una decisión visual. Separarlos es todo el punto: en cualquier pantalla hay un h1 que tiene que verse chico porque comparte renglón con la búsqueda, y un h3 de tarjeta que tiene que verse grande porque es lo único que hay ahí.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Niveles: Story = {
  name: 'Tamaño por defecto de cada nivel',
  render: () => (
    <div className="flex flex-col gap-sm">
      {([1, 2, 3, 4, 5, 6] as const).map((level) => (
        <Heading key={level} level={level}>
          Heading level {level}
        </Heading>
      ))}
    </div>
  ),
}

export const NivelYTamanoSeparados: Story = {
  name: 'El nivel no decide el tamaño',
  render: () => (
    <div className="flex flex-col gap-md">
      <Heading level={1} size="lg">
        h1 en tamaño lg — el encabezado de una página con barra de filtros
      </Heading>
      <Heading level={3} size="xlg">
        h3 en tamaño xlg — el título de una tarjeta de detalle
      </Heading>
    </div>
  ),
}

export const ConRecorte: Story = {
  name: 'Hereda todo lo de Text',
  render: () => (
    <div className="w-[300px]">
      <Heading level={3} size="sm" lines={2} pretty>
        Café instantáneo La Virginia clásico 170 g, con un nombre lo bastante largo como para
        necesitar recorte
      </Heading>
    </div>
  ),
}
