import {Global} from "@emotion/react";
import {toastGlobals} from "../toast/toast.styles";
import {scrollbarStyles} from "../scrollbar/scrollbar.styles";
import {datePickerGlobalStyles} from "../datepicker/datePickerGlobalStyles";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {typeaheadStyles} from "../input/typeahead/typeahead.styles";
import {globalStyles} from "../../styles/globals.styles";
import {modalGlobalStyles} from "../modal/modalGlobalStyles";

export const ConsusGlobalStyles = () => {
    return (<div>
        <Global styles={globalStyles} />
        <Global styles={toastGlobals}/>
        <Global styles={scrollbarStyles}/>
        <Global styles={datePickerGlobalStyles}/>
        <Global styles={typeaheadStyles}/>
        <Global styles={modalGlobalStyles}/>
    </div>)
};
