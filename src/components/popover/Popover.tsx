import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {ArrowContainer, Popover as ReactPopover} from 'react-tiny-popover'
import {PopoverHeader} from "./PopoverHeader";
import {useTheme} from "@emotion/react";
import {PopoverContent} from "./PopoverContent";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {StrUtils} from "@consus/js-utils";
import styled from '@emotion/styled';

const Container = styled.div`
    background-color: white;
`

export interface PopoverProps {
    header: any,
    isOpen: boolean,
    children: any,
    content: any,
    className?: string,
    onClose: () => void,
    contentStyles?: any,

    [props: string]: any,
}

export const Popover = ({
                            header,
                            isOpen,
                            children,
                            content,
                            className = "",
                            onClose,
                            contentStyles = {},
                            ...props
                        }: PopoverProps) => {
    const theme = useTheme() as ConsusTheme;

    const parsedContent = ({position, childRect, popoverRect}: any) => {
        const color = position === 'bottom' ? theme.colors.primary.normal : theme.colors.border;
        const style = position === 'bottom' ? {top: '2px'} : {};

        return <ArrowContainer
            position={position}
            childRect={childRect}
            popoverRect={popoverRect}
            arrowStyle={style}
            arrowColor={color}
            arrowSize={5}
            className='popover-arrow-container'
            arrowClassName='popover-arrow'
        >
            <Container>
                {
                    StrUtils.isString(header) ? <PopoverHeader onClose={onClose}>{header}</PopoverHeader> :
                    header({onClose})
                }
                <PopoverContent className={'popover-content'} style={contentStyles}>{content}</PopoverContent>
            </Container>
        </ArrowContainer>
    };

    return (<ReactPopover content={parsedContent}
                          isOpen={isOpen}
                          reposition={true}
                          onClickOutside={onClose}
                          containerStyle={{zIndex: '10'}}
                          {...props}>
        {children}
    </ReactPopover>)
};

Popover.propTypes = {
    header: PropTypes.node.isRequired,
    isOpen: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    content: PropTypes.node.isRequired,
    className: PropTypes.string,
};
