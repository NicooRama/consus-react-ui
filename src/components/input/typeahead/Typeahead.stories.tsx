import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'

import { Typeahead, type TypeaheadOption } from './Typeahead'
import { TypeaheadMenuWithImages } from './TypeaheadMenuWithImages/TypeaheadMenuWithImages'
import { useDebounce } from '../../../hooks/useDebounce'
import { Icon } from '../../icon/Icon'
import { fontAwesomeToIcon } from '../../icon/icon.utils'
import { faSearch, faTag } from '@fortawesome/free-solid-svg-icons'

const meta = {
  title: 'Input/Typeahead',
  component: Typeahead,
  tags: ['autodocs'],
  args: {
    options: [],
    label: 'Producto',
    placeholder: 'Buscá un producto...',
    helperText: '',
    errorText: '',
    size: 'md',
    disabled: false,
    required: false,
    multiple: false,
    clearButton: false,
    loading: false,
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    errorText: { control: 'text', description: 'Presente = campo inválido (pinta el borde y anuncia el error).' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    multiple: { control: 'boolean', description: 'Varias selecciones como pastillas dentro del campo.' },
    clearButton: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
} satisfies Meta<typeof Typeahead>

export default meta
type Story = StoryObj<typeof meta>

const fruitOptions = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']

const objectOptions = [
  { name: 'Item 1' },
  { name: 'Item 2' },
  { name: 'Item 3' },
  { name: 'Item 4' },
  { name: 'Item 5' },
]

/**
 * La story manipulable. `selected` vive en el estado del demo porque el
 * componente es controlado: si viniera del panel, elegir una opción no haría nada.
 */
export const Primary: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        {...args}
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithTwoInputs: Story = {
  render: () => {
    const [selectedA, setSelectedA] = useState<TypeaheadOption[]>([])
    const [selectedB, setSelectedB] = useState<TypeaheadOption[]>([])
    return (
      <>
        <Typeahead
          options={objectOptions}
          labelKey="name"
          clearButton
          id="typeahead-a"
          selected={selectedA}
          onChange={setSelectedA}
        />
        <Typeahead
          options={objectOptions}
          labelKey="name"
          clearButton
          id="typeahead-b"
          selected={selectedB}
          onChange={setSelectedB}
        />
      </>
    )
  },
}

export const WithObjects: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        options={objectOptions}
        labelKey="name"
        clearButton
        id="typeahead"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const ControlledSort: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        options={[
          { name: 'Frutilla' },
          { name: 'Banana con chocolate' },
          { name: 'Chocolate amargo' },
          { name: 'Chocolate semiamargo' },
          { name: 'Item 4' },
          { name: 'Item 5' },
        ]}
        labelKey="name"
        clearButton
        controlledSort
        id="typeahead"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithLabel: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        placeholder="Pick one"
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const Required: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        required
        placeholder="Pick one"
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithHelperText: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        helperText="Start typing to filter the list"
        placeholder="Pick one"
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithError: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        errorText="You must pick a fruit"
        placeholder="Pick one"
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const Disabled: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        disabled
        placeholder="Pick one"
        options={fruitOptions}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithLeftIcon: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Search fruit"
        placeholder="Pick one"
        options={fruitOptions}
        leftIcon={<Icon icon={fontAwesomeToIcon(faSearch)} intent="neutral" />}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const WithRightIcon: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Tag"
        placeholder="Pick one"
        options={fruitOptions}
        rightIcon={<Icon icon={fontAwesomeToIcon(faTag)} intent="neutral" />}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const SizeSmall: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Small"
        size="sm"
        options={fruitOptions}
        placeholder="sm"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const SizeMedium: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Medium"
        size="md"
        options={fruitOptions}
        placeholder="md"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const SizeLarge: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Large"
        size="lg"
        options={fruitOptions}
        placeholder="lg"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

export const FullChrome: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        required
        helperText='Try typing "ap"'
        placeholder="Pick one"
        options={fruitOptions}
        leftIcon={<Icon icon={fontAwesomeToIcon(faSearch)} intent="neutral" />}
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}

const imageOptions = [
  { id: 'apple', name: 'Apple', image: 'https://picsum.photos/seed/apple/125' },
  { id: 'banana', name: 'Banana', image: 'https://picsum.photos/seed/banana/125' },
  { id: 'cherry', name: 'Cherry', image: 'https://picsum.photos/seed/cherry/125' },
  { id: 'date', name: 'Date', image: 'https://picsum.photos/seed/date/125' },
  { id: 'elderberry', name: 'Elderberry', image: 'https://picsum.photos/seed/elderberry/125' },
]

export const WithImageMenu: Story = {
  render: () => {
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    return (
      <Typeahead
        label="Fruit"
        placeholder="Pick one"
        labelKey="name"
        minLength={0}
        options={imageOptions}
        selected={selected}
        onChange={setSelected}
        renderMenu={(results, menuProps) => (
          <TypeaheadMenuWithImages
            {...menuProps}
            results={results as typeof imageOptions}
            idProp="id"
            imageProp="image"
            textProp="name"
          />
        )}
      />
    )
  },
}

export const Async: Story = {
  render: () => {
    const [options, setOptions] = useState<string[]>([])
    const [itemsInPage, setItemsInPage] = useState<string[]>([])
    const [selected, setSelected] = useState<TypeaheadOption[]>([])
    const [name, setName] = useState('')
    const [debounceName] = useDebounce<string>(name, 300)
    const [pageNumber, setPageNumber] = useState(0)
    const [loading, setLoading] = useState(false)
    const totalPages = 3

    const changePage = (page: number) => {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        const updatedItems: string[] = []
        for (let i = 0; i < 5; i++) {
          updatedItems.push(`Item ${i + 1 + (page - 1) * 5}`)
        }
        setItemsInPage(updatedItems)
        setPageNumber(page + 1)
      }, 1000)
    }

    useEffect(() => {
      if (debounceName === '') return
      if (pageNumber === 0) {
        changePage(1)
      }
    }, [debounceName])

    useEffect(() => {
      setOptions((prev) => [...prev, ...itemsInPage])
    }, [itemsInPage])

    const handlePagination = () => {
      if (pageNumber < totalPages) {
        changePage(pageNumber + 1)
      }
    }

    const handleInputChange = (q: string) => {
      setName(q)
    }

    return (
      <Typeahead
        id="typeahead"
        emptyLabel="No hay opciones"
        paginationText="Mostrar mas resultados"
        promptText="Escribí para buscar..."
        searchText="Buscando..."
        placeholder="Placeholder"
        onInputChange={handleInputChange}
        resultsPerPage={5}
        onPaginate={handlePagination}
        loading={loading}
        options={options}
        controlledSort={false}
        type="async"
        selected={selected}
        onChange={setSelected}
      />
    )
  },
}
