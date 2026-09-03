import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { RichInput } from './RichInput'

const meta = {
  title: 'Inputs/RichInput',
  component: RichInput,
  args: { onChange: () => {}, placeholder: 'Escribí algo…', initialValue: '' },
  argTypes: {
    placeholder: { control: 'text' },
    initialValue: { control: 'text', description: 'HTML inicial. Solo se lee al montar.' },
    containerClassName: { control: 'text' },
  },
} satisfies Meta<typeof RichInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [html, setHtml] = useState('')
    return (
      <div style={{ maxWidth: 640 }}>
        <RichInput {...args} onChange={setHtml} />
        <pre style={{ marginTop: 16, fontSize: 12, whiteSpace: 'pre-wrap' }}>{html}</pre>
      </div>
    )
  },
}

export const WithInitialValue: Story = {
  render: () => {
    const [html, setHtml] = useState('')
    return (
      <div style={{ maxWidth: 640 }}>
        <RichInput
          onChange={setHtml}
          initialValue="<h2>Título</h2><p>Un párrafo con <strong>negrita</strong> y <em>cursiva</em>.</p><ul><li>Uno</li><li>Dos</li></ul>"
        />
        <pre style={{ marginTop: 16, fontSize: 12, whiteSpace: 'pre-wrap' }}>{html}</pre>
      </div>
    )
  },
}
