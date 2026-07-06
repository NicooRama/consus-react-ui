import { useEffect, useState, type ChangeEvent } from 'react'
import styled from 'styled-components'
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons'

import { Input, type InputProps } from '../Input'
import { Icon } from '../../icon/Icon'
import { fontAwesomeToIcon } from '../../icon/icon.utils'

const SearchIcon = styled(Icon).attrs({
  icon: fontAwesomeToIcon(faSearch),
  color: 'gray.dark',
} as const)`
  cursor: pointer;
`

const CloseIcon = styled(Icon).attrs({
  icon: fontAwesomeToIcon(faTimes),
  color: 'gray.darken',
} as const)`
  cursor: pointer;
`

export interface SearchInputProps
  extends Omit<InputProps, 'onChange' | 'leftIcon' | 'rightIcon' | 'value' | 'defaultValue'> {
  initialValue?: string
  onValueChange: (value: string) => void
  showSearchIcon?: boolean
}

export const SearchInput = ({
  showSearchIcon = true,
  initialValue = '',
  onValueChange,
  ...props
}: SearchInputProps) => {
  const [searchText, setSearchText] = useState(initialValue)

  useEffect(() => {
    onValueChange(searchText)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText])

  return (
    <Input
      {...props}
      value={searchText}
      onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchText(e.target.value)}
      leftIcon={showSearchIcon ? <SearchIcon /> : undefined}
      rightIcon={searchText ? <CloseIcon onClick={() => setSearchText('')} /> : undefined}
    />
  )
}
