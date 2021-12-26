var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = () => ({
    padding: 0,
    border: 'none',
    lineHeight: 0,
    backgroundColor: 'transparent',
    outline: 'none',
    cursor: 'pointer',
    '&.inherit': {
        width: '100%',
        textAlign: 'inherit',
    }
});
export const ButtonWrapper = (_a) => {
    var { children, onClick, className = "", inherit = false } = _a, props = __rest(_a, ["children", "onClick", "className", "inherit"]);
    return (_jsx("button", Object.assign({ css: styles, onClick: onClick, className: `${className} ${inherit ? 'inherit' : ''}` }, props, { children: children }), void 0));
};
ButtonWrapper.propTypes = {
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func.isRequired,
    inherit: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=ButtonWrapper.js.map