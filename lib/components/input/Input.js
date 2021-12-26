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
import { Spacings } from "../../types";
const styles = (size) => (theme) => ({
    width: `calc(100% - ${theme.spacing[size] * 2}px)`,
    padding: theme.spacing[size],
    border: theme.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
});
export const Input = (_a) => {
    var { className = "", onFocus = () => {
    }, onChange = () => {
    }, onTextChange, selectOnFocus = true, size = 'sm' } = _a, props = __rest(_a, ["className", "onFocus", "onChange", "onTextChange", "selectOnFocus", "size"]);
    const handleFocus = (e) => {
        const target = e.target;
        if (selectOnFocus) {
            target.select();
        }
        onFocus();
    };
    const handleChange = (e) => {
        const target = e.target;
        if (onTextChange) {
            onTextChange(target.value);
            return;
        }
        onChange(e);
    };
    return (_jsx("input", Object.assign({ css: styles(size), onFocus: handleFocus, onChange: handleChange, className: className }, props), void 0));
};
Input.propTypes = {
    selectOnFocus: PropTypes.bool,
    size: PropTypes.oneOf(Spacings),
    onFocus: PropTypes.func,
    onChange: PropTypes.func,
    onTextChange: PropTypes.func,
    className: PropTypes.string,
};
//# sourceMappingURL=Input.js.map