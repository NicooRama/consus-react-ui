import PropTypes from 'prop-types';
import { Loader } from "../loader/Loader";
export var LoaderWrapper = function (_a) {
    var loading = _a.loading, children = _a.children, _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? false : _c, _d = _a.className, className = _d === void 0 ? "" : _d;
    return (React.createElement("div", { className: className }, loading ? React.createElement(Loader, { size: size, center: center }) : children));
};
LoaderWrapper.propTypes = {
    loading: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=LoaderWrapper.js.map