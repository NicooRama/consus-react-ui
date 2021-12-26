var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
var onDragOver = function (event) { return event.preventDefault(); };
export var DroppablePanel = function (_a) {
    var onDrop = _a.onDrop, children = _a.children, _b = _a.className, className = _b === void 0 ? '' : _b;
    var handleDrop = function (event) {
        var id = event.dataTransfer.getData("id");
        onDrop(event, id);
    };
    return (_jsx("div", __assign({ className: "droppable-panel ".concat(className), onDragOver: onDragOver, onDrop: handleDrop }, { children: children }), void 0));
};
DroppablePanel.propTypes = {
    className: PropTypes.string,
    onDrop: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=DroppablePanel.js.map