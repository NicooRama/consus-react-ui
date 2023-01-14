import PropTypes from 'prop-types';
import React, {ReactElement} from 'react';
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
export interface DroppablePanelProps {
    onDrop: (event: any, id: string) => void;
    children: ReactElement | ReactElement[] | string;
    className?: string;
    [props: string]: any;
}

const onDragOver = (event: any) => event.preventDefault();

// TODO: ver si vale la pena agregarle mas cosas
export const DroppablePanel = ({
                                   onDrop,
                                   children,
                                   className = '',
    ...props
                               }: DroppablePanelProps) => {
    const handleDrop = (event: any) => {
        const id = event.dataTransfer.getData("id");
        onDrop(event, id);
    }

    return (
        <div className={`droppable-panel ${className}`}
             onDragOver={onDragOver}
             onDrop={handleDrop}
             {...props}
        >
            {
                children
            }
        </div>
    )
};

DroppablePanel.propTypes = {
    className: PropTypes.string,
    onDrop: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
};
