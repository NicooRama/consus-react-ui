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

const meta = {
  title: 'Commons/ApiList',
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ApiPageContainer>
      <EntityCardsList
        items={entities}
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

export const Empty: Story = {
  render: () => (
    <ApiPageContainer>
      <EntityCardsList<Entity> items={[]} render={(entity) => <Text>{entity.name}</Text>} />
      <EntityDetails>
        <Text>No entity selected.</Text>
      </EntityDetails>
      <NewLink to="/new">
        <Text>+ New entity</Text>
      </NewLink>
    </ApiPageContainer>
  ),
}
