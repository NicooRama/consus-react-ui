import PropTypes from 'prop-types';
import {CustomIconButtonProps, IconButton, IconButtonProps} from "./IconButton";
import {useTheme} from '@emotion/react';
import styled from '@emotion/styled';
import { faEdit } from '@fortawesome/free-regular-svg-icons';

const StyledIconButton = styled(IconButton)`
  &.circle:not(&.with-children):not(&.mini) {
    padding-left: ${({theme}: any) => theme.spacing.sm - 2}px;
    padding-right: ${({theme}: any) => theme.spacing.sm - 2}px;
  }

  &.mini {
    padding: ${({theme}: any) => `${theme.spacing.xxs}px ${theme.spacing.xxs - 0.75}px`};
  }
`

export const EditButton = ({
                               children,
                               onClick,
                               className = "",
                               ...props
                           }: CustomIconButtonProps) => {
    const theme = useTheme();
    return (<StyledIconButton theme={theme} icon={faEdit} color={'warn.normal'} onClick={onClick}
                              className={className} {...props}>{children}</StyledIconButton>)
};

EditButton.propTypes = {
    className: PropTypes.string,
};
