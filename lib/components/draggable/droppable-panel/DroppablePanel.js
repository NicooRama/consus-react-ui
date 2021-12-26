import PropTypes from 'prop-types';
import React from 'react';
var onDragOver = function (event) { return event.preventDefault(); };
export var DroppablePanel = function (_a) {
    var onDrop = _a.onDrop, children = _a.children, _b = _a.className, className = _b === void 0 ? '' : _b;
    var handleDrop = function (event) {
        var id = event.dataTransfer.getData("id");
        onDrop(event, id);
    };
    return (React.createElement("div", { className: "droppable-panel ".concat(className), onDragOver: onDragOver, onDrop: handleDrop }, children));
};
DroppablePanel.propTypes = {
    className: PropTypes.string,
    onDrop: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=DroppablePanel.js.map