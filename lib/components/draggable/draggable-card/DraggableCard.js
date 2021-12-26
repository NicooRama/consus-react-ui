import PropTypes from 'prop-types';
import { Card } from "../../card/Card";
var styles = function () { return ({
    cursor: 'grab'
}); };
export var DraggableCard = function (_a) {
    var _b = _a.onClick, onClick = _b === void 0 ? function () { } : _b, _c = _a.onWheelClick, onWheelClick = _c === void 0 ? function () { } : _c, children = _a.children, dragId = _a.dragId;
    var onDragStart = function (event) {
        event.dataTransfer.setData("id", dragId);
    };
    var onMouseDown = function (event) {
        if (event.nativeEvent.button === 1) {
            onWheelClick();
        }
    };
    return (React.createElement(Card, { css: styles, className: "draggable-card", id: dragId, onDragStart: onDragStart, onTouchStart: onDragStart, onClick: onClick, onMouseDown: onMouseDown, draggable: true }, children));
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