import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DraggableCard } from './draggable-card/DraggableCard'
import { DroppablePanel } from './droppable-panel/DroppablePanel'

const meta = {
  title: 'Draggable/DragAndDrop',
  component: DraggableCard,
  args: { dragId: 'task-1', children: 'Task 1' },
  argTypes: {
    dragId: {
      control: 'text',
      description: 'Lo que viaja en el dataTransfer y recibe el onDrop del panel.',
    },
    children: { control: 'text' },
  },
} satisfies Meta<typeof DraggableCard>

export default meta
type Story = StoryObj<typeof meta>

interface Task {
  id: string
  label: string
}

const initialTasks: Task[] = [
  { id: 'task-1', label: 'Task 1' },
  { id: 'task-2', label: 'Task 2' },
  { id: 'task-3', label: 'Task 3' },
]

function DragAndDropDemo() {
  const [todo, setTodo] = useState<Task[]>(initialTasks)
  const [done, setDone] = useState<Task[]>([])

  const move = (id: string, toDone: boolean) => {
    const from = toDone ? todo : done
    const setFrom = toDone ? setTodo : setDone
    const setTo = toDone ? setDone : setTodo
    const item = from.find((t) => t.id === id)
    if (!item) return
    setFrom(from.filter((t) => t.id !== id))
    setTo((prev) => [...prev, item])
  }

  const renderColumn = (title: string, tasks: Task[], toDone: boolean) => (
    <DroppablePanel
      onDrop={(_event, id) => move(id, toDone)}
      style={{
        flex: 1,
        minHeight: 200,
        padding: 16,
        border: '1px dashed #ccc',
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <strong>{title}</strong>
      {tasks.map((task) => (
        <DraggableCard key={task.id} dragId={task.id}>
          {task.label}
        </DraggableCard>
      ))}
    </DroppablePanel>
  )

  return (
    <div style={{ display: 'flex', gap: 16, width: 480 }}>
      {renderColumn('To do', todo, true)}
      {renderColumn('Done', done, false)}
    </div>
  )
}

/**
 * El tablero completo. Las dos columnas y el movimiento entre ellas son parte
 * del demo, así que no dependen del panel de controles.
 */
export const Default: Story = {
  render: () => <DragAndDropDemo />,
}

/**
 * La tarjeta sola, para manipular sus props. Arrastrala sobre cualquiera de los
 * paneles de la story anterior para ver qué `dragId` llega.
 */
export const TarjetaSuelta: Story = {
  render: (args) => (
    <DroppablePanel
      onDrop={(_event, id) => window.alert(`onDrop recibió: ${id}`)}
      style={{ minHeight: 120, padding: 16, border: '1px dashed #ccc', borderRadius: 8 }}
    >
      <DraggableCard {...args} />
    </DroppablePanel>
  ),
}
