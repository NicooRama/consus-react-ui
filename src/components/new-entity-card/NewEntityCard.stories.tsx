import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { AutoGrid } from '../auto-grid/AutoGrid'
import { Card, CardSection } from '../card/Card'
import { Heading } from '../heading/Heading'
import { Text } from '../text/Text'
import { NewEntityCard } from './NewEntityCard'

const meta: Meta<typeof NewEntityCard> = {
  title: 'Patrones/NewEntityCard',
  component: NewEntityCard,
  args: { title: 'Crear lista de productos', to: '/listas/nueva' },
  argTypes: {
    layout: { control: 'inline-radio', options: ['grid', 'row'] },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'El atajo para crear algo, con la forma de un lugar más de la grilla. Va al final del listado: el momento en que alguien quiere crear otra es justo después de mirar las que ya tiene, y ahí es donde está el ojo.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="max-w-[300px]">
      <NewEntityCard {...args} />
    </div>
  ),
}

export const ConDescripcion: Story = {
  render: (args) => (
    <div className="max-w-[300px]">
      <NewEntityCard {...args} description="Elegí productos y compará precios entre súpers" />
    </div>
  ),
}

export const EnFila: Story = {
  render: (args) => (
    <div className="max-w-[560px]">
      <NewEntityCard {...args} layout="row" description="Elegí productos y compará precios" />
    </div>
  ),
}

const ListaFalsa = ({ name }: { name: string }) => (
  <Card as="article" padding="none" clip radius="xl">
    <CardSection className="flex flex-col gap-xxs">
      <Heading level={3} size="md" weight="bold">
        {name}
      </Heading>
      <Text size="xs" color="muted">
        12 productos · 27 unidades
      </Text>
    </CardSection>
    <CardSection tone="sunken" divider="top" padding="sm" pushToEnd>
      <Text size="xxs" color="subtle">
        Actualizada hace 2 días
      </Text>
    </CardSection>
  </Card>
)

export const AlFinalDeLaGrilla: Story = {
  name: 'Al final de la grilla',
  parameters: {
    docs: {
      description: {
        story:
          'El borde punteado dice "acá podría haber una más" sin competir por atención con las que ya existen. Con el mismo borde sólido de una tarjeta real, a la vista es una tarjeta más y hay que leerla para descubrir que no lo es.',
      },
    },
  },
  render: () => (
    <AutoGrid minItemWidth={240}>
      <ListaFalsa name="Compra del súper" />
      <ListaFalsa name="Limpieza" />
      <NewEntityCard
        title="Crear lista de productos"
        description="Elegí productos y compará precios entre súpers"
        to="/listas/nueva"
      />
    </AutoGrid>
  ),
}

export const ComoBoton: Story = {
  name: 'Como botón (sin router)',
  render: () => (
    <div className="max-w-[300px]">
      <NewEntityCard title="Agregar productos" to={undefined} onClick={() => {}} />
    </div>
  ),
}
