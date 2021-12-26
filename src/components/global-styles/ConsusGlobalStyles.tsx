import PropTypes from 'prop-types';
import {Global} from "@emotion/react";
import {toastGlobals} from "../toast/toast.styles";
import {scrollbarStyles} from "../scrollbar/scrollbar.styles";
import {datePickerGlobalStyles} from "../datepicker/datePickerGlobalStyles";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
export const ConsusGlobalStyles = () => {
    return (<div>
        <Global styles={toastGlobals}/>
        <Global styles={scrollbarStyles}/>
        <Global styles={datePickerGlobalStyles}/>
    </div>)
};

ConsusGlobalStyles.propTypes = {
    className: PropTypes.string,
};
