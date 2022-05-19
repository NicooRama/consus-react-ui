import PropTypes from 'prop-types';
import {Popover} from "./Popover";
import {useState} from "react";
import {ConsusTheme} from "../../styles/theme.interface";
import {Button} from "../button/Button";
import {LoaderWrapper} from "../loader-wrapper/LoaderWrapper";
import {Text} from "../text/Text";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {faTrashAlt} from "@fortawesome/free-regular-svg-icons";
import { IconButton } from '../icon-button/IconButton';

const styles = (theme: ConsusTheme) => ({
    backgroundColor: 'white',
    display: 'grid',
    gridGap: theme.spacing.xs,
    '.buttons-panel': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridGap: theme.spacing.xs,

        button: {
            width: '100%',
            color: 'white',
        }
    }
})

export interface ConfirmationPopoverButtonProps {
    header?: string,
    message: string,
    onAccept: () => void | Promise<void>,
    onCancel?: () => void | Promise<void>,
    positions?: string[],
    initialIsOpen?: boolean,
    children?: ({onClick}: { onClick: () => void }) => any,
    className?: string,
    [props: string]: any;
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

    const handleAccept = async () => {
        setIsAccepting(true);
        await onAccept();
        setIsAccepting(false);
        closeModal();
    }

    const handleCancel = async () => {
        setIsCanceling(true);
        await onCancel();
        closeModal();
        setIsCanceling(false);
    }

    const popoverContent = (
        <div className={className} css={styles}>
            <Text size={'xxs'}>{message}</Text>
            <div className={'buttons-panel'}>
                <LoaderWrapper loading={isAccepting} size={28} center>
                    <Button color={'success'} onClick={handleAccept}>Sí</Button>
                </LoaderWrapper>
                <LoaderWrapper loading={isCanceling} size={28} center>
                    <Button color={'error'} onClick={handleCancel}>No</Button>
                </LoaderWrapper>
            </div>
        </div>
    )

    const onClick = () => setIsOpen(!isOpen);

    return (<Popover isOpen={isOpen}
                     header={header}
                     content={popoverContent}
                     positions={positions}
                     onClose={closeModal}
                     {...props}>
        <div className={className}>
            {
                !!children ? children({onClick}) :
                    <IconButton
                        circle
                        color="error"
                        icon={faTrashAlt}
                        onClick={onClick}
                        variant="reversed"
                    />
            }
        </div>
    </Popover>)
};

ConfirmationPopoverButton.propTypes = {
    className: PropTypes.string,
    onAccept: PropTypes.func.isRequired,
    onCancel: PropTypes.func,
    message: PropTypes.string.isRequired,
    header: PropTypes.node,
    initialOpen: PropTypes.bool,
};
