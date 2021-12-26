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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { icons } from "../icon/icons";
import { Icon } from "../icon/Icon";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { useEffect, useState } from "react";
const styles = (theme) => {
    const { colors } = theme;
    return {
        fontSize: 16,
        color: colors.primary,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        '.square': {
            position: 'relative',
            width: 20,
            height: 20,
            borderRadius: 4,
            border: `1px solid ${colors.inputs.border}`,
            backgroundColor: 'white',
            marginRight: 0,
        },
        '&.have-children .square': {
            marginRight: 10,
        },
        '&.checked .square': {},
        '&.disabled .square': {
            backgroundColor: colors.disabled,
        },
        '.icon': {
            position: 'absolute',
            left: 0,
            top: 0,
            width: 20,
            height: 20,
            cursor: 'pointer',
            path: {
                fill: `${colors.primary}`,
            },
        },
        '.check-label': {
            color: colors.text,
        },
        '&.disabled .icon': {
            cursor: 'default',
            path: {
                fill: `${colors.disabled}`,
            },
        },
    };
};
export const Checkbox = (_a) => {
    var { checked = false, disabled = false, children, onChange = () => { }, className = "", handleLabelClick = false, iconProps } = _a, props = __rest(_a, ["checked", "disabled", "children", "onChange", "className", "handleLabelClick", "iconProps"]);
    const [checkedState, setChecked] = useState(checked);
    useEffect(() => {
        setChecked(checked);
    }, [checked]);
    const toggleCheck = () => {
        if (!disabled) {
            onChange(!checkedState);
            setChecked(!checkedState);
        }
    };
    const toggleLabel = handleLabelClick ? toggleCheck : () => { };
    return (_jsxs("div", Object.assign({ "data-testid": 'checkbox', css: styles, className: `${className}  ${disabled ? 'disabled' : ''} ${checkedState ? 'checked' : ''} ${!!children ? 'have-children' : ''}` }, props, { children: [_jsx("div", Object.assign({ className: "square" }, { children: _jsx(ButtonWrapper, Object.assign({ className: "icon", onClick: toggleCheck }, { children: checkedState && _jsx(Icon, Object.assign({ "data-testid": "check-icon", icon: icons.check, width: 18, height: 18 }, iconProps), void 0) }), void 0) }), void 0), _jsx("div", Object.assign({ "data-testid": 'check-label', className: 'check-label', onClick: toggleLabel }, { children: children }), void 0)] }), void 0));
};
Checkbox.propTypes = {
    checked: PropTypes.bool,
    disabled: PropTypes.bool,
    children: PropTypes.node,
    onChange: PropTypes.func,
    className: PropTypes.string,
    handleLabelClick: PropTypes.bool,
};
//# sourceMappingURL=Checkbox.js.map