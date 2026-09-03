import type { Meta, StoryObj } from '@storybook/react-vite'

import { Badge } from '../badge/Badge'
import { Button } from '../button/Button'
import { Heading } from '../heading/Heading'
import { Stat } from '../stat/Stat'
import { Text } from '../text/Text'
import { Card, CardSection } from './Card'

const meta: Meta<typeof Card> = {
  title: 'Layout/Card',
  component: Card,
  args: {
    elevation: 1,
    padding: 'md',
    direction: 'column',
    radius: 'md',
    clip: false,
    interactive: false,
    container: false,
  },
  argTypes: {
    elevation: { control: 'inline-radio', options: [0, 1, 2, 3] },
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    radius: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    clip: { control: 'boolean' },
    interactive: { control: 'boolean' },
    container: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'La superficie de contenido del sistema. Desde v5.1 es `flex` en columna y sin alto forzado: era `inline-block` con `height: fit-content`, y prácticamente todos los call-sites empezaban con `className="flex …"` o `"h-full w-full"` para deshacerlo.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/** Todas las props del panel aplican acá. El resto son muestrarios fijos. */
export const Default: Story = {
  render: (args) => (
    <Card {...args} className="gap-sm">
      <Heading level={3}>Card title</Heading>
      <Text color="fade">Some supporting copy inside the card.</Text>
      <Button className="self-start">Action</Button>
    </Card>
  ),
}

export const Paddings: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-md">
      {(['none', 'sm', 'md', 'lg', 'xlg'] as const).map((padding) => (
        <Card key={padding} padding={padding} className="w-[150px]">
          <Text size="xs" color="subtle">
            padding=&quot;{padding}&quot;
          </Text>
        </Card>
      ))}
    </div>
  ),
}

export const Elevaciones: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-lg">
      {([0, 1, 2, 3] as const).map((elevation) => (
        <Card key={elevation} elevation={elevation} className="w-[140px]">
          <Text size="xs" color="subtle">
            elevation={elevation}
          </Text>
        </Card>
      ))}
    </div>
  ),
}

export const PorSecciones: Story = {
  name: 'Armada por secciones',
  parameters: {
    docs: {
      description: {
        story:
          'Con `padding="none"` y `clip`, la tarjeta deja de poner espaciado y cada `CardSection` pone el suyo. Es el armado que necesita una tarjeta con franja de imagen arriba y pie con otro fondo abajo: sin `clip`, el fondo de esas secciones pisa la esquina redondeada.',
      },
    },
  },
  render: () => (
    <div className="grid max-w-[560px] grid-cols-2 gap-md">
      {[
        { name: 'Compra del súper', meta: '12 productos · 27 unidades', total: '$48.320' },
        {
          name: 'Una lista con un nombre bastante más largo que el de la vecina',
          meta: '4 productos',
          total: '$12.140',
        },
      ].map((list) => (
        <Card key={list.name} as="article" padding="none" radius="xl" clip interactive>
          <CardSection className="flex flex-col gap-xxs">
            <Heading level={3} size="md" weight="bold" pretty>
              {list.name}
            </Heading>
            <Text size="xs" color="muted">
              {list.meta}
            </Text>
          </CardSection>
          <CardSection tone="sunken" divider="top" padding="sm" pushToEnd spread>
            <Stat label="Última vez" value={list.total} size="sm" />
            <Button variant="outline">Ver</Button>
          </CardSection>
        </Card>
      ))}
    </div>
  ),
}

export const EnFila: Story = {
  render: () => (
    <Card direction="row" padding="none" clip className="max-w-[420px]">
      <div className="flex w-[130px] flex-none items-center justify-center border-r border-line-muted bg-canvas">
        <Text size="xxs" color="subtle">
          portada
        </Text>
      </div>
      <CardSection className="flex flex-1 flex-col gap-xxs">
        <Heading level={3} size="md" weight="bold">
          Vista de lista
        </Heading>
        <Text size="xs" color="muted">
          La misma tarjeta con el reparto horizontal.
        </Text>
      </CardSection>
    </Card>
  ),
}

export const AlturaPareja: Story = {
  name: 'En grilla: alto parejo y pie al fondo',
  parameters: {
    docs: {
      description: {
        story:
          'Sin `height: fit-content` en la base, el `align-items: stretch` de la grilla hace que las tarjetas de una fila midan lo mismo. Eso es lo que le da al `pushToEnd` del pie contra qué empujar: los pies quedan alineados aunque los cuerpos no lo estén.',
      },
    },
  },
  render: () => (
    <div className="grid max-w-[620px] grid-cols-3 gap-md">
      {[
        { t: 'Corto', b: <Badge intent="success">Al día</Badge> },
        {
          t: 'Un título que ocupa bastante más lugar que el de sus vecinas y envuelve',
          b: <Badge intent="warning">Por vencer</Badge>,
        },
        { t: 'Medio largo nomás', b: <Badge intent="danger">Vencido</Badge> },
      ].map((item) => (
        <Card key={item.t} as="article" padding="none" clip>
          <CardSection className="flex flex-col gap-xs">
            <Heading level={3} size="sm" pretty>
              {item.t}
            </Heading>
            {item.b}
          </CardSection>
          <CardSection tone="sunken" divider="top" padding="sm" pushToEnd>
            <Text size="xxs" color="subtle">
              pie alineado
            </Text>
          </CardSection>
        </Card>
      ))}
    </div>
  ),
}
