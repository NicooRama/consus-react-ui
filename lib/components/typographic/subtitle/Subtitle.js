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
import React from "react";
import { Typographic, TypographicPropTypes } from "../Typographic";
export var Subtitle = React.memo(function (props) { return Typographic(__assign({ tag: "h2", variant: "subtitle" }, props)); });
Subtitle.propTypes = __assign({}, TypographicPropTypes);
//# sourceMappingURL=Subtitle.js.map