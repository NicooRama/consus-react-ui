import React from 'react';
import PropTypes from 'prop-types';
import {Popover} from "./Popover";
import {useState} from "react";
import {ConsusTheme} from "../../styles/theme.interface";
import {Button} from "../button/Button";
import {LoaderWrapper} from "../loader-wrapper/LoaderWrapper";

import {Text} from "../text/Text";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx, useTheme} from "@emotion/react"
import {faTrashAlt} from "@fortawesome/free-regular-svg-icons";
import {IconButton} from '../icon-button/IconButton';
import styled from '@emotion/styled';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const styles = (theme: ConsusTheme) => ({
    backgroundColor: 'white',
    display: 'grid',
    gridGap: theme.spacing.sm,
    '.buttons-panel': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridGap: theme.spacing.xs,

        button: {
            width: '100%',
        }
    },
})

const StyledPopover = styled(Popover)`
`

export interface ConfirmationPopoverButtonProps {
    header?: string,
    message: string,
    onAccept: (event: Event) => void | Promise<void>,
    onCancel?: (event: Event) => void | Promise<void>,
    positions?: string[],
    initialIsOpen?: boolean,
    children?: ({onClick}: { onClick: (event?: Event) => void }) => any,
    className?: string,

    [props: string]: any;
}

const Header = styled.div`
  background-color: white;
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  border: 1px solid ${({theme}: any) => theme.colors.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  padding: ${({theme}: any) => theme.spacing.sm}px;
  padding-bottom: 0;
  border-bottom: 0;
  
  svg {
    margin-left: auto;
    cursor: pointer;
  }
`

const ConfirmationHeader = ({title, onClose}: any) => {
    const theme = useTheme();
    return <Header theme={theme}>
        <Text size={'xs'} weight={'semiBold'}>{title}</Text>
        <FontAwesomeIcon icon={faTimes} onClick={onClose} size={'sm'}/>
    </Header>
}

export const ConfirmationPopoverButton = ({
                                              header = 'Confirmación',
                                              message,
                                              initialIsOpen = false,
                                              className = "",
                                              onAccept,
                                              onCancel = () => {
                                              },
                                              positions = ['top', 'bottom', 'left', 'right'],
                                              children,
                                              ...props
                                          }: ConfirmationPopoverButtonProps) => {
    const [isOpen, setIsOpen] = useState(initialIsOpen);
    const [isAccepting, setIsAccepting] = useState(false);
    const [isCanceling, setIsCanceling] = useState(false);

    const closeModal = () => setIsOpen(false);

    const handleAccept = async (event: Event) => {
        setIsAccepting(true);
        await onAccept(event);
        setIsAccepting(false);
        closeModal();
    }

    const handleCancel = async (event: Event) => {
        setIsCanceling(true);
        await onCancel(event);
        closeModal();
        setIsCanceling(false);
    }

    const popoverContent = (
        <div className={className} css={styles}>
            <Text size={'xs'}>{message}</Text>
            <div className={'buttons-panel'}>
                <LoaderWrapper loading={isCanceling} size={28} center>
                    <Button color={'gray.darken'} variant={'tertiary'} onClick={handleCancel}>Cancelar</Button>
                </LoaderWrapper>
                <LoaderWrapper loading={isAccepting} size={28} center>
                    <Button color={'error.normal'} onClick={handleAccept}>Eliminar</Button>
                </LoaderWrapper>
            </div>
        </div>
    )

    const onClick = () => setIsOpen(!isOpen);

    return (<StyledPopover isOpen={isOpen}
                           header={({onClose}: any) => <ConfirmationHeader title={header} onClose={onClose}/>}
                           content={popoverContent}
                           positions={positions}
                           onClose={closeModal}
                           contentStyles={{borderTop: 0}}
                           {...props}>
        <span className={className}>
            {
                !!children ? children({onClick}) :
                    <IconButton
                        circle
                        color="error.normal"
                        icon={faTrashAlt}
                        onClick={onClick}
                        variant="secondary"
                    />
            }
        </span>
    </StyledPopover>)
};

ConfirmationPopoverButton.propTypes = {
    className: PropTypes.string,
    onAccept: PropTypes.func.isRequired,
    onCancel: PropTypes.func,
    message: PropTypes.string.isRequired,
    header: PropTypes.node,
    initialOpen: PropTypes.bool,
};
