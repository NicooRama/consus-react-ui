import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Card } from "../../card/Card";
const styles = () => ({
    cursor: 'grab'
});
export const DraggableCard = ({ onClick = () => { }, onWheelClick = () => { }, children, dragId, }) => {
    const onDragStart = (event) => {
        event.dataTransfer.setData("id", dragId);
    };
    const onMouseDown = (event) => {
        if (event.nativeEvent.button === 1) {
            onWheelClick();
        }
    };
    return (_jsx(Card, Object.assign({ css: styles, className: "draggable-card", id: dragId, onDragStart: onDragStart, onTouchStart: onDragStart, onClick: onClick, onMouseDown: onMouseDown, draggable: true }, { children: children }), void 0));
};
DraggableCard.propTypes = {
    dragId: PropTypes.string.isRequired,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func,
    onWheelClick: PropTypes.func,
};
DraggableCard.defaultProps = {};
//# sourceMappingURL=DraggableCard.js.map