import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Field } from './Field'
import { Input } from '../input/Input'
import { Select } from '../select/Select'
import { Textarea } from '../textarea/Textarea'

const meta = {
  title: 'Formularios/Field',
  component: Field,
  args: {
    label: 'Umbral de alerta',
    helperText: 'Te avisamos cuando la baja supere este valor.',
    errorText: '',
    required: false,
    disabled: false,
    hideLabel: false,
    children: () => null,
  },
  argTypes: {
    label: { control: 'text' },
    helperText: { control: 'text' },
    errorText: {
      control: 'text',
      description: 'Escribí algo acá: REEMPLAZA a la ayuda en vez de sumarse debajo.',
    },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    hideLabel: { control: 'boolean' },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'El andamiaje de un campo: label, ayuda, error y el ARIA que los une. El error reemplaza a la ayuda porque ocupan el mismo nodo — si se sumara debajo, el formulario saltaría al validar, justo cuando se está mirando el campo que falló. Y el nodo del mensaje existe SIEMPRE aunque esté vacío: varios lectores no anuncian una región aria-live que se monta junto con su contenido, y montarla recién con el error es la razón por la que «el error no se lee» en tantos formularios.',
      },
    },
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

/** Con un control cualquiera: acá un input con sufijo. */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState('12')
    return (
      <div className="max-w-[320px]">
        <Field {...args}>
          {(field) => (
            <span className="flex h-[42px] items-center gap-sm rounded-md border border-line bg-surface px-3">
              <input
                {...field}
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                className="h-full min-w-0 flex-1 border-none bg-transparent text-sm tabular-nums text-fg outline-none"
              />
              <span className="text-xs font-semibold text-fg-subtle">% de baja</span>
            </span>
          )}
        </Field>
      </div>
    )
  },
}

/**
 * Los tres controles del diseño sobre el mismo andamiaje.
 *
 * `Input` y `Textarea` ya lo traen adentro; `Select` no tiene label propio, así
 * que se envuelve — y por eso acepta `aria-describedby`.
 */
export const InputTextareaSelect: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [sucursal, setSucursal] = useState<string | null>('Rosario — Centro')
    const [nota, setNota] = useState('Compro para tres sucursales del centro.')

    return (
      <div className="grid max-w-[720px] gap-lg md:grid-cols-2">
        <Input
          label="Email"
          type="email"
          defaultValue="martina@consus.ar"
          helperText="Te avisamos cuando baje un precio de tu canasta."
        />

        <Input
          label="Cupón"
          defaultValue="AHORRO-"
          errorText="El cupón está incompleto."
        />

        <Field label="Sucursal de referencia" helperText="Define qué lista de precios se compara.">
          {(field) => (
            <Select
              id={field.id}
              aria-describedby={field['aria-describedby']}
              aria-labelledby={field.id + '-label'}
              aria-label="Sucursal de referencia"
              items={['Rosario — Centro', 'CABA — Palermo', 'Córdoba — Nueva Córdoba']}
              selected={sucursal}
              onChange={setSucursal}
            />
          )}
        </Field>

        <Textarea
          label="Nota interna"
          maxLength={140}
          value={nota}
          onChange={setNota}
          helperText="Solo la ve tu equipo."
        />

        <Input label="Plan" defaultValue="Equipo · facturación anual" disabled helperText="Lo cambia el administrador." />
      </div>
    )
  },
}
