import { faArrowDown, faArrowUp, faSort } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconButton } from 'src/components/icon-button/IconButton';
import styled from 'styled-components';

export type SortOrderType = "default" | "asc" | "desc";

export interface SortOrderProps {
    sort?: SortOrderType;
}

const StyledIconButton = styled(IconButton)`
    padding: ${({ theme }: any) => theme.spacing.xxs}px 0;
    width: 30px;
    justify-content: center;
`

export const SortOrder = ({ sort, ...props }: SortOrderProps) => {
    return (<StyledIconButton icon={sort === "asc" ? faArrowUp : sort === "desc" ? faArrowDown : faSort} 
        data-testid={"sortOrder"} 
        variant='tertiary'
        {...props} />
    )
};
