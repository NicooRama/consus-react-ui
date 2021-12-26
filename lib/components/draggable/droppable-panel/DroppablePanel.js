import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const onDragOver = (event) => event.preventDefault();
export const DroppablePanel = ({ onDrop, children, className = '', }) => {
    const handleDrop = (event) => {
        const id = event.dataTransfer.getData("id");
        onDrop(event, id);
    };
    return (_jsx("div", Object.assign({ className: `droppable-panel ${className}`, onDragOver: onDragOver, onDrop: handleDrop }, { children: children }), void 0));
};
DroppablePanel.propTypes = {
    className: PropTypes.string,
    onDrop: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=DroppablePanel.js.map