import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Loader } from "../loader/Loader";
export const LoaderWrapper = ({ loading, children, size = 36, center = false, className = "" }) => {
    return (_jsx("div", Object.assign({ className: className }, { children: loading ? _jsx(Loader, { size: size, center: center }, void 0) : children }), void 0));
};
LoaderWrapper.propTypes = {
    loading: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=LoaderWrapper.js.map