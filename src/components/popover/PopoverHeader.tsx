import PropTypes from 'prop-types';

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '@emotion/react';
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";

const Container = styled.div`
    border-top: 1px solid ${({theme}: any) => theme.colors.border};
    border-left: 1px solid ${({theme}: any) => theme.colors.border};
    border-right: 1px solid ${({theme}: any) => theme.colors.border};
    border-top-right-radius: ${({theme}: any) => theme.borderRadius}px;
    border-top-left-radius: ${({theme}: any) => theme.borderRadius}px;
    padding: ${({theme}: any) => theme.spacing.xs}px;
    font-size: ${({theme}: any) => theme.font.size.xs}px;
    background-color: ${({theme}: any) => theme.colors.primary.normal};
    display: flex;
`

const StyledButtonWrapper = styled(ButtonWrapper as any)`
    margin-left: auto;
`

export interface PopoverHeaderProps {
    children: any,
    onClose: () => void;
}

export const PopoverHeader = ({children, onClose}: PopoverHeaderProps) => {
    const theme = useTheme();

    return (<Container theme={theme}>
        <span>
            {children}
        </span>
        <StyledButtonWrapper onClick={onClose}>
            <FontAwesomeIcon icon={faTimes} />
        </StyledButtonWrapper>
    </Container>)
};

PopoverHeader.propTypes = {
    children: PropTypes.node.isRequired,
};
