import PropTypes from 'prop-types';
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {Card} from "../../card/Card";
import {ReactElement} from "react";
import {ConsusTheme} from "../../../styles/theme.interface";

const styles = () => ({
    cursor: 'grab'
})

export interface DraggableCardProps {
    children: ReactElement | string,
    onClick?: () => void,
    onWheelClick?: () => void,
    dragId: string,
    className?: string;
    [props: string]: any;
}

export const DraggableCard = ({
                                  onClick = () => {},
                                  onWheelClick = () => {},
                                  children,
                                  dragId,
    className = "",
    ...props
                              }: DraggableCardProps) => {
    const onDragStart = (event: any) => {
        event.dataTransfer.setData("id", dragId);
    };

    const onMouseDown = (event: any) => {
        if (event.nativeEvent.button === 1) {
            onWheelClick()
        }
    };

    return (
        <Card css={styles}
              className={`draggable-card ${className}`}
              id={dragId}
              onDragStart={onDragStart}
              onTouchStart={onDragStart}
              onClick={onClick}
              onMouseDown={onMouseDown}
            //Ver en mobile de usar onTouchStart y onTouchLeave
              draggable
              {...props}
        >
            {children}
        </Card>
    )
};

DraggableCard.propTypes = {
    dragId: PropTypes.string.isRequired,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func,
    onWheelClick: PropTypes.func,
};

DraggableCard.defaultProps = {};
