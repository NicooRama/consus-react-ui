import React from 'react';
import PropTypes from 'prop-types';
export var Button = function (_a) {
    var label = _a.label, backgroundColor = _a.backgroundColor, onClick = _a.onClick;
    return (React.createElement("button", { onClick: onClick, style: (backgroundColor && { backgroundColor: backgroundColor }) }, label));
};
Button.propTypes = {
    backgroundColor: PropTypes.string,
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func,
};
Button.defaultProps = {
    backgroundColor: null,
    onClick: undefined,
};
//# sourceMappingURL=Button.js.map