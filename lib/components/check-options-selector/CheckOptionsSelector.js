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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Checkbox } from "../checkbox/Checkbox";
import { useEffect, useState } from "react";
import { normalizeDisplay } from "@consus/js-utils";
var styles = function (theme) { return ({
    '.checkbox': {
        color: 'black',
        marginRight: 8,
        marginBottom: 8,
        render: 'inline-flex',
        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: '12px 16px 12px 10px',
        backgroundColor: 'white',
    }
}); };
export var CheckOptionsSelector = function (_a) {
    var options = _a.options, _b = _a.selecteds, selecteds = _b === void 0 ? [] : _b, render = _a.render, onChange = _a.onChange, _c = _a.className, className = _c === void 0 ? "" : _c;
    var _d = useState(selecteds), innerSelecteds = _d[0], setInnerSelecteds = _d[1];
    useEffect(function () {
        setInnerSelecteds(selecteds);
    }, [JSON.stringify(selecteds)]);
    var handleChange = function (selected, i) {
        var updatedSelecteds = __spreadArray([], innerSelecteds, true);
        var option = options[i];
        if (selected) {
            updatedSelecteds.push(option);
        }
        else {
            updatedSelecteds.splice(updatedSelecteds.findIndex(function (u) { return u === option; }), 1);
        }
        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };
    render = normalizeDisplay(render);
    return (_jsx("div", __assign({ css: styles, className: className }, { children: options.map(function (option, i) { return (_jsx(Checkbox, __assign({ className: 'checkbox', checked: innerSelecteds.some(function (selected) { return selected === option; }), handleLabelClick: true, onChange: function (selected) { return handleChange(selected, i); }, "data-testid": "checkbox" }, { children: render(option) }), i)); }) }), void 0));
};
CheckOptionsSelector.propTypes = {
    className: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    options: PropTypes.array.isRequired,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    selecteds: PropTypes.array,
};
//# sourceMappingURL=CheckOptionsSelector.js.map