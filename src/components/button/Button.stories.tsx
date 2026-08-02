import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button, type ButtonIntent, type ButtonVariantModern } from './Button'

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: { children: 'Click me' },
  argTypes: {
    intent: {
      control: 'inline-radio',
      options: ['brand', 'neutral', 'danger', 'success', 'warning', 'info'],
    },
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'ghost', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

const INTENTS: ButtonIntent[] = ['brand', 'neutral', 'danger', 'success', 'warning', 'info']
const VARIANTS: ButtonVariantModern[] = ['solid', 'outline', 'ghost', 'link']

export const Playground: Story = {}

/** La matriz completa. Es lo que hay que mirar al tocar un token de intent. */
export const Matriz: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      {VARIANTS.map((variant) => (
        <div key={variant}>
          <p style={{ margin: '0 0 8px', fontSize: 12, opacity: 0.6 }}>{variant}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {INTENTS.map((intent) => (
              <Button key={intent} intent={intent} variant={variant}>
                {intent}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button>Default</Button>
      <Button pressed>Pressed</Button>
      <Button loading>Loading</Button>
      <Button disabled>Disabled</Button>
      {/*
       * `aria-disabled` en vez de `disabled`: el botón sigue siendo enfocable,
       * así que un tooltip puede explicar por qué no se puede usar.
       */}
      <Button aria-disabled>aria-disabled (enfocable)</Button>
    </div>
  ),
}

/** Los tres tamaños comparten token de altura con `Input`, así que se alinean. */
export const Tamanos: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

export const ConIconos: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button iconStart={<span>+</span>}>Agregar</Button>
      <Button iconEnd={<span>→</span>} variant="outline">
        Siguiente
      </Button>
      <Button iconOnly aria-label="Cerrar" variant="ghost" intent="neutral">
        ×
      </Button>
    </div>
  ),
}

/** Las props de v4 siguen funcionando y se mapean solas. */
export const CompatibilidadV4: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="primary">primary → solid</Button>
      <Button variant="secondary">secondary → outline</Button>
      <Button variant="tertiary">tertiary → ghost</Button>
      <Button intent="danger">error.normal → danger</Button>
      <Button intent="success">success.normal → success</Button>
    </div>
  ),
}
