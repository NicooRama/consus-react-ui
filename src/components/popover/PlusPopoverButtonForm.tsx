import PropTypes from 'prop-types';
import {Popover} from "./Popover";
import {PlusButton} from "../icon-button/PlusButton";
import {useState} from "react";

export interface PlusPopoverButtonFormProps {
    header: string,
    children: ({closeModal}: { closeModal: any }) => any,
    positions?: string[],
    initialOpen?: boolean,
    onClick: () => void,
    onClose: () => void,
    className?: string,

    [props: string]: any;
}

export const PlusPopoverButtonForm = ({
                                          header,
                                          children,
                                          initialOpen = false,
                                          className = "",
                                          positions = ['top', 'bottom', 'left', 'right'],
                                          onClose,
                                          ...props
                                      }: PlusPopoverButtonFormProps) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    const closeModal = () => setIsOpen(false);

    return (<Popover isOpen={isOpen}
                     header={header}
                     content={children({closeModal})}
                     positions={positions}
                     onClose={onClose}
                     {...props}>
        <div className={className}>
            <PlusButton onClick={() => setIsOpen(!isOpen)}
                        mini
                        circle/>
        </div>
    </Popover>)
};

PlusPopoverButtonForm.propTypes = {
    className: PropTypes.string,
    header: PropTypes.node,
    children: PropTypes.any.isRequired,
    initialOpen: PropTypes.bool,
};
