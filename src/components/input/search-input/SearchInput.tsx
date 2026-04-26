import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import { Input, InputProps } from '../Input';
import { Icon } from '../../icon/Icon';
import { fontAwesomeToIcon } from '../../icon/icon.utils';

const SearchIcon = styled(Icon).attrs({
    icon: fontAwesomeToIcon(faSearch),
    color: 'gray.dark',
})`
    cursor: pointer;
`;

const CloseIcon = styled(Icon).attrs({
    icon: fontAwesomeToIcon(faTimes),
    color: 'gray.darken',
})`
    cursor: pointer;
`;

export interface SearchInputProps extends Omit<InputProps, 'onChange' | 'leftIcon' | 'rightIcon' | 'value' | 'defaultValue'> {
    initialValue?: string;
    onValueChange: (value: string) => void;
    showSearchIcon?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
    showSearchIcon = true,
    initialValue = '',
    onValueChange,
    ...props
}) => {
    const [searchText, setSearchText] = useState(initialValue);

    useEffect(() => {
        onValueChange(searchText);
    }, [searchText]);

    return (
        <Input
            {...props}
            value={searchText}
            onChange={(e: any) => setSearchText(e.target.value)}
            leftIcon={showSearchIcon ? <SearchIcon /> : undefined}
            rightIcon={searchText ? <CloseIcon onClick={() => setSearchText('')} /> : undefined}
        />
    );
};
