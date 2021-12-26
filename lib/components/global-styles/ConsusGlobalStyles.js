import PropTypes from 'prop-types';
import { Global } from "@emotion/react";
import { toastGlobals } from "../toast/toast.styles";
import { scrollbarStyles } from "../scrollbar/scrollbar.styles";
import { datePickerGlobalStyles } from "../datepicker/datePickerGlobalStyles";
export var ConsusGlobalStyles = function () {
    return (React.createElement("div", null,
        React.createElement(Global, { styles: toastGlobals }),
        React.createElement(Global, { styles: scrollbarStyles }),
        React.createElement(Global, { styles: datePickerGlobalStyles })));
};
ConsusGlobalStyles.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ConsusGlobalStyles.js.map