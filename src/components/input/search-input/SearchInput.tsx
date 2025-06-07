import React, { useEffect, useState } from 'react';


import styled from 'styled-components';
import { toast } from "react-toastify";
import onChange = toast.onChange;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Input } from '../Input';
import { Icon } from '../../icon/Icon';
import { fontAwesomeToIcon } from '../../icon/icon.utils';

const Container = styled.div`
    position: relative;
`

const StyledInput = styled(Input)<{showSearchIcon?: boolean}>`
    padding-right: calc(${({ theme }: any) => theme.spacing.sm}px * 3);
    ${({showSearchIcon, theme}) => showSearchIcon && `
        padding-left: calc(${theme.spacing.sm}px * 3.5);
    `}
`

const CloseIcon = styled(Icon).attrs({
    icon: fontAwesomeToIcon(faTimes),
    color: 'gray.darken'
})`
    position: absolute;
    right: ${({ theme }: any) => theme.spacing.sm}px;
    top: 12px;
    cursor: pointer;
`

const SearchIcon = styled(Icon).attrs({
    icon: fontAwesomeToIcon(faSearch),
    color: 'gray.dark'
})`
    position: absolute;
    left: ${({ theme }: any) => theme.spacing.sm}px;
    top: 9px;
    cursor: pointer;
`

export interface SearchInputProps {
    initialValue?: string;
    className?: string;
    onValueChange: (e: any) => void;
    "data-testid"?: string;
    showSearchIcon?: boolean;
    [props: string]: any;
}

export const SearchInput = ({
    showSearchIcon = true,
    initialValue = '',
    onValueChange,
    className,
    ['data-testid']: dataTestId,
    ...props
}: SearchInputProps) => {
    const [searchText, setSearchText] = useState(initialValue);
    const handleChange = (e: any) => {
        setSearchText(e.target.value);
    }

    const cleanSearch = () => {
        setSearchText('');
    }

    useEffect(() => {
        onValueChange(searchText);
    }, [searchText]);

    return (<Container data-testid={dataTestId}>
        {showSearchIcon && <SearchIcon />}
        <StyledInput className={className}
            showSearchIcon={showSearchIcon}
            value={searchText}
            onChange={handleChange}
            {...props}
        />
        {
            searchText && <CloseIcon onClick={cleanSearch} />
        }
    </Container>)
};
