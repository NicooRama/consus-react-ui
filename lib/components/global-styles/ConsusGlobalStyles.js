import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Global } from "@emotion/react";
import { toastGlobals } from "../toast/toast.styles";
import { scrollbarStyles } from "../scrollbar/scrollbar.styles";
import { datePickerGlobalStyles } from "../datepicker/datePickerGlobalStyles";
export var ConsusGlobalStyles = function () {
    return (_jsxs("div", { children: [_jsx(Global, { styles: toastGlobals }, void 0), _jsx(Global, { styles: scrollbarStyles }, void 0), _jsx(Global, { styles: datePickerGlobalStyles }, void 0)] }, void 0));
};
ConsusGlobalStyles.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ConsusGlobalStyles.js.map