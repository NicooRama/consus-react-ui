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
import { MeasureEnum } from "../../types";
import PropTypes from 'prop-types';
var TextColorEnum;
(function (TextColorEnum) {
    TextColorEnum["fade"] = "fade";
    TextColorEnum["solid"] = "solid";
})(TextColorEnum || (TextColorEnum = {}));
;
const styles = (size, color, variant) => (theme) => {
    return ({
        margin: 0,
        fontSize: theme.typographic[variant][size],
        color: theme.colors.typographic[color],
    });
};
export const Typographic = (_a) => {
    var { tag: Tag, size = "sm", color = "solid", variant, children, className } = _a, props = __rest(_a, ["tag", "size", "color", "variant", "children", "className"]);
    return (_jsx(Tag, Object.assign({ css: styles(size, color, variant), className: `${size} color-${color}` }, props, { children: children }), void 0));
};
export const TypographicPropTypes = {
    size: PropTypes.oneOf(Object.values(MeasureEnum)),
    color: PropTypes.oneOf(Object.values(TextColorEnum)),
    children: PropTypes.string.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Typographic.js.map