import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { Card } from './card/Card'
import { Text } from './text/Text'
import { ApiPageContainer, EntityCardsList, EntityDetails, NewLink } from './apiList.layout'

interface Entity {
  id: number
  name: string
}

const entities: Entity[] = [
  { id: 1, name: 'First entity' },
  { id: 2, name: 'Second entity' },
  { id: 3, name: 'Third entity' },
]

/*
 * `component` apunta a `EntityCardsList`: es la única pieza del layout con props
 * propias — el resto (`ApiPageContainer`, `EntityDetails`, `NewLink`) son
 * contenedores que solo reciben `className` y children.
 */
const meta = {
  title: 'Commons/ApiList',
  component: EntityCardsList,
  args: { items: entities, itemSpacing: 'sm', loading: false, paginated: false, emptyMessage: 'No hay elementos en la lista' },
  argTypes: {
    itemSpacing: {
      control: 'inline-radio',
      options: ['none', 'xxs', 'xs', 'sm', 'md', 'lg', 'xlg'],
      description: 'Separación entre tarjetas.',
    },
    loading: { control: 'boolean', description: 'Reemplaza la lista por su esqueleto.' },
    paginated: { control: 'boolean', description: 'Agrega la barra de paginación al pie.' },
    emptyMessage: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof EntityCardsList<Entity>>

export default meta
type Story = StoryObj<typeof meta>

/** La story manipulable: las props de la lista salen del panel. */
export const Default: Story = {
  render: (args) => (
    <ApiPageContainer>
      <EntityCardsList
        {...args}
        render={(entity) => (
          <Card>
            <Text>{entity.name}</Text>
          </Card>
        )}
      />
      <EntityDetails>
        <Text>Select an entity to see its details.</Text>
      </EntityDetails>
      <NewLink to="/new">
        <Text>+ New entity</Text>
      </NewLink>
    </ApiPageContainer>
  ),
}

/** Lista vacía: `emptyMessage` ocupa el lugar de las tarjetas. */
export const Empty: Story = {
  args: { items: [] },
  render: (args) => (
    <ApiPageContainer>
      <EntityCardsList<Entity> {...args} render={(entity) => <Text>{entity.name}</Text>} />
      <EntityDetails>
        <Text>No entity selected.</Text>
      </EntityDetails>
      <NewLink to="/new">
        <Text>+ New entity</Text>
      </NewLink>
    </ApiPageContainer>
  ),
}
