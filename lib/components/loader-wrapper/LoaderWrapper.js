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
import { Loader } from "../loader/Loader";
export var LoaderWrapper = function (_a) {
    var loading = _a.loading, children = _a.children, _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? false : _c, _d = _a.className, className = _d === void 0 ? "" : _d;
    return (_jsx("div", __assign({ className: className }, { children: loading ? _jsx(Loader, { size: size, center: center }, void 0) : children }), void 0));
};
LoaderWrapper.propTypes = {
    loading: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=LoaderWrapper.js.map